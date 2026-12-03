import { chromium } from '/home/munk/Downloads/POLA-FRONTEND-V4/pola/node_modules/playwright/index.mjs';
import fs from 'fs';
const AXE = fs.readFileSync('/home/munk/Downloads/POLA-FRONTEND-V4/pola/node_modules/axe-core/axe.min.js', 'utf8');
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('http://127.0.0.1:5199/user', { waitUntil: 'networkidle' });
await p.evaluate(AXE);
const r = await p.evaluate(async () => {
  const res = await window.axe.run(document, { resultTypes: ['violations', 'incomplete', 'passes', 'inapplicable'] });
  return { v: res.violations.map(v => [v.id, v.impact, v.nodes.length]), pass: res.passes.length, ina: res.inapplicable.length, inc: res.incomplete.map(v => [v.id, v.nodes.length]), testCount: res.testEngine.version };
});
console.log(JSON.stringify(r, null, 1));
console.log('--- tags sample ---');
const r2 = await p.evaluate(async () => {
  const res = await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa'] }, resultTypes: ['violations'] });
  return { n: res.violations.length, rules: res.violations.map(v=>v.id), engine: res.testEngine };
});
console.log(JSON.stringify(r2));
await b.close();
