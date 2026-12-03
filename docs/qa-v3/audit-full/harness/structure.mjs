import { chromium } from '/home/munk/Downloads/POLA-FRONTEND-V4/pola/node_modules/playwright/index.mjs';
import fs from 'fs';
import { BASE, reporterRoutes, adminRoutes, openAdmin, openReporterAuthed, PROBE } from './lib.mjs';

const ROOT = '/home/munk/Downloads/POLA-FRONTEND-V4/pola/docs/qa-v3/audit-full';
const browser = await chromium.launch();
const out = { structure: [], findings: null, axe: [] };

const STRUCT = `(() => {
  const ids = [...document.querySelectorAll('[id]')].map(e => e.id);
  const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
  return {
    h1: [...document.querySelectorAll('h1')].map(h => h.innerText.replace(/\\s+/g,' ').slice(0,70)),
    h2: document.querySelectorAll('h2').length, h3: document.querySelectorAll('h3').length,
    landmarks: [...document.querySelectorAll('header,nav,main,footer,aside,section[aria-label]')].map(e => e.tagName + (e.getAttribute('aria-label') ? '[' + e.getAttribute('aria-label') + ']' : '')),
    dupIds: [...new Set(dup)], lang: document.documentElement.lang,
    imgs: [...document.querySelectorAll('img')].map(i => ({ alt: i.getAttribute('alt'), src: i.getAttribute('src')?.slice(0, 40) })),
    title: document.title,
  };
})()`;

// structure across 1440 reporter + admin
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  for (const r of reporterRoutes) {
    await page.goto(BASE + r.path, { waitUntil: 'networkidle' });
    const s = await page.evaluate(STRUCT);
    out.structure.push({ id: r.id, ...s });
  }
  for (const path of ['/user/aduan/POLA-DEMO-2026', '/user/aduan/POLA-DEMO-2026/lengkapi']) {
    await openReporterAuthed(page, path);
    out.structure.push({ id: path.endsWith('lengkapi') ? 'user-lengkapi-authed' : 'user-aduan-authed', ...(await page.evaluate(STRUCT)) });
  }
  for (const r of adminRoutes) {
    await openAdmin(page, r);
    if (r.via === 'direct') await page.goto(BASE + r.path, { waitUntil: 'networkidle' });
    out.structure.push({ id: r.id, ...(await page.evaluate(STRUCT)) });
  }
  await page.goto(BASE + '/admin/tidak-ada', { waitUntil: 'networkidle' });
  out.structure.push({ id: 'admin-404', ...(await page.evaluate(STRUCT)) });
  await ctx.close();
}

// Findings page as supervisor (needs p2 default true)
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + '/admin', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /Masuk sebagai/i }).click();
  await page.waitForTimeout(250);
  await page.locator('label:has-text("Simulasi peran") select').selectOption('supervisor');
  await page.waitForTimeout(250);
  await page.locator('a[aria-label^="Tinjau"]').first().click();
  await page.waitForTimeout(300);
  await page.locator('a[href="/admin/aduan/POLA-DEMO-2026/temuan"]').first().click();
  await page.waitForTimeout(350);
  const info = await page.evaluate(() => ({ h1: document.querySelector('#main h1')?.innerText, body: document.body.innerText.slice(0, 500) }));
  out.findings = { path: new URL(page.url()).pathname, ...info };
  const AXE = fs.readFileSync('/home/munk/Downloads/POLA-FRONTEND-V4/pola/node_modules/axe-core/axe.min.js', 'utf8');
  await page.evaluate(AXE);
  const axe = await page.evaluate(async () => {
    const r = await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] }, resultTypes: ['violations'] });
    return r.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.map(n => n.target) }));
  });
  out.axe.push({ id: 'admin-temuan-supervisor', width: 1440, violations: axe });
  await page.screenshot({ path: `${ROOT}/evidence/screens/admin-temuan-supervisor-1440.png` });
  // 390 measurement
  await ctx.close();
}

// screenshot mobile menu open + admin queue small targets 390
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.goto(BASE + '/user', { waitUntil: 'networkidle' });
  await page.locator('button.mobile-menu-toggle').click();
  await page.waitForTimeout(250);
  await page.screenshot({ path: `${ROOT}/evidence/screens/mobile-menu-open-390.png` });
  await page.keyboard.press('Escape');
  await page.waitForTimeout(200);
  const state = await page.evaluate(() => ({ expanded: document.querySelector('button.mobile-menu-toggle')?.getAttribute('aria-expanded'), navDisplay: getComputedStyle(document.querySelector('#public-navigation')).display }));
  console.log('mobile menu after Escape:', JSON.stringify(state));
  await page.goto(BASE + '/admin', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /Masuk sebagai/i }).click();
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${ROOT}/evidence/screens/admin-queue-390-cells.png`, fullPage: true });
  await ctx.close();
}
await browser.close();
fs.writeFileSync(`${ROOT}/evidence/json/structure.json`, JSON.stringify(out, null, 1));
console.log('FINDINGS PAGE', JSON.stringify(out.findings));
console.log('AXE findings page', JSON.stringify(out.axe));
for (const s of out.structure) {
  if (s.h1.length !== 1 || s.dupIds.length) console.log('STRUCT', s.id, 'h1=', s.h1, 'dup=', s.dupIds);
}
console.log('structure rows', out.structure.length);
