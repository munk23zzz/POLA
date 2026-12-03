import { chromium } from '/home/munk/Downloads/POLA-FRONTEND-V4/pola/node_modules/playwright/index.mjs';
import fs from 'fs';
import { BASE } from './lib.mjs';

const ROOT = '/home/munk/Downloads/POLA-FRONTEND-V4/pola/docs/qa-v3/audit-full';
const out = [];
const browser = await chromium.launch();

const focusInfo = `(() => {
  const el = document.activeElement;
  if (!el || el === document.body) return { tag: 'BODY', name: '(body)' };
  const cs = getComputedStyle(el);
  const r = el.getBoundingClientRect();
  const outline = cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0 ? cs.outlineWidth + ' ' + cs.outlineStyle + ' ' + cs.outlineColor : null;
  const ring = cs.boxShadow !== 'none' ? cs.boxShadow.slice(0, 120) : null;
  return {
    tag: el.tagName.toLowerCase(), id: el.id, cls: (el.className || '').toString().slice(0, 60),
    name: (el.getAttribute('aria-label') || el.innerText || el.value || el.getAttribute('placeholder') || '').trim().replace(/\\s+/g, ' ').slice(0, 60),
    href: el.getAttribute('href') || null, outline, ring, x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height),
    inMain: !!el.closest('#main'), inHeader: !!el.closest('header')
  };
})()`;

const press = async (page, key, shift = false) => {
  await page.keyboard.down('Shift');
  if (!shift) await page.keyboard.up('Shift');
  await page.keyboard.press(key);
  if (shift) await page.keyboard.up('Shift');
};
const tab = async (page, n = 1, shift = false) => { for (let i = 0; i < n; i++) { if (shift) await page.keyboard.press('Shift+Tab'); else await page.keyboard.press('Tab'); await page.waitForTimeout(40); } };
const rec = (id, pass, detail, extra = {}) => { out.push({ id, pass, detail, ...extra }); console.log(`${pass ? 'PASS' : 'FAIL'} ${id} :: ${detail}`); };

// K1-K4: keyboard from start on home 1440
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + '/user', { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  const initial = await page.evaluate(focusInfo);
  const seq = [];
  await page.keyboard.press('Tab'); await page.waitForTimeout(100);
  seq.push(await page.evaluate(focusInfo));
  rec('K1-first-tab', seq[0].name === 'Lewati ke konten', `fokus awal=${initial.tag}:${initial.name}; Tab pertama=${seq[0].tag}:${seq[0].name}`,
    { initial, first: seq[0] });
  for (let i = 0; i < 14; i++) { await page.keyboard.press('Tab'); await page.waitForTimeout(60); seq.push(await page.evaluate(focusInfo)); }
  const noVisible = seq.filter(s => !s.outline && !s.ring && s.tag !== 'BODY');
  rec('K3-focus-visible', noVisible.length === 0, `${seq.length} tab stop diperiksa; tanpa outline/ring: ${noVisible.map(s => s.tag + ':' + s.name).join(' | ') || 'none'}`,
    { sequence: seq, missing: noVisible });
  const names = seq.map(s => s.tag + ':' + s.name);
  rec('K4-focus-sequence', new Set(names).size > 8, `urutan: ${names.slice(0, 12).join(' → ')}`, { sequence: names });

  // skip link activation (blur autofocused h1 so Tab starts at document start)
  await page.goto(BASE + '/user', { waitUntil: 'networkidle' });
  await page.waitForTimeout(200);
  await page.evaluate(() => document.activeElement?.blur());
  await page.keyboard.press('Tab');
  const skipFocused = await page.evaluate(focusInfo);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(300);
  const afterSkip = await page.evaluate(focusInfo);
  const hash = await page.evaluate(() => location.hash);
  const scrollY = await page.evaluate(() => window.scrollY);
  rec('K2-skip-link', skipFocused.name === 'Lewati ke konten' && (hash === '#main' || afterSkip.id === 'main'),
    `fokus pada skip=${skipFocused.name}; hash=${hash}; fokus setelah Enter=${afterSkip.tag}#${afterSkip.id}; scrollY=${scrollY}`,
    { skipFocused, afterSkip, hash, scrollY });

  // modal on /user/chat
  await page.goto(BASE + '/user/chat', { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  const trigger = page.getByRole('button', { name: 'Akhiri sesi' }).last();
  await trigger.click();
  await page.waitForTimeout(350);
  const dialog = await page.evaluate(() => {
    const d = document.querySelector('[role=dialog]');
    return { exists: !!d, label: d?.getAttribute('aria-label'), activeInside: !!document.activeElement?.closest('[role=dialog]'), active: document.activeElement?.tagName + ':' + (document.activeElement?.getAttribute('aria-label') || document.activeElement?.innerText || '') };
  });
  await tab(page, 6);
  const trapped = await page.evaluate(() => !!document.activeElement?.closest('[role=dialog]'));
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
  const afterEsc = await page.evaluate(focusInfo);
  const openNow = await page.evaluate(() => !!document.querySelector('[role=dialog]'));
  rec('K5-modal', dialog.exists && dialog.activeInside && trapped && !openNow && afterEsc.name.includes('Akhiri sesi'),
    `dialog=${dialog.exists} initFocusInside=${dialog.activeInside} (${dialog.active}) tab6Inside=${trapped} escClosed=${!openNow} focusReturn=${afterEsc.name}`,
    { dialog, trapped, afterEsc });
  await ctx.close();
}

// K6: mobile public menu 390
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.goto(BASE + '/user', { waitUntil: 'networkidle' });
  await page.waitForTimeout(200);
  const toggle = page.locator('button.mobile-menu-toggle, button[aria-expanded]').first();
  const before = await toggle.getAttribute('aria-expanded');
  await toggle.click();
  await page.waitForTimeout(250);
  const opened = await toggle.getAttribute('aria-expanded');
  const navVisible = await page.locator('header nav').first().isVisible().catch(() => false);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(250);
  const closed = await toggle.getAttribute('aria-expanded');
  const focusBack = await page.evaluate(focusInfo);
  rec('K6-mobile-menu', opened === 'true' && closed === 'false' && focusBack.cls.includes('mobile-menu-toggle'),
    `aria-expanded ${before}→${opened}→${closed}; navVisible=${navVisible}; fokus setelah Esc=${focusBack.tag}.${focusBack.cls}`,
    { before, opened, closed, navVisible, focusBack });
  await ctx.close();
}

// K7: admin mobile sidebar 390
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.goto(BASE + '/admin', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /Masuk sebagai/i }).click();
  await page.waitForTimeout(300);
  const toggle = page.locator('button.staff-navigation-toggle').first();
  await toggle.click();
  await page.waitForTimeout(250);
  const opened = await toggle.getAttribute('aria-expanded');
  const navVisible = await page.locator('#staff-navigation').isVisible();
  await page.keyboard.press('Escape');
  await page.waitForTimeout(250);
  const closed = await toggle.getAttribute('aria-expanded');
  const focusBack = await page.evaluate(focusInfo);
  rec('K7-admin-menu', opened === 'true' && closed === 'false' && focusBack.cls.includes('staff-navigation-toggle'),
    `aria-expanded ${opened}→${closed}; navVisible=${navVisible}; fokus setelah Esc=${focusBack.tag}.${focusBack.cls}`, { opened, closed, navVisible, focusBack });
  await ctx.close();
}

// K8: no keyboard trap / cycle through home
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + '/user/bantuan', { waitUntil: 'networkidle' });
  await page.waitForTimeout(200);
  const seen = new Set();
  let repeats = 0;
  for (let i = 0; i < 60; i++) {
    await page.keyboard.press('Tab');
    const k = await page.evaluate(() => (document.activeElement?.tagName || '') + ':' + ((document.activeElement?.getAttribute('aria-label') || document.activeElement?.innerText || '').trim().slice(0, 30)));
    if (seen.has(k)) repeats++; else seen.add(k);
  }
  rec('K8-no-trap', seen.size > 10, `60 Tab, ${seen.size} elemen unik, ${repeats} kunjungan ulang (siklus normal)`, { unique: seen.size });
  await ctx.close();
}

await browser.close();
fs.writeFileSync(`${ROOT}/evidence/json/keyboard.json`, JSON.stringify(out, null, 1));
console.log(`TOTAL ${out.length} pass=${out.filter(o => o.pass).length}`);
