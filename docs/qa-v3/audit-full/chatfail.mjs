import { chromium } from '/home/munk/Downloads/POLA-FRONTEND-V4/pola/node_modules/playwright/index.mjs';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
const errs = [];
p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
await p.goto('http://127.0.0.1:5199/user/chat', { waitUntil: 'networkidle' });
await p.locator('details summary:has-text("Kontrol demo")').click().catch(() => {});
const cb = p.locator('input[type=checkbox]').first();
if (await cb.count()) await cb.check();
await p.locator('#main textarea').first().fill('Uji respons gagal.');
await p.getByRole('button', { name: /Kirim pesan/ }).click();
await p.waitForTimeout(1200);
const st = await p.evaluate(() => ({
  body: document.querySelector('#main .messages')?.innerText.replace(/\s+/g,' ').slice(-400),
  alerts: [...document.querySelectorAll('[role=alert]')].map(a => a.innerText.replace(/\s+/g,' ')).slice(0,2),
  retry: [...document.querySelectorAll('button')].map(b=>b.innerText.trim()).filter(t=>/Coba|Ulang|Kirim/i.test(t)),
}));
console.log(JSON.stringify(st, null, 1), 'console', errs);
await p.screenshot({ path: '/home/munk/Downloads/POLA-FRONTEND-V4/pola/docs/qa-v3/audit-full/evidence/screens/state-chat-fail-1440.png' });
await b.close();
