import { chromium } from '/home/munk/Downloads/POLA-FRONTEND-V4/pola/node_modules/playwright/index.mjs';
import fs from 'fs';
import { BASE, reporterRoutes } from './lib.mjs';

const ROOT = '/home/munk/Downloads/POLA-FRONTEND-V4/pola/docs/qa-v3/audit-full';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const out = { kpi: {}, dates: [], claims: [], labels: {} };

// KPI vs table on admin queue
await page.goto(BASE + '/admin', { waitUntil: 'networkidle' });
await page.getByRole('button', { name: /Masuk sebagai/i }).click();
await page.waitForTimeout(400);
const kpi = await page.evaluate(() => ({
  cards: [...document.querySelectorAll('.staff-metrics button')].map(b => ({ label: b.querySelector('span')?.innerText, n: b.querySelector('strong')?.innerText, sub: b.querySelector('small')?.innerText })),
  status: document.querySelector('.staff-queue-heading [role=status]')?.innerText,
  sidebar: document.querySelector('.staff-navigation a span')?.innerText,
  pageInfo: [...document.querySelectorAll('.staff-main span')].map(s => s.innerText).find(t => /^Halaman /.test(t)),
  rows: document.querySelectorAll('.staff-table-wrap tbody tr').length,
}));
const tally = {};
const pages = [];
let guard = 0;
while (guard++ < 10) {
  const rows = await page.evaluate(() => [...document.querySelectorAll('.staff-table-wrap tbody tr')].map(tr => ({
    ref: tr.querySelector('strong')?.innerText, status: tr.querySelector('td:nth-child(2)')?.innerText.trim(), owner: tr.querySelector('td:nth-child(4)')?.innerText.trim(),
  })));
  rows.forEach(r => { tally[r.status] = (tally[r.status] || 0) + 1; });
  pages.push(rows);
  const next = page.getByRole('button', { name: /Berikutnya/ });
  if (await next.isDisabled()) break;
  await next.click();
  await page.waitForTimeout(250);
}
out.kpi = { ...kpi, tally, pages: pages.length, allRows: pages.flat() };
console.log('KPI', JSON.stringify(kpi), 'TALLY', JSON.stringify(tally), 'pages', pages.length);

// dates + claims across reporter + admin surfaces
const scan = async (id) => {
  const d = await page.evaluate(() => {
    const t = document.body.innerText;
    const dates = [...t.matchAll(/\b(\d{1,2})\s+(Januari|Februari|Maret|April|Mei|Juni|Juli|Agustus|September|Oktober|November|Desember)\s+(20\d\d)/g)].map(m => m[0]);
    const words = ['terenkripsi', 'dijamin', '100%', 'selalu aman', 'tidak pernah', '24 jam', 'segera ditindaklanjuti', 'petugas akan menghubungi'];
    const hits = words.filter(w => t.toLowerCase().includes(w));
    return { dates: [...new Set(dates)], hits, hasDemo: /demo|sintetis|fiktif|simulasi/i.test(t), len: t.length };
  });
  out.dates.push({ id, dates: d.dates });
  out.claims.push({ id, hits: d.hits });
  out.labels[id] = { hasDemo: d.hasDemo, len: d.len };
};
for (const r of reporterRoutes) { await page.goto(BASE + r.path, { waitUntil: 'networkidle' }); await scan(r.id); }
for (const path of ['/admin', '/admin/audit', '/admin/sop', '/admin/intelijen', '/admin/temuan', '/admin/penugasan']) {
  await page.goto(BASE + '/admin', { waitUntil: 'networkidle' });
  const enter = page.getByRole('button', { name: /Masuk sebagai/i });
  if (await enter.count()) { await enter.click(); await page.waitForTimeout(250); }
  if (path === '/admin/intelijen' || path === '/admin/temuan' || path === '/admin/penugasan') {
    await page.locator('label:has-text("Simulasi peran") select').selectOption('supervisor');
    await page.waitForTimeout(250);
  }
  const a = page.locator(`a[href="${path}"]`).first();
  if (await a.count()) { await a.click(); await page.waitForTimeout(300); }
  await scan('admin' + path.replace('/admin', '') || 'admin-root');
  if (path === '/admin/intelijen') {
    out.intelijen = await page.evaluate(() => document.body.innerText.slice(0, 3000));
  }
}
await browser.close();
fs.writeFileSync(`${ROOT}/evidence/json/claims.json`, JSON.stringify(out, null, 1));
console.log('DATES', JSON.stringify(out.dates.filter(d => d.dates.length)));
console.log('CLAIMS', JSON.stringify(out.claims.filter(c => c.hits.length)));
console.log('NO-DEMO-LABEL', JSON.stringify(out.labels));
