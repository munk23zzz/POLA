import { chromium } from '/home/munk/Downloads/POLA-FRONTEND-V4/pola/node_modules/playwright/index.mjs';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('http://127.0.0.1:5199/user', { waitUntil: 'networkidle' });
await p.waitForTimeout(200);
console.log('active on load:', await p.evaluate(() => document.activeElement.tagName + ' ' + (document.activeElement.innerText || '').slice(0, 30)));
await p.locator('a.skip').focus();
const st = await p.evaluate(() => {
  const el = document.querySelector('a.skip');
  const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
  return { text: el.innerText, top: r.top, h: r.height, outline: cs.outline, boxShadow: cs.boxShadow, color: cs.color, bg: cs.backgroundColor };
});
console.log('skip focused style:', st);
await p.screenshot({ path: '/home/munk/Downloads/POLA-FRONTEND-V4/pola/docs/qa-v3/audit-full/evidence/screens/skip-link-focused-1440.png' });
await p.keyboard.press('Enter');
await p.waitForTimeout(300);
console.log('after Enter:', await p.evaluate(() => ({ hash: location.hash, active: document.activeElement.tagName + '#' + document.activeElement.id, scroll: window.scrollY })));
// shift-tab chain backwards from h1
await p.goto('http://127.0.0.1:5199/user', { waitUntil: 'networkidle' });
await p.waitForTimeout(200);
const chain = [];
for (let i = 0; i < 8; i++) {
  await p.keyboard.press('Shift+Tab');
  chain.push(await p.evaluate(() => document.activeElement.tagName + ':' + ((document.activeElement.getAttribute('aria-label') || document.activeElement.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 30))));
}
console.log('shift-tab from h1:', chain.join(' → '));
// keyboard tab count to reach header from h1 forward
await b.close();
