import { chromium } from '/home/munk/Downloads/POLA-FRONTEND-V4/pola/node_modules/playwright/index.mjs';
import fs from 'fs';
import { BASE, reporterRoutes, adminRoutes, openAdmin, openReporterAuthed } from './lib.mjs';

const ROOT = '/home/munk/Downloads/POLA-FRONTEND-V4/pola/docs/qa-v3/audit-full';
const AXE = fs.readFileSync('/home/munk/Downloads/POLA-FRONTEND-V4/pola/node_modules/axe-core/axe.min.js', 'utf8');
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const results = [];
const browser = await chromium.launch();

async function runAxe(page, id, width, path, finalPath) {
  await page.evaluate(AXE);
  const res = await page.evaluate(async (tags) => {
    return await window.axe.run(document, {
      runOnly: { type: 'tag', values: tags },
      resultTypes: ['violations', 'incomplete'],
    });
  }, TAGS);
  const compact = (arr) => arr.map((v) => ({
    id: v.id, impact: v.impact, help: v.help, description: v.description, tags: v.tags,
    nodes: v.nodes.length,
    targets: v.nodes.slice(0, 12).map((n) => ({
      target: n.target, html: (n.html || '').slice(0, 220),
      failureSummary: (n.failureSummary || '').slice(0, 300),
      any: (n.any || []).map((a) => ({ id: a.id, message: (a.message || '').slice(0, 200), data: a.data })),
    })),
  }));
  const entry = {
    id, width, path, finalPath,
    violations: compact(res.violations),
    incomplete: compact(res.incomplete).map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes })),
  };
  results.push(entry);
  if (res.violations.length) {
    console.log(`AXE ${id}@${width}: ${res.violations.map((v) => `${v.id}(${v.impact},${v.nodes.length})`).join(', ')}`);
  } else console.log(`AXE ${id}@${width}: clean`);
}

for (const width of [1440, 390]) {
  const ctx = await browser.newContext({ viewport: { width, height: width < 768 ? 800 : 900 } });
  const page = await ctx.newPage();
  page.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE', m.text().slice(0, 200)); });

  for (const r of reporterRoutes) {
    await page.goto(BASE + r.path, { waitUntil: 'networkidle' });
    await page.waitForTimeout(150);
    await runAxe(page, r.id, width, r.path, new URL(page.url()).pathname);
  }

  for (const r of [{ id: 'user-aduan-authed', path: '/user/aduan/POLA-DEMO-2026' }, { id: 'user-lengkapi-authed', path: '/user/aduan/POLA-DEMO-2026/lengkapi' }]) {
    await openReporterAuthed(page, r.path);
    await runAxe(page, r.id, width, r.path, new URL(page.url()).pathname);
  }

  for (const r of adminRoutes) {
    await openAdmin(page, r);
    if (r.via === 'direct') await page.goto(BASE + r.path, { waitUntil: 'networkidle' });
    await page.waitForTimeout(200);
    await runAxe(page, r.id, width, r.path, new URL(page.url()).pathname);
  }

  await page.goto(BASE + '/admin/tidak-ada', { waitUntil: 'networkidle' });
  await runAxe(page, 'admin-404', width, '/admin/tidak-ada', '/admin/tidak-ada');
  await ctx.close();
}
await browser.close();
fs.writeFileSync(`${ROOT}/evidence/json/axe.json`, JSON.stringify(results, null, 1));

const summary = new Map();
for (const r of results) {
  for (const v of r.violations) {
    const key = v.id;
    const cur = summary.get(key) || { id: v.id, impact: v.impact, help: v.help, routes: new Set(), nodeCount: 0, sampleTargets: [] };
    cur.routes.add(r.id + '@' + r.width);
    cur.nodeCount += v.nodes;
    for (const n of v.targets) if (cur.sampleTargets.length < 6 && !cur.sampleTargets.includes(n.target.join(' '))) cur.sampleTargets.push(n.target.join(' '));
    summary.set(key, cur);
  }
}
console.log('=== SUMMARY ===');
for (const v of summary.values()) {
  console.log(`${v.id} | ${v.impact} | routes=${v.routes.size} | nodes=${v.nodeCount} | targets=${v.sampleTargets.slice(0, 4).join(' ;; ')}`);
}
