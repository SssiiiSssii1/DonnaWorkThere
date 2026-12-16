import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const app = fs.readFileSync(path.join(ROOT, 'app.js'), 'utf8');
const data = fs.readFileSync(path.join(ROOT, 'data.js'), 'utf8');
const css = fs.readFileSync(path.join(ROOT, 'styles.css'), 'utf8');
const smoke = fs.readFileSync(path.join(ROOT, 'tests/smoke.mjs'), 'utf8');
const sourceData = fs.readFileSync(path.join(ROOT, 'DATA.md'), 'utf8');

function check(name, fn) {
  try {
    fn();
    console.log('  ok   ' + name);
  } catch (error) {
    console.error('  FAIL ' + name + ' — ' + error.message);
    process.exitCode = 1;
  }
}

check('browser smoke checks are executed before their browser is closed', () => {
  const runAt = smoke.indexOf('await run();');
  const closeAt = smoke.indexOf('await browser.close();');
  assert.ok(runAt >= 0 && runAt < closeAt, 'browser checks are registered but never run');
});

check('methodology links are not repeated across content and renderers', () => {
  const links = (html + app).match(/المنهجية والحدود بالتفصيل/g) || [];
  assert.ok(links.length <= 6, `expected at most 6 section links, found ${links.length}`);
});

check('mention-is-not-experience caveat appears only near search and methodology', () => {
  const matches = (html + app).match(/ذكر الشركة مش تجربة شغل/g) || [];
  assert.equal(matches.length, 2, `expected 2 canonical caveats, found ${matches.length}`);
  assert.match(html.slice(html.indexOf('id="search"'), html.indexOf('<main')), /ذكر الشركة مش تجربة شغل/);
  assert.match(html.slice(html.indexOf('id="method"'), html.indexOf('id="policy"')), /ذكر الشركة مش تجربة شغل/);
});

check('classifier confidence uses the requested shared levels', () => {
  assert.match(app, /confidenceLevels\s*=\s*Object\.freeze\(/, 'shared confidenceLevels constant is missing');
  const mapping = app.slice(app.indexOf('confidenceLevels'), app.indexOf('};', app.indexOf('confidenceLevels')));
  for (const [key, level] of [
    ['postType', 'ضعيفة'], ['economy', 'ضعيفة'], ['salaryDetection', 'ضعيفة'],
    ['topics', 'متوسطة'], ['companyDetection', 'متوسطة'], ['roles', 'الأقوى بين التصنيفات']
  ]) {
    assert.match(mapping, new RegExp(`${key}\\s*:\\s*["']${level}["']`), `${key} does not map to ${level}`);
  }
  assert.doesNotMatch(html + app, /عالية/);
  assert.ok(css.includes('.low-confidence-number'), 'low confidence numbers are not styled');
});

check('technical classifier metrics are confined to methodology/disclosures', () => {
  const publicHtml = html
    .replace(/<section id="method"[\s\S]*?<\/section>/, '')
    .replace(/<details[^>]*>[\s\S]*?<\/details>/g, '');
  assert.doesNotMatch(publicHtml, /\b(?:precision|recall|F1)\b/i, 'metric label remains in visible main content');
  const mentionLine = app.slice(app.indexOf('var mentionLine='), app.indexOf('var commentsStat='));
  assert.doesNotMatch(mentionLine, /\b(?:precision|recall|F1)\b/i, 'company report exposes technical metrics');
});

check('report and compare actions name the data they actually show', () => {
  assert.ok(html.includes('id="go" type="submit">شوف بيانات الشركة</button>'), 'report action is missing');
  assert.ok(html.includes('id="compare-go">قارن بيانات الشركتين</button>'), 'compare action is missing');
  assert.ok(!/شوف التقرير|id="compare-go">قارن<\//.test(html + app), 'an ambiguous action label remains');
});

check('sections follow the requested order and top links match their sections', () => {
  const orderedIds = ['featured-companies', 'key-findings', 'econ', 'market', 'companies-sec', 'radar', 'method', 'policy'];
  const positions = orderedIds.map(id => html.indexOf(`id="${id}"`));
  assert.ok(positions.every(position => position >= 0), 'a requested section anchor is missing');
  assert.deepEqual(positions, [...positions].sort((a, b) => a - b), 'page sections are out of order');
  const headerEnd = html.indexOf('</header>');
  assert.ok(html.indexOf('id="compare"') < headerEnd, 'compare controls should stay with the hero/search flow');
  const formEnd = html.indexOf('</form>');
  const chipsAt = html.indexOf('id="chips"');
  assert.ok(chipsAt > formEnd && chipsAt < html.indexOf('</section>', html.indexOf('id="featured-companies"')), 'most-mentioned shortcuts are not in their own section');
  for (const id of orderedIds) assert.ok(html.includes(`href="#${id}"`), `navigation/quick link missing for #${id}`);
});

check('key findings strip uses only the existing high-validation groups', () => {
  assert.ok(html.includes('id="key-findings"'), 'key-findings section is missing');
  assert.ok(html.includes('id="key-finding-cards"'), 'key-finding-cards target is missing');
  assert.ok(data.includes('["Data / AI",79]'), 'existing role count is missing');
  assert.ok(data.includes('["تعلم ونمو",121]'), 'existing topic count is missing');
  assert.ok(data.includes('name:"Wuzzuf", posts:13'), 'existing company mention count is missing');
  assert.ok(app.includes('confidenceChip('), 'finding confidence chips are missing');
});

check('weak-data directory is collapsed, labelled, and filterable without repeating row badges', () => {
  assert.ok(/<details[^>]*id="weak-companies"/.test(html), 'weak company disclosure is missing');
  assert.ok(html.includes('اعرض الكل'), 'weak list disclosure label is missing');
  assert.ok(html.includes('id="weak-company-filter"'), 'weak list filter is missing');
  assert.ok(html.includes('id="weak-filter-status" role="status" aria-live="polite"'), 'filter results are not announced');
  assert.ok(app.includes('data-search'), 'company names are not searchable');
});

check('Arabic prose measure, line height, and paragraph spacing are constrained', () => {
  assert.match(css, /body\s*\{[^}]*line-height:\s*1\.8;/s, 'body line height should be about 1.8');
  assert.match(css, /p\s*\{[^}]*max-width:\s*68ch;/s, 'paragraph measure should be 68ch');
  assert.match(css, /p\s*\+\s*p\s*\{[^}]*margin-block-start:/s, 'paragraph spacing is inconsistent');
});

check('header metadata preserves all facts in exactly four chips', () => {
  assert.equal((html.match(/class="meta-chip/g) || []).length, 4, 'header should contain exactly four metadata chips');
  assert.ok(html.includes('كل الـ<b class="num">621</b> بوست متصنفين'), 'post denominator note was dropped');
  assert.ok(html.includes('1967') === false || html.includes('1,967'), 'comment sample size was changed');
  assert.ok(html.includes('المصدر الوحيد'), 'source chip is missing');
  assert.ok(html.includes('8 فبراير 2025') && html.includes('16 ديسمبر 2026'), 'date metadata is missing');
});

check('policy contact is configurable without a fabricated destination', () => {
  assert.ok(app.includes('CONTACT_EMAIL = ""'), 'single empty contact configuration is missing');
  assert.ok(app.includes('TODO: set the real contact email'), 'contact configuration TODO is missing');
  assert.ok(html.includes('id="policy-contact-form"'), 'contact request form is missing');
  for (const kind of ['رد', 'تصحيح', 'حذف']) assert.ok(html.includes(kind), `contact request type ${kind} is missing`);
  assert.ok(html.includes('id="contact-status" role="status" aria-live="polite"'), 'contact status is not announced');
});

check('search combobox has a stable live result announcer and complete state hooks', () => {
  assert.ok(html.includes('role="combobox"'), 'company search is not a combobox');
  assert.ok(html.includes('aria-expanded="false"') && html.includes('aria-controls="suggest"'), 'combobox state/controls are missing');
  assert.ok(html.includes('id="search-results-live" role="status" aria-live="polite"'), 'stable result-count announcer is missing');
  assert.ok(html.includes('role="listbox"'), 'suggestion listbox is missing');
  assert.ok(app.includes('aria-activedescendant'), 'active option state is not managed');
  assert.ok(app.includes('search-results-live'), 'result count is not announced');
});

check('numeric and Latin runs are isolated in RTL content', () => {
  assert.match(css, /\.num\s*\{[^}]*unicode-bidi:\s*isolate/s, 'numeric runs are not isolated');
  assert.match(css, /\.name-en\s*\{[^}]*unicode-bidi:\s*isolate/s, 'English company names are not isolated');
  assert.ok(html.includes('<bdi dir="ltr">n = <span class="num">621</span></bdi>'), 'sample-size expression is not wrapped as one LTR run');
  assert.ok(html.includes('<bdi dir="ltr">100+</bdi>'), '100+ is not wrapped as one LTR run');
  assert.ok(html.includes('<bdi dir="ltr">F1 <span class="num">0.53</span></bdi>'), 'F1 metric is not wrapped as one LTR run');
});

check('salary verification grades reconcile to the source total and ranges display once', () => {
  const salaryStart = html.indexOf('<h3>المرتبات:');
  const salaryEnd = html.indexOf('</section>', salaryStart);
  const salary = html.slice(salaryStart, salaryEnd);
  assert.ok(/غير متحقق/.test(salary), 'source-documented unverified salary bucket is missing');
  assert.ok(salary.includes('~<span class="num">5</span>'), 'derived fifth tier count is missing');
  assert.equal((salary.match(/نطاقات مرتبات منشورة/g) || []).length, 1, 'zero published salary ranges are repeated');
  assert.ok(sourceData.includes("'unverified_single': 5"), 'salary source does not record the unverified single-mention bucket');
});

check('percentage bases are captions, not repeated disclosure headings', () => {
  const summaries = [...html.matchAll(/<summary[^>]*>([\s\S]*?)<\/summary>/g)]
    .map(match => match[1].replace(/<[^>]+>/g, ''));
  const repeatedRules = summaries.filter(text => /قاعدة (?:النسبة|كل نسبة|نسبة)/.test(text));
  assert.equal(repeatedRules.length, 0, `found ${repeatedRules.length} denominator summaries`);
  assert.ok((html.match(/class="base-note"/g) || []).length >= 5, 'figure captions are missing');
  assert.ok((html.match(/ليه الرقم ده تقريبي؟/g) || []).length >= 1, 'approximation disclosure label is missing');
  for (const id of ['econ', 'market']) {
    const start = html.indexOf(`id="${id}"`);
    const end = html.indexOf('</section>', start);
    assert.match(html.slice(start, end), /ليه الرقم ده تقريبي؟/, `${id} has no approximation disclosure`);
  }
  const salary = html.slice(html.indexOf('المرتبات:'), html.indexOf('</section>', html.indexOf('المرتبات:')));
  assert.match(salary, /ليه الرقم ده تقريبي؟/, 'salary caveat is not disclosed');
});
