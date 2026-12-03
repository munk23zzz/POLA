import { chromium } from '/home/munk/Downloads/POLA-FRONTEND-V4/pola/node_modules/playwright/index.mjs';
import fs from 'fs';
import { BASE, PROBE } from './lib.mjs';

const ROOT = '/home/munk/Downloads/POLA-FRONTEND-V4/pola/docs/qa-v3/audit-full';
const b = await chromium.launch();
const rows = [];
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.clock.install();
const navs = [];
page.on('framenavigated', (f) => { if (f === page.mainFrame()) navs.push(new URL(f.url()).pathname); });
await page.goto(BASE + '/user/riwayat', { waitUntil: 'networkidle' });
await page.locator('summary:has-text("Coba dengan aduan fiktif")').click();
await page.getByRole('button', { name: /Isi kredensial demo/i }).click();
await page.getByRole('button', { name: /Buka aduan/i }).click();
await page.waitForTimeout(300);
await page.clock.fastForward(15 * 60 * 1000 + 1500);
await page.waitForTimeout(600);
const st = await page.evaluate(() => ({ path: location.pathname, h1: document.querySelector('#main h1')?.innerText, hasRef: document.body.innerText.includes('POLA-DEMO-2026'), url: location.href }));
console.log('EXPIRY path', st.path, 'h1', st.h1, 'navs', JSON.stringify(navs));
await page.screenshot({ path: `${ROOT}/evidence/screens/session-expiry-landing-1440.png` });
await ctx.close();

// single route matrix at all widths: supervisor findings
for (const width of [1440, 1024, 768, 390, 320]) {
  const c = await b.newContext({ viewport: { width, height: width < 768 ? 800 : 900 } });
  const p = await c.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('response', r => { if (r.status() >= 400) errs.push(r.status() + ' ' + r.url()); });
  await p.goto(BASE + '/admin', { waitUntil: 'networkidle' });
  await p.getByRole('button', { name: /Masuk sebagai/i }).click();
  await p.waitForTimeout(250);
  await p.locator('label:has-text("Simulasi peran") select').selectOption('supervisor');
  await p.waitForTimeout(250);
  if (width < 1024) { const t = p.locator('button.staff-navigation-toggle'); if (await t.isVisible()) { await t.click(); await p.waitForTimeout(200); } }
  await p.locator('a[aria-label^="Tinjau"]').first().click();
  await p.waitForTimeout(300);
  await p.locator('a[href="/admin/aduan/POLA-DEMO-2026/temuan"]').first().click();
  await p.waitForTimeout(350);
  const m = await p.evaluate(PROBE);
  const h1 = await p.locator('#main h1').innerText();
  const fail = m.scrollWidth > m.clientWidth + 1 || errs.length > 0;
  if (fail) await p.screenshot({ path: `${ROOT}/evidence/screens/admin-temuan-supervisor-${width}.png` });
  rows.push({ id: 'admin-temuan-supervisor', width, finalPath: new URL(p.url()).pathname, h1, scrollWidth: m.scrollWidth, clientWidth: m.clientWidth, offenders: m.offenders, errors: errs, status: fail ? 'FAIL' : 'PASS' });
  console.log(width, fail ? 'FAIL' : 'PASS', m.scrollWidth + '/' + m.clientWidth, h1, errs.slice(0, 2));
  await c.close();
}
fs.writeFileSync(`${ROOT}/evidence/json/extra.json`, JSON.stringify({ expiry: { ...st, navs }, rows }, null, 1));
await b.close();
