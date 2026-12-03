import { chromium } from '/home/munk/Downloads/POLA-FRONTEND-V4/pola/node_modules/playwright/index.mjs';
const b = await chromium.launch();
for (const width of [768, 390, 320]) {
  const ctx = await b.newContext({ viewport: { width, height: 844 } });
  const p = await ctx.newPage();
  await p.goto('http://127.0.0.1:5199/user/riwayat', { waitUntil: 'networkidle' });
  await p.locator('summary:has-text("Coba dengan aduan fiktif")').click();
  await p.getByRole('button', { name: /Isi kredensial demo/i }).click();
  await p.getByRole('button', { name: /Buka aduan/i }).click();
  await p.waitForTimeout(400);
  const st = await p.evaluate(() => {
    const q = (s) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return { x: Math.round(r.x), right: Math.round(r.right), w: Math.round(r.width), h: Math.round(r.height), text: e.innerText.trim().slice(0, 20) }; };
    return {
      sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth,
      htmlOverflowX: getComputedStyle(document.documentElement).overflowX, bodyOverflowX: getComputedStyle(document.body).overflowX,
      quick: q('.quick-exit'), lock: q('.header-actions .quiet'), logo: q('header .logo'), nav: q('#public-navigation'),
      buttons: [...document.querySelectorAll('header button, header a')].map(e => { const r = e.getBoundingClientRect(); return e.innerText.replace(/\s+/g,' ').trim().slice(0,22) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height); }),
    };
  });
  console.log(width, JSON.stringify(st, null, 1));
  await p.screenshot({ path: `/home/munk/Downloads/POLA-FRONTEND-V4/pola/docs/qa-v3/audit-full/evidence/screens/header-overflow-${width}.png` });
  await ctx.close();
}
await b.close();
