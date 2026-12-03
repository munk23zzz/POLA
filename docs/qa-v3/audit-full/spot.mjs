import { chromium } from '/home/munk/Downloads/POLA-FRONTEND-V4/pola/node_modules/playwright/index.mjs';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('http://127.0.0.1:5199/user', { waitUntil: 'networkidle' });
await p.waitForTimeout(200);
await p.locator('a.skip').focus();
await p.keyboard.press('Enter');
await p.waitForTimeout(200);
await p.keyboard.press('Tab');
console.log('Tab after skip:', await p.evaluate(() => document.activeElement.tagName + ':' + (document.activeElement.getAttribute('aria-label') || document.activeElement.innerText || '').trim().slice(0, 40)));
// enabled primary button contrast on review
await p.goto('http://127.0.0.1:5199/user/lapor/tinjau', { waitUntil: 'networkidle' });
await p.locator('#main input[type=checkbox]').first().check();
console.log('primary enabled:', await p.evaluate(() => {
  const btn = [...document.querySelectorAll('button')].find(b => /Kirim aduan/.test(b.innerText));
  const cs = getComputedStyle(btn); return { color: cs.color, bg: cs.backgroundColor, disabled: btn.disabled };
}));
// hero em gradient stops computed
await p.goto('http://127.0.0.1:5199/user', { waitUntil: 'networkidle' });
console.log('hero em:', await p.evaluate(() => { const e = document.querySelector('.hero-em'); const cs = getComputedStyle(e); return { bgImage: cs.backgroundImage, color: cs.color, size: cs.fontSize }; }));
await b.close();
