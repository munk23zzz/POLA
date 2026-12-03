import { chromium } from '/home/munk/Downloads/POLA-FRONTEND-V4/pola/node_modules/playwright/index.mjs';
import fs from 'fs';
import { BASE, WIDTHS, reporterRoutes, adminRoutes, openAdmin, openReporterAuthed, PROBE } from './lib.mjs';

const OUT = '/home/munk/Downloads/POLA-FRONTEND-V4/pola/docs/qa-v3/audit-full/evidence';
const only = process.env.ONLY_WIDTHS ? process.env.ONLY_WIDTHS.split(',').map(Number) : WIDTHS;
const results = [];
const browser = await chromium.launch();

for (const width of only) {
  const ctx = await browser.newContext({ viewport: { width, height: width < 768 ? 800 : 900 } });
  const page = await ctx.newPage();
  let bucket = { console: [], errors: [], failed: [], requests: [], responses: [] };
  page.on('console', (m) => { if (m.type() === 'error') bucket.console.push(m.text().slice(0, 400)); });
  page.on('pageerror', (e) => bucket.errors.push(String(e).slice(0, 400)));
  page.on('requestfailed', (r) => bucket.failed.push(`${r.method()} ${r.url()} :: ${r.failure()?.errorText}`));
  page.on('response', (r) => { bucket.responses.push(`${r.status()} ${r.url()}`); if (r.status() >= 400) bucket.failed.push(`${r.status()} ${r.url()}`); });
  page.on('request', (r) => bucket.requests.push(r.url()));

  const record = async (route, expectedPath) => {
    await page.waitForTimeout(150);
    const m = await page.evaluate(PROBE);
    const info = await page.evaluate(() => ({
      title: document.title,
      h1: (document.querySelector('#main h1, #main h2')?.innerText || '').replace(/\s+/g, ' ').slice(0, 90),
      bodyLen: document.body.innerText.length,
      dialogs: document.querySelectorAll('[role=dialog]').length,
    }));
    const path = new URL(page.url()).pathname;
    const overflow = m.scrollWidth > m.clientWidth + 1;
    const consoleErrs = [...bucket.console];
    const failed = [...bucket.failed];
    const unexpected = expectedPath ? path !== expectedPath : false;
    const fail = overflow || consoleErrs.length > 0 || failed.length > 0 || unexpected || m.bodyLen < 20;
    let shot = null;
    if (fail) {
      shot = `${OUT}/screens/${route.id}-${width}.png`;
      await page.screenshot({ path: shot, fullPage: false });
    }
    results.push({
      id: route.id, path: route.path, expectedPath: expectedPath || null, finalPath: path, width,
      status: fail ? 'FAIL' : 'PASS',
      overflow: { scrollWidth: m.scrollWidth, clientWidth: m.clientWidth, delta: m.scrollWidth - m.clientWidth, offenders: m.offenders },
      consoleErrors: consoleErrs, failedRequests: failed, requestCount: bucket.requests.length,
      unexpected, title: info.title, h1: info.h1, bodyLen: info.bodyLen, screenshot: shot,
    });
    bucket = { console: [], errors: [], failed: [], requests: [], responses: [] };
  };

  for (const r of reporterRoutes) {
    bucket = { console: [], errors: [], failed: [], requests: [], responses: [] };
    await page.goto(BASE + r.path, { waitUntil: 'networkidle' });
    await record(r, r.expect);
  }

  // reporter authenticated states
  const authed = [
    { id: 'user-aduan-authed', path: '/user/aduan/POLA-DEMO-2026', expect: '/user/aduan/POLA-DEMO-2026' },
    { id: 'user-lengkapi-authed', path: '/user/aduan/POLA-DEMO-2026/lengkapi', expect: '/user/aduan/POLA-DEMO-2026/lengkapi' },
  ];
  for (const r of authed) {
    bucket = { console: [], errors: [], failed: [], requests: [], responses: [] };
    await openReporterAuthed(page, r.path);
    await record(r, r.expect);
  }

  for (const r of adminRoutes) {
    bucket = { console: [], errors: [], failed: [], requests: [], responses: [] };
    await openAdmin(page, r);
    if (r.via === 'direct') await page.goto(BASE + r.path, { waitUntil: 'networkidle' });
    await record(r, r.path);
  }

  // admin 404 direct (gate) and non-existent route
  bucket = { console: [], errors: [], failed: [], requests: [], responses: [] };
  await page.goto(BASE + '/admin/tidak-ada', { waitUntil: 'networkidle' });
  await record({ id: 'admin-404', path: '/admin/tidak-ada' }, null);

  await ctx.close();
  console.log(`width ${width} done: ${results.length}`);
}
await browser.close();
fs.writeFileSync(`${OUT}/json/matrix.json`, JSON.stringify(results, null, 1));
const rows = results.length;
const fails = results.filter((r) => r.status === 'FAIL');
console.log(`ROWS=${rows} FAILS=${fails.length}`);
for (const f of fails) console.log(`FAIL ${f.id}@${f.width} sw/cw=${f.overflow.scrollWidth}/${f.overflow.clientWidth} console=${f.consoleErrors.length} net=${f.failedRequests.length} final=${f.finalPath}`);
