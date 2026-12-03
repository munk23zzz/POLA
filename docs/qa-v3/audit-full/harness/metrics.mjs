import { chromium } from '/home/munk/Downloads/POLA-FRONTEND-V4/pola/node_modules/playwright/index.mjs';
import fs from 'fs';
import { BASE, reporterRoutes, adminRoutes, openAdmin, openReporterAuthed } from './lib.mjs';

const ROOT = '/home/munk/Downloads/POLA-FRONTEND-V4/pola/docs/qa-v3/audit-full';
const results = [];
const browser = await chromium.launch();

const MEASURE = `(() => {
  const srgb = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
  const lum = (r, g, b) => 0.2126 * srgb(r) + 0.7152 * srgb(g) + 0.0722 * srgb(b);
  const ratio = (a, b) => { const l1 = lum(a[0],a[1],a[2]), l2 = lum(b[0],b[1],b[2]); const hi = Math.max(l1,l2), lo = Math.min(l1,l2); return (hi + 0.05) / (lo + 0.05); };
  const parse = (s) => {
    const m = s.match(/rgba?\\(([^)]+)\\)/); if (!m) return null;
    const p = m[1].split(',').map(x => parseFloat(x)); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  };
  const over = (fg, bg) => ({ r: fg.r * fg.a + bg.r * (1 - fg.a), g: fg.g * fg.a + bg.g * (1 - fg.a), b: fg.b * fg.a + bg.b * (1 - fg.a), a: 1 });
  const sel = (el) => {
    const parts = [];
    let n = el;
    for (let i = 0; i < 4 && n && n.nodeType === 1; i++) {
      let s = n.tagName.toLowerCase();
      if (n.id) s += '#' + n.id;
      else if (n.className && typeof n.className === 'string') s += '.' + n.className.trim().split(/\\s+/).slice(0,2).join('.');
      parts.unshift(s); n = n.parentElement;
    }
    return parts.join('>');
  };
  const bgOf = (el) => {
    let n = el, alpha = 0;
    while (n && n.nodeType === 1) {
      const cs = getComputedStyle(n);
      if (cs.backgroundImage && cs.backgroundImage !== 'none') return { rgb: null, source: 'image:' + sel(n) };
      const c = parse(cs.backgroundColor);
      if (c && c.a > 0) {
        if (c.a >= 0.999) return { rgb: [c.r, c.g, c.b], source: sel(n) };
        return { rgb: [c.r, c.g, c.b], source: sel(n), alpha: c.a };
      }
      n = n.parentElement;
    }
    return { rgb: [255, 255, 255], source: 'default-white' };
  };
  const texts = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  let node;
  while ((node = walker.nextNode())) {
    const t = (node.textContent || '').trim();
    if (t.length < 2) continue;
    const el = node.parentElement;
    if (!el || seen.has(el)) continue;
    seen.add(el);
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) < 0.1) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) continue;
    if (el.closest('.sr-only, [aria-hidden="true"]')) continue;
    const col = parse(cs.color); if (!col) continue;
    const bg = bgOf(el);
    const size = parseFloat(cs.fontSize), weight = parseInt(cs.fontWeight) || 400;
    const large = size >= 24 || (size >= 18.66 && weight >= 700);
    let cr = null;
    if (bg.rgb) {
      const fg = col.a < 1 ? over(col, { r: bg.rgb[0], g: bg.rgb[1], b: bg.rgb[2], a: 1 }) : col;
      cr = ratio([fg.r, fg.g, fg.b], bg.rgb);
    }
    texts.push({ text: t.slice(0, 70), selector: sel(el), color: cs.color, size, weight, large,
      bg: bg.source, bgImage: !bg.rgb, contrast: cr === null ? null : Math.round(cr * 100) / 100, area: Math.round(r.width * r.height) });
  }
  const interactive = [...document.querySelectorAll('a[href],button,input,select,textarea,summary,[role="button"],[role="tab"],[role="menuitem"]')];
  const small = [];
  for (const el of interactive) {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) continue;
    const inline = cs.display === 'inline' && el.closest('p,li,span,small,dd,dt');
    const cls = (el.className && el.className.toString()) || '';
    if (el.tagName === 'INPUT' && el.type === 'checkbox') { /* native checkbox exception noted separately */ }
    if ((r.width < 44 || r.height < 44) && !inline) {
      small.push({ tag: el.tagName.toLowerCase(), cls: cls.slice(0, 60), text: (el.innerText || el.value || el.getAttribute('aria-label') || '').trim().slice(0, 40),
        w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10, min: Math.min(r.width, r.height) });
    }
  }
  small.sort((a, b) => a.min - b.min);
  return { texts, small: small.slice(0, 40), smallCount: small.length, interactiveCount: interactive.length };
})()`;

for (const width of [1440, 390]) {
  const ctx = await browser.newContext({ viewport: { width, height: width < 768 ? 800 : 900 } });
  const page = await ctx.newPage();
  const record = async (id, path) => {
    await page.waitForTimeout(120);
    const m = await page.evaluate(MEASURE);
    const fails = m.texts.filter(t => t.contrast !== null && t.contrast < (t.large ? 3 : 4.5));
    const unk = m.texts.filter(t => t.contrast === null);
    results.push({ id, width, path, finalPath: new URL(page.url()).pathname, contrastFails: fails, indeterminate: unk.slice(0, 30), indeterminateCount: unk.length, smallTargets: m.small, smallCount: m.smallCount, interactiveCount: m.interactiveCount, textCount: m.texts.length });
  };
  for (const r of reporterRoutes) {
    await page.goto(BASE + r.path, { waitUntil: 'networkidle' });
    await record(r.id, r.path);
  }
  for (const r of [{ id: 'user-aduan-authed', path: '/user/aduan/POLA-DEMO-2026' }, { id: 'user-lengkapi-authed', path: '/user/aduan/POLA-DEMO-2026/lengkapi' }]) {
    await openReporterAuthed(page, r.path);
    await record(r.id, r.path);
  }
  for (const r of adminRoutes) {
    await openAdmin(page, r);
    if (r.via === 'direct') await page.goto(BASE + r.path, { waitUntil: 'networkidle' });
    await record(r.id, r.path);
  }
  await page.goto(BASE + '/admin/tidak-ada', { waitUntil: 'networkidle' });
  await record('admin-404', '/admin/tidak-ada');
  await ctx.close();
}
await browser.close();
fs.writeFileSync(`${ROOT}/evidence/json/metrics.json`, JSON.stringify(results, null, 1));

const byPair = new Map();
for (const r of results) for (const f of r.contrastFails) {
  const key = `${f.color}|${f.bg}`;
  const cur = byPair.get(key) || { color: f.color, bg: f.bg, count: 0, routes: new Set(), samples: [], worst: 9 };
  cur.count++; cur.routes.add(r.id + '@' + r.width);
  if (cur.samples.length < 4) cur.samples.push({ text: f.text, selector: f.selector, contrast: f.contrast, size: f.size, weight: f.weight, route: r.id, width: r.width });
  cur.worst = Math.min(cur.worst, f.contrast);
  byPair.set(key, cur);
}
console.log('=== CONTRAST FAIL PAIRS ===');
for (const v of [...byPair.values()].sort((a, b) => a.worst - b.worst)) {
  console.log(`${v.worst}:1 ${v.color} on ${v.bg} | n=${v.count} routes=${v.routes.size} | ${v.samples[0]?.text} @ ${v.samples[0]?.route}`);
}
const smallRoutes = results.filter(r => r.smallCount > 0).map(r => `${r.id}@${r.width}:${r.smallCount}`);
console.log('=== SMALL TARGET ROUTES ===');
console.log(smallRoutes.join(', '));
console.log('=== INDETERMINATE ===', results.reduce((a, r) => a + r.indeterminateCount, 0));
