import { chromium } from '/home/munk/Downloads/POLA-FRONTEND-V4/pola/node_modules/playwright/index.mjs';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('http://127.0.0.1:5199/user/lapor/tinjau', { waitUntil: 'networkidle' });
await p.locator('#main input[type=checkbox]').first().check();
await p.waitForTimeout(400);
console.log(await p.evaluate(() => {
  const btn = [...document.querySelectorAll('button')].find(b => /Kirim aduan/.test(b.innerText));
  const cs = getComputedStyle(btn);
  return { cls: btn.className, disabled: btn.disabled, matchesDisabled: btn.matches(':disabled'), color: cs.color, bg: cs.backgroundColor, bgImage: cs.backgroundImage, opacity: cs.opacity };
}));
await p.locator('#main aside').screenshot({ path: '/home/munk/Downloads/POLA-FRONTEND-V4/pola/docs/qa-v3/audit-full/evidence/screens/review-consent-1440.png' });
await b.close();
