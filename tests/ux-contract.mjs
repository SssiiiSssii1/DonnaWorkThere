import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const app = fs.readFileSync(path.join(ROOT, 'app.js'), 'utf8');

function check(name, fn) {
  try {
    fn();
    console.log('  ok   ' + name);
  } catch (error) {
    console.error('  FAIL ' + name + ' — ' + error.message);
    process.exitCode = 1;
  }
}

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
