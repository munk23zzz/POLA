import { chromium } from '/home/munk/Downloads/POLA-FRONTEND-V4/pola/node_modules/playwright/index.mjs';
import fs from 'fs';
const ROOT = '/home/munk/Downloads/POLA-FRONTEND-V4/pola/docs/qa-v3/audit-full';
const BASE = 'http://127.0.0.1:5199';
const AXE = fs.readFileSync('/home/munk/Downloads/POLA-FRONTEND-V4/pola/node_modules/axe-core/axe.min.js', 'utf8');
const b = await chromium.launch();
const out = [];
for (const width of [1440, 390]) {
  const ctx = await b.newContext({ viewport: { width, height: width < 768 ? 800 : 900 } });
  const p = await ctx.newPage();
  await p.goto(BASE + '/admin', { waitUntil: 'networkidle' });
  await p.getByRole('button', { name: /Masuk sebagai/i }).click();
  await p.waitForTimeout(200);
  await p.locator('label:has-text("Simulasi peran") select').selectOption('supervisor');
  await p.waitForTimeout(200);
  if (width < 1024) { const t = p.locator('button.staff-navigation-toggle'); if (await t.isVisible()) { await t.click(); await p.waitForTimeout(150); } }
  await p.locator('a[aria-label^="Tinjau"]').first().click();
  await p.waitForTimeout(300);
  await p.locator('a[href="/admin/aduan/POLA-DEMO-2026/temuan"]').first().click();
  await p.waitForTimeout(350);
  await p.evaluate(AXE);
  const v = await p.evaluate(async () => {
    const r = await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] }, resultTypes: ['violations'] });
    return r.violations.map(x => ({ id: x.id, impact: x.impact, targets: x.nodes.map(n => n.target) }));
  });
  out.push({ id: 'admin-temuan-supervisor', width, violations: v });
  console.log(width, v.length === 0 ? 'clean' : JSON.stringify(v));
  await ctx.close();
}
await b.close();
fs.writeFileSync(`${ROOT}/evidence/json/axe-extra.json`, JSON.stringify(out, null, 1));
