import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import fs from 'fs';

const BASE = 'http://127.0.0.1:5198';
const OUT = process.argv[2] || '/tmp/axe2.json';

const browser = await chromium.launch();
const results = [];

async function navClick(page, text) {
  const link = page.locator('#staff-navigation a', { hasText: text }).first();
  if (!(await link.isVisible())) {
    const toggle = page.locator('button', { hasText: 'Menu ruang kerja' }).first();
    if (await toggle.count()) { await toggle.click(); await page.waitForTimeout(300); }
  }
  await link.click();
  await page.waitForTimeout(600);
}

async function run(page, name, width) {
  await page.waitForTimeout(350);
  const res = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
    .analyze();
  const h1 = await page.locator('h1').first().innerText().catch(() => '(none)');
  results.push({
    page: name, width, url: page.url(), h1: h1.replace(/\n/g, ' ').slice(0, 70),
    violations: res.violations.map((v) => ({
      id: v.id, impact: v.impact, help: v.help,
      nodes: v.nodes.map((n) => ({ target: n.target, html: n.html.slice(0, 200), summary: (n.failureSummary || '').split('\n').slice(0, 3).join(' ') })),
    })),
    incomplete: res.incomplete.map((v) => ({ id: v.id, nodes: v.nodes.map(n=>n.target) })),
  });
  console.log(`${name}@${width}: ${res.violations.length} violations, h1="${h1.replace(/\n/g,' ').slice(0,40)}"`);
}

for (const w of [1440, 390]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w === 390 ? 844 : 900 } });
  const page = await ctx.newPage();

  await page.goto(BASE + '/admin', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /Masuk sebagai/i }).first().click();
  await page.waitForTimeout(700);
  await run(page, 'admin-antrean', w);

  // buka detail lewat klik baris tabel (navigasi SPA) agar sesi tidak reset
  await page.locator('a', { hasText: 'Tinjau' }).first().click();
  await page.waitForTimeout(700);
  await run(page, 'admin-detail', w);

  // tab bukti
  await page.locator('a', { hasText: /^Bukti$/ }).first().click();
  await page.waitForTimeout(600);
  await run(page, 'admin-detail-bukti', w);

  // audit via sidebar (SPA)
  await navClick(page, 'Jejak aktivitas');
  await run(page, 'admin-audit', w);

  // antrean lagi, lalu buka analisis kasus
  await navClick(page, 'Antrean aduan');
  await page.locator('a', { hasText: 'Tinjau' }).first().click();
  await page.waitForTimeout(600);
  await page.locator('a', { hasText: 'Analisis kasus' }).first().click();
  await page.waitForTimeout(700);
  await run(page, 'admin-analisis', w);

  await ctx.close();
}
await browser.close();
fs.writeFileSync(OUT, JSON.stringify(results, null, 1));
console.log('saved', OUT);
