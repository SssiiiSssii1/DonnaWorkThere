/* Smoke test for the static page.
 *
 * Boots a dependency-free static server over the repository, opens the page in
 * Chromium and checks the things that break silently: console errors, failed
 * requests, navigation targets, search, comparison, charts, markup hygiene and
 * horizontal overflow at five viewport sizes.
 *
 *   npm install && npx playwright install chromium && npm test
 *   CHROME_PATH=/path/to/chrome npm test   # use an existing Chromium build
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2'
};

const server = http.createServer((req, res) => {
  const url = decodeURIComponent((req.url || '/').split('?')[0]);
  const file = path.join(ROOT, url === '/' ? 'index.html' : url);
  if (!file.startsWith(ROOT + path.sep)) { res.writeHead(403).end(); return; }
  fs.readFile(file, (err, body) => {
    if (err) { res.writeHead(404).end('not found'); return; }
    res.writeHead(200, { 'content-type': MIME[path.extname(file)] || 'application/octet-stream' });
    res.end(body);
  });
});

const failures = [];
const checks = [];
function check(name, fn) {
  checks.push({ name, fn });
}
function assert(cond, message) {
  if (!cond) throw new Error(message);
}
async function run() {
  for (const { name, fn } of checks) {
    try { await fn(); console.log('  ok   ' + name); }
    catch (err) { failures.push(name + ': ' + err.message); console.log('  FAIL ' + name + ' — ' + err.message); }
  }
}

await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const base = 'http://127.0.0.1:' + server.address().port + '/';
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });

async function open(viewport, { mobile = false } = {}) {
  const context = await browser.newContext({ viewport, isMobile: mobile, hasTouch: mobile });
  const page = await context.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('requestfailed', r => errors.push('request failed: ' + r.url()));
  page.on('response', r => { if (r.status() >= 400) errors.push('HTTP ' + r.status() + ': ' + r.url()); });
  await page.goto(base, { waitUntil: 'load' });
  await page.waitForTimeout(400);
  return { context, page, errors };
}

const desktop = await open({ width: 1440, height: 900 });
const { page } = desktop;

check('page loads without console or network errors', () => {
  assert(desktop.errors.length === 0, desktop.errors.join('; '));
  assert((page.url()) === base, 'unexpected url ' + page.url());
});

check('no inline style attributes in the markup', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  assert(!/ style="/.test(html), 'index.html still contains a style attribute');
});

check('navigation targets exist and land below the sticky nav', async () => {
  const hrefs = await page.$$eval('a[href^="#"]', els => [...new Set(els.map(e => e.getAttribute('href')))].filter(h => h.length > 1));
  assert(hrefs.length >= 6, 'expected at least 6 section anchors, found ' + hrefs.length);
  for (const href of hrefs) {
    const id = href.slice(1);
    const exists = await page.evaluate(i => !!document.getElementById(i), id);
    assert(exists, 'missing target for ' + href);
  }
  for (const href of ['#company-search', '#econ', '#market', '#companies-sec', '#method']) {
    await page.goto(base, { waitUntil: 'load' });
    await page.click(`.navlinks a[href="${href}"]`);
    await page.waitForFunction(i => {
      const target = document.getElementById(i);
      const navHeight = document.querySelector('.mainnav').offsetHeight;
      const top = target.getBoundingClientRect().top;
      const active = document.querySelector('.navlinks a[aria-current="true"]')?.getAttribute('href');
      return top >= navHeight && top <= navHeight + 60 && active === '#' + i;
    }, href.slice(1), { timeout: 4000 });
    const top = await page.evaluate(i => {
      const el = document.getElementById(i);
      return el ? Math.round(el.getBoundingClientRect().top) : null;
    }, href.slice(1));
    const navH = await page.evaluate(() => document.querySelector('.mainnav').offsetHeight);
    assert(top !== null && top >= navH && top <= navH + 60, `${href} landed at ${top}px, nav is ${navH}px`);
    const current = await page.$eval('.navlinks a[aria-current="true"]', e => e.getAttribute('href')).catch(() => null);
    assert(current === href, `${href} did not become the active nav item (got ${current})`);
  }
});

check('company search exposes and updates the complete combobox state', async () => {
  await page.goto(base, { waitUntil: 'load' });
  const input = page.locator('#search');
  assert(await input.getAttribute('role') === 'combobox', 'search input is missing combobox role');
  assert(await input.getAttribute('aria-controls') === 'suggest', 'combobox does not control its listbox');
  await input.fill('PwC');
  assert(await input.getAttribute('aria-expanded') === 'true', 'matching suggestions did not expand');
  assert(await page.$eval('#suggest', el => el.getAttribute('role')) === 'listbox', 'suggestions are not a listbox');
  assert(await page.$$eval('#suggest [role="option"]', els => els.length) === 1, 'expected one PwC option');
  assert(/1/.test(await page.$eval('#search-results-live', el => el.textContent)), 'result count was not announced');
  await page.keyboard.press('ArrowDown');
  const active = await input.getAttribute('aria-activedescendant');
  assert(active && await page.$eval('#' + active, el => el.getAttribute('role')) === 'option', 'active descendant does not identify a live option');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(500);
  assert(await input.getAttribute('aria-expanded') === 'false', 'combobox did not close after selection');
  assert(await input.getAttribute('aria-activedescendant') === null, 'active descendant was not cleared after selection');
  await input.fill('no-such-company');
  assert(/0/.test(await page.$eval('#search-results-live', el => el.textContent)), 'zero-result count was not announced');
});

check('search finds a company in Arabic and shows its report', async () => {
  await page.goto(base, { waitUntil: 'load' });
  await page.fill('#search', 'فودافون');
  await page.waitForTimeout(300);
  const count = await page.$$eval('#suggest [role="option"]', els => els.length);
  assert(count >= 1, 'no suggestions for فودافون');
  await page.press('#search', 'Enter');
  await page.waitForTimeout(700);
  const report = await page.$eval('#report', el => el.innerText);
  assert(/Vodafone/.test(report), 'report does not mention Vodafone');
  assert(/غير كافية للاتجاه|بيانات ضعيفة/.test(report), 'report is missing its confidence badge');
});

check('search finds a company in English', async () => {
  await page.fill('#search', 'Vodafone');
  await page.waitForTimeout(300);
  assert((await page.$$eval('#suggest [role="option"]', els => els.length)) >= 1, 'no suggestions for Vodafone');
});

check('empty search shows a field error', async () => {
  await page.goto(base, { waitUntil: 'load' });
  await page.click('#go');
  await page.waitForTimeout(300);
  const state = await page.$eval('#search-error', el => ({ shown: el.classList.contains('show'), text: el.innerText }));
  assert(state.shown && state.text.length > 0, 'no inline error shown');
  assert(await page.$eval('#search', el => el.getAttribute('aria-invalid')) === 'true', 'input not marked invalid');
});

check('unknown company renders the not-found report', async () => {
  await page.fill('#search', 'شركةوهميةxyz123');
  await page.click('#go');
  await page.waitForTimeout(700);
  const head = await page.$eval('#report h2', el => el.innerText);
  assert(/مش لقينا/.test(head), 'expected a not-found heading, got: ' + head);
});

check('comparison renders two companies without a winner', async () => {
  await page.goto(base, { waitUntil: 'load' });
  const options = await page.$$eval('#compare-a option', els => els.length);
  assert(options === 89, 'expected 89 comparison options, found ' + options);
  await page.selectOption('#compare-a', { index: 1 });
  await page.selectOption('#compare-b', { index: 2 });
  await page.click('#compare-go');
  await page.waitForTimeout(300);
  const result = await page.$eval('#compare-result', el => el.innerText);
  assert(/مفيش فائز/.test(result), 'comparison is missing the no-winner note');
  assert((await page.$$('#compare-result table.cmp-table')).length === 1, 'comparison table missing');
});

check('header metadata keeps four visible chips at mobile width', async () => {
  const mobile = await open({ width: 320, height: 700 }, { mobile: true });
  try {
    const state = await mobile.page.evaluate(() => ({
      chips: [...document.querySelectorAll('.meta-chip')].map(el => ({
        text: el.innerText,
        display: getComputedStyle(el).display,
        width: el.getBoundingClientRect().width,
        height: el.getBoundingClientRect().height
      })),
      width: document.documentElement.scrollWidth,
      viewport: window.innerWidth
    }));
    assert(state.chips.length === 4, `expected four metadata chips, found ${state.chips.length}`);
    assert(state.chips.every(chip => chip.display !== 'none' && chip.width > 0 && chip.height > 0), 'a metadata chip is hidden on mobile');
    assert(state.chips[2].text.includes('621') && state.chips[2].text.includes('1,967'), 'sample chip lost sample counts');
    assert(state.width <= state.viewport, 'metadata chips overflow the mobile viewport');
  } finally {
    await mobile.context.close();
  }
});

check('contact form handles reply, correction, and deletion without inventing an address', async () => {
  await page.goto(base, { waitUntil: 'load' });
  const initialUrl = page.url();
  await page.selectOption('#contact-request-type', 'correction');
  await page.fill('#contact-message', 'اختبار طلب تصحيح');
  await page.click('#contact-submit');
  assert(/لسه محتاجة عنوان تواصل/.test(await page.$eval('#contact-status', el => el.textContent)), 'unconfigured contact channel did not explain its status');
  assert(page.url() === initialUrl, 'blank contact config navigated to a fabricated mailto target');
  assert(await page.$$eval('a[href^="mailto:"]', links => links.length) === 0, 'page exposes a fabricated mailto link');
});

check('confidence chips and key findings render with the validated hierarchy', async () => {
  const state = await page.evaluate(() => ({
    findings: [...document.querySelectorAll('#key-finding-cards .finding-card')].map(el => el.innerText),
    chips: [...document.querySelectorAll('.confidence-chip')].map(el => el.innerText),
    lowSize: parseFloat(getComputedStyle(document.querySelector('.low-confidence .v')).fontSize),
    strongSize: parseFloat(getComputedStyle(document.querySelector('.finding-strong .finding-value')).fontSize)
  }));
  assert(state.findings.length === 3, `expected 3 findings, got ${state.findings.length}`);
  assert(/79/.test(state.findings[0]) && /Data \/ AI/.test(state.findings[0]), 'roles finding is missing its existing value');
  assert(/~121/.test(state.findings[1]) && /~13/.test(state.findings[2]), 'medium-confidence findings are not marked approximate');
  assert(state.chips.includes('ضعيفة') && state.chips.includes('متوسطة') && state.chips.includes('الأقوى بين التصنيفات'), 'confidence levels are missing');
  assert(state.strongSize > state.lowSize, 'strong figure is not visually stronger than low-confidence numbers');
});

check('weak company list is collapsed and filterable by keyboard, Arabic, and English', async () => {
  const disclosure = page.locator('#weak-companies');
  assert(!(await disclosure.evaluate(el => el.open)), 'weak list should start collapsed');
  assert(await page.$$('#companies-weak .company').then(cards => cards.length) === 82, 'weak company entries are missing');
  assert(await page.$$('#companies .company .badge').then(badges => badges.length) === 0, 'company list repeats confidence badges');
  const summary = page.locator('#weak-companies > summary');
  await summary.focus();
  await page.keyboard.press('Enter');
  assert(await disclosure.evaluate(el => el.open), 'Enter did not open the weak company list');
  await page.keyboard.press('Tab');
  assert(await page.evaluate(() => document.activeElement.id) === 'weak-company-filter', 'filter is not next in keyboard order');
  const filter = page.locator('#weak-company-filter');
  await filter.fill('PwC');
  assert(await page.$$('#companies-weak .company:not([hidden])').then(cards => cards.length) === 1, 'English company filter did not match PwC');
  await filter.fill('برايس');
  assert(await page.$$('#companies-weak .company:not([hidden])').then(cards => cards.length) === 1, 'Arabic company filter did not match PwC');
  await filter.fill('no-such-company');
  assert(await page.$$('#companies-weak .company:not([hidden])').then(cards => cards.length) === 0, 'no-match filter left cards visible');
  assert(await page.$eval('#weak-filter-empty', el => !el.hidden), 'no-match message is missing');
  assert(/0/.test(await page.$eval('#weak-filter-status', el => el.textContent)), 'zero results were not announced');
  await filter.fill('');
  assert(await page.$$('#companies-weak .company:not([hidden])').then(cards => cards.length) === 82, 'clearing filter did not restore all entries');
});

check('weak company filter remains visible and usable at mobile width', async () => {
  const mobile = await open({ width: 390, height: 844 }, { mobile: true });
  try {
    await mobile.page.click('#weak-companies > summary');
    const filter = mobile.page.locator('#weak-company-filter');
    await filter.fill('PwC');
    const state = await mobile.page.evaluate(() => ({
      width: document.documentElement.scrollWidth,
      viewport: window.innerWidth,
      field: document.querySelector('#weak-company-filter').getBoundingClientRect().toJSON(),
      matches: document.querySelectorAll('#companies-weak .company:not([hidden])').length
    }));
    assert(state.width <= state.viewport, `open filter overflows ${state.viewport}px viewport to ${state.width}px`);
    assert(state.field.width > 0 && state.field.height > 0, 'mobile filter input is not visible');
    assert(state.matches === 1, 'mobile filter did not show PwC');
  } finally {
    await mobile.context.close();
  }
});

check('quarter chart keeps independent bars, sample sizes, hatch cues, and thin text labels', async () => {
  const chart = await page.evaluate(() => [...document.querySelectorAll('#qchart .qcol')].map(col => ({
    thin: col.classList.contains('thin'),
    sample: col.querySelector('.qn')?.textContent,
    status: col.querySelector('.qstatus')?.textContent,
    pattern: getComputedStyle(col.querySelector('.bar')).backgroundImage,
    hatch: getComputedStyle(document.documentElement).getPropertyValue('--hatch-a').trim(),
    surface: getComputedStyle(document.documentElement).getPropertyValue('--surface').trim()
  })));
  assert(chart.length === 8, `expected 8 quarter bars, got ${chart.length}`);
  assert(chart.every(item => /^n=\d+$/.test(item.sample)), 'every bar needs a visible sample size');
  assert(chart.every(item => item.status === (item.thin ? 'رقيق' : 'كافي')), 'quarter text status does not match thin status');
  assert(chart.every(item => item.thin ? item.pattern.includes('repeating-linear-gradient') : !item.pattern.includes('repeating-linear-gradient')), 'thin hatch pattern is missing or applied to a sufficient quarter');
  const luminance = hex => hex.slice(1).match(/.{2}/g).map(value => parseInt(value, 16) / 255).map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4).reduce((sum, value, index) => sum + value * [.2126,.7152,.0722][index], 0);
  const darkStripe = luminance(chart[0].hatch), surface = luminance(chart[0].surface);
  assert((Math.max(darkStripe, surface) + .05) / (Math.min(darkStripe, surface) + .05) >= 3, 'hatch stripe contrast is below 3:1');
  assert(await page.$eval('#qchart', el => !el.querySelector('svg, line, polyline, path')), 'quarter points are connected by a line');
  assert(await page.$$('#qtable .qrow').then(rows => rows.length) === 8, 'detailed quarter table was removed');
  assert(await page.$eval('#econ', el => /100/.test(el.innerText) && /رقيقة/.test(el.innerText)), 'quarter caveat is missing');
});

check('all sections render their data', async () => {
  const counts = await page.evaluate(() => ({
    cards: document.querySelectorAll('#companies .company').length,
    weak: document.querySelectorAll('#companies-weak .company').length,
    chips: document.querySelectorAll('#chips .chip').length,
    quarters: document.querySelectorAll('#qchart .qcol').length,
    qrows: document.querySelectorAll('#qtable .qrow').length,
    themes: document.querySelectorAll('#postThemes .bar-row').length,
    interviews: document.querySelectorAll('#interview .bar-row').length,
    roles: document.querySelectorAll('#roles .bar-row').length,
    details: document.querySelectorAll('details').length
  }));
  assert(counts.cards === 7, 'expected 7 companies with 5+ mentions, got ' + counts.cards);
  assert(counts.weak === 82, 'expected 82 weak-data companies, got ' + counts.weak);
  assert(counts.cards + counts.weak === 89, 'company total is not 89');
  assert(counts.chips === 7, 'expected 7 suggestion chips');
  assert(counts.quarters === 8, 'expected 8 quarters');
  assert(counts.qrows === 8, 'expected 8 quarter table rows');
  assert(counts.themes > 0 && counts.interviews > 0 && counts.roles > 0, 'a topic chart is empty');
  assert(counts.details >= 15, 'collapsible disclosures are missing');
});

check('skip link focuses the search field', async () => {
  await page.goto(base, { waitUntil: 'load' });
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(400);
  const focused = await page.evaluate(() => document.activeElement && document.activeElement.id);
  assert(focused === 'search', 'skip link did not focus #search (got ' + focused + ')');
});

for (const [w, h, mobile] of [[1440, 900, false], [1024, 768, false], [768, 1024, false], [390, 844, true], [320, 700, true]]) {
  check(`no horizontal overflow at ${w}×${h}`, async () => {
    const v = await open({ width: w, height: h }, { mobile });
    try {
      const state = await v.page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        wide: [...document.querySelectorAll('body *')]
          .filter(el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.right > window.innerWidth + 1; })
          .slice(0, 5).map(el => el.tagName + '.' + el.className)
      }));
      assert(state.scrollWidth <= state.innerWidth + 1, `page is ${state.scrollWidth}px wide in a ${state.innerWidth}px viewport`);
      assert(state.wide.length === 0, 'elements past the viewport: ' + state.wide.join(', '));
      assert(v.errors.length === 0, v.errors.join('; '));
    } finally {
      await v.context.close();
    }
  });
}

await run();
await desktop.context.close();
await browser.close();
server.close();

const total = checks.length;
if (failures.length) {
  console.error(`\n${failures.length}/${total} checks failed:\n` + failures.map(f => ' - ' + f).join('\n'));
  process.exit(1);
}
console.log(`\nall ${total} checks passed`);
