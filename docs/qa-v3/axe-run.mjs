import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import fs from 'fs';

const BASE = 'http://127.0.0.1:5198';
const OUT = process.argv[2] || '/tmp/axe.json';

const pages = [
  { name: 'landing', path: '/user' },
  { name: 'chat', path: '/user/chat' },
  { name: 'formulir', path: '/user/lapor/formulir' },
  { name: 'tinjau', path: '/user/lapor/tinjau' },
  { name: 'riwayat', path: '/user/riwayat' },
  { name: 'bantuan', path: '/user/bantuan' },
  { name: 'cara-melapor', path: '/user/cara-melapor' },
  { name: 'personalisasi', path: '/user/personalisasi' },
  { name: 'admin-antrean', path: '/admin', staff: true },
  { name: 'admin-detail', path: '/admin/aduan/POLA-DEMO-2026-B', staff: true },
  { name: 'admin-audit', path: '/admin/audit', staff: true },
];

const widths = [1440, 390];

const browser = await chromium.launch();
const results = [];

for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w === 390 ? 844 : 900 } });
  const page = await ctx.newPage();
  for (const p of pages) {
    try {
      await page.goto(BASE + p.path, { waitUntil: 'networkidle' });
      if (p.staff) {
        const enter = page.getByRole('button', { name: /Masuk sebagai/i });
        if (await enter.count()) {
          await enter.first().click();
          await page.waitForTimeout(600);
        }
        if (p.path !== '/admin') {
          await page.goto(BASE + p.path, { waitUntil: 'networkidle' });
          await page.waitForTimeout(600);
        }
      }
      await page.waitForTimeout(400);
      const res = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
        .analyze();
      const url = page.url();
      results.push({
        page: p.name,
        width: w,
        url,
        violations: res.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          help: v.help,
          nodes: v.nodes.map((n) => ({ target: n.target, html: n.html.slice(0, 160), summary: n.failureSummary?.split('\n').slice(0, 3).join(' ') })),
        })),
        incomplete: res.incomplete.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length })),
      });
      console.log(`${p.name}@${w}: ${res.violations.length} violations`);
    } catch (e) {
      results.push({ page: p.name, width: w, error: String(e).slice(0, 300) });
      console.log(`${p.name}@${w}: ERROR ${e}`);
    }
  }
  await ctx.close();
}
await browser.close();
fs.writeFileSync(OUT, JSON.stringify(results, null, 1));
console.log('saved', OUT);
