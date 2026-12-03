import { chromium } from '/home/munk/Downloads/POLA-FRONTEND-V4/pola/node_modules/playwright/index.mjs';

const BASE = 'http://127.0.0.1:5199';
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();
p.on('console', m => { if (m.type() === 'error') console.log('CONSOLE', m.text()); });
await p.goto(BASE + '/admin', { waitUntil: 'networkidle' });
console.log('entry?', await p.locator('body').innerText().then(t => t.slice(0, 80)));
await p.getByRole('button', { name: /Masuk sebagai/i }).click();
await p.waitForTimeout(500);
console.log('after enter', p.url(), (await p.locator('#main h1').first().innerText()).slice(0, 60));
for (const [label, path] of [['audit', '/admin/audit'], ['sop', '/admin/sop']]) {
  await p.locator(`a[href="${path}"]`).first().click();
  await p.waitForTimeout(300);
  console.log(label, p.url(), (await p.locator('#main h1').first().innerText()).slice(0, 50));
}
await p.locator('a[href="/admin"]').first().click();
await p.waitForTimeout(300);
await p.locator('a[aria-label^="Tinjau"]').first().click();
await p.waitForTimeout(300);
console.log('detail', p.url(), (await p.locator('#main h1').first().innerText()).slice(0, 60));
console.log('tabs', await p.locator('a[href*="/analisis"], a[href*="/tindak-lanjut"], a[href*="/temuan"]').count());
await b.close();
