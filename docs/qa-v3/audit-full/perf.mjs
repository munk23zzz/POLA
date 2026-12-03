import { chromium } from '/home/munk/Downloads/POLA-FRONTEND-V4/pola/node_modules/playwright/index.mjs';
import fs from 'fs';
import { BASE } from './lib.mjs';

const ROOT = '/home/munk/Downloads/POLA-FRONTEND-V4/pola/docs/qa-v3/audit-full';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, bypassCSP: true });
const page = await ctx.newPage();
const requests = [];
page.on('request', (r) => requests.push({ url: r.url(), type: r.resourceType() }));
await page.addInitScript(() => {
  window.__perf = { lcp: 0, lcpEl: null, cls: 0, shifts: [], fcp: 0, longTasks: 0, longTaskMs: 0 };
  try {
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) {
        window.__perf.lcp = e.startTime;
        window.__perf.lcpEl = e.element ? e.element.tagName.toLowerCase() + '.' + String(e.element.className).slice(0, 70) : null;
        window.__perf.lcpSize = e.size;
      }
    }).observe({ type: 'largest-contentful-paint', buffered: true });
  } catch (e) {}
  try {
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) {
        if (!e.hadRecentInput) { window.__perf.cls += e.value; window.__perf.shifts.push({ v: Math.round(e.value * 10000) / 10000, t: Math.round(e.startTime) }); }
      }
    }).observe({ type: 'layout-shift', buffered: true });
  } catch (e) {}
  try {
    new PerformanceObserver((l) => { for (const e of l.getEntries()) if (e.name === 'first-contentful-paint') window.__perf.fcp = e.startTime; }).observe({ type: 'paint', buffered: true });
  } catch (e) {}
  try {
    new PerformanceObserver((l) => { for (const e of l.getEntries()) { window.__perf.longTasks++; window.__perf.longTaskMs += e.duration; } }).observe({ type: 'longtask', buffered: true });
  } catch (e) {}
});
const t0 = Date.now();
await page.goto(BASE + '/user', { waitUntil: 'networkidle' });
await page.waitForTimeout(2500);
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.waitForTimeout(800);
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(600);
const perf = await page.evaluate(() => {
  const nav = performance.getEntriesByType('navigation')[0];
  const res = performance.getEntriesByType('resource');
  return {
    ...window.__perf,
    ttfb: nav?.responseStart, domContentLoaded: nav?.domContentLoadedEventEnd, load: nav?.loadEventEnd,
    transferSize: nav?.transferSize, decodedBodySize: nav?.decodedBodySize,
    resources: res.length,
    byType: res.reduce((a, r) => { a[r.initiatorType] = (a[r.initiatorType] || 0) + 1; return a; }, {}),
    transferTotal: res.reduce((a, r) => a + (r.transferSize || 0), 0),
    decodedTotal: res.reduce((a, r) => a + (r.decodedBodySize || 0), 0),
    slowest: res.sort((a, b) => b.duration - a.duration).slice(0, 6).map((r) => ({ url: r.name.replace(location.origin, ''), ms: Math.round(r.duration), size: r.transferSize })),
  };
});
const lcp = await page.evaluate(() => new Promise((resolve) => {
  new PerformanceObserver((l) => { const e = l.getEntries().at(-1); resolve({ startTime: e.startTime, size: e.size, el: e.element?.tagName }); }).observe({ type: 'largest-contentful-paint', buffered: false });
  setTimeout(() => resolve(null), 1500);
}).catch(() => null));
const cpu = await ctx.newCDPSession(page).then(async (s) => {
  const m = await s.send('Performance.getMetrics');
  return Object.fromEntries(m.metrics.filter(x => ['ScriptDuration', 'LayoutDuration', 'RecalcStyleDuration', 'TaskDuration', 'JSHeapUsedSize'].includes(x.name)).map(x => [x.name, Math.round(x.value * 1000) / 1000]));
});
const result = { url: BASE + '/user', width: 1440, wallClockMs: Date.now() - t0, perf, lateLcp: lcp, cpu, requests: { total: requests.length, byType: requests.reduce((a, r) => { a[r.type] = (a[r.type] || 0) + 1; return a; }, {}), list: requests.map(r => r.type + ' ' + r.url.replace(BASE, '')) } };
await browser.close();
fs.writeFileSync(`${ROOT}/evidence/json/perf.json`, JSON.stringify(result, null, 1));
console.log(JSON.stringify({ perf: result.perf, lateLcp: result.lateLcp, cpu: result.cpu, req: result.requests.byType, total: result.requests.total }, null, 1));
