import { chromium } from '/home/munk/Downloads/POLA-FRONTEND-V4/pola/node_modules/playwright/index.mjs';
import fs from 'fs';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('http://127.0.0.1:5199/user', { waitUntil: 'networkidle' });
await p.waitForTimeout(200);
const initial = await p.evaluate(() => document.activeElement.tagName + ':' + (document.activeElement.innerText || '').replace(/\s+/g, ' ').slice(0, 40));
await p.keyboard.press('Tab');
const firstTab = await p.evaluate(() => document.activeElement.tagName + ':' + (document.activeElement.innerText || '').replace(/\s+/g, ' ').slice(0, 40));
await p.goto('http://127.0.0.1:5199/user', { waitUntil: 'networkidle' });
await p.waitForTimeout(200);
const chain = [];
for (let i = 0; i < 8; i++) {
  await p.keyboard.press('Shift+Tab');
  chain.push(await p.evaluate(() => document.activeElement.tagName + ':' + ((document.activeElement.getAttribute('aria-label') || document.activeElement.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 32))));
}
await p.locator('a.skip').focus();
const style = await p.evaluate(() => { const el = document.querySelector('a.skip'); const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return { text: el.innerText, top: r.top, height: r.height, outline: cs.outline, bg: cs.backgroundColor, color: cs.color }; });
await p.screenshot({ path: '/home/munk/Downloads/POLA-FRONTEND-V4/pola/docs/qa-v3/audit-full/evidence/screens/skip-link-focused-1440.png' });
await p.keyboard.press('Enter');
await p.waitForTimeout(250);
const after = await p.evaluate(() => ({ hash: location.hash, active: document.activeElement.tagName + '#' + document.activeElement.id }));
await p.keyboard.press('Tab');
const afterTab = await p.evaluate(() => document.activeElement.tagName + ':' + (document.activeElement.innerText || '').replace(/\s+/g, ' ').slice(0, 40));
const out = { initial, firstTab, shiftTabChain: chain, skipStyle: style, afterEnter: after, tabAfterEnter: afterTab };
fs.writeFileSync('/home/munk/Downloads/POLA-FRONTEND-V4/pola/docs/qa-v3/audit-full/evidence/json/skip-probe.json', JSON.stringify(out, null, 1));
console.log(JSON.stringify(out, null, 1));
await b.close();
