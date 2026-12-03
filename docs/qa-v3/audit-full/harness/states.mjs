import { chromium } from '/home/munk/Downloads/POLA-FRONTEND-V4/pola/node_modules/playwright/index.mjs';
import fs from 'fs';
import { BASE } from './lib.mjs';

const ROOT = '/home/munk/Downloads/POLA-FRONTEND-V4/pola/docs/qa-v3/audit-full';
const SHOT = `${ROOT}/evidence/screens`;
const out = [];
const browser = await chromium.launch();
const rec = (id, pass, detail, extra = {}) => { out.push({ id, pass, detail, ...extra }); console.log(`${pass ? 'PASS' : 'FAIL'} ${id} :: ${detail}`); };

async function fresh(width = 1440) {
  const ctx = await browser.newContext({ viewport: { width, height: width < 768 ? 800 : 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); });
  page.on('pageerror', (e) => errors.push(String(e).slice(0, 200)));
  return { ctx, page, errors };
}
async function enterAdmin(page) {
  await page.goto(BASE + '/admin', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /Masuk sebagai/i }).click();
  await page.waitForTimeout(300);
}

// S1 empty form submit
{
  const { ctx, page, errors } = await fresh();
  await page.goto(BASE + '/user/lapor/formulir', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /^Lanjut/ }).click();
  await page.waitForTimeout(250);
  const st = await page.evaluate(() => {
    const alert = document.querySelector('[role=alert]');
    const ta = document.querySelector('#main textarea');
    return {
      alert: alert?.innerText.replace(/\s+/g, ' ').trim(), alertRole: alert?.getAttribute('role'),
      invalid: ta?.getAttribute('aria-invalid'), describedby: ta?.getAttribute('aria-describedby'),
      focus: document.activeElement?.tagName + ':' + (document.activeElement?.getAttribute('aria-label') || document.activeElement?.id),
      step: document.querySelector('#main h2')?.innerText,
    };
  });
  await page.screenshot({ path: `${SHOT}/state-form-empty-1440.png` });
  rec('S1-form-empty', !!st.alert && st.invalid === 'true' && st.focus.startsWith('TEXTAREA'),
    `alert="${st.alert}" aria-invalid=${st.invalid} focus=${st.focus} step=${st.step}`, { ...st, consoleErrors: errors });
  await ctx.close();
}

// S2 upload failures (wrong type + oversize)
{
  const { ctx, page, errors } = await fresh();
  await page.goto(BASE + '/user/lapor/formulir', { waitUntil: 'networkidle' });
  await page.locator('#main textarea').fill('Cerita uji unggah.');
  await page.getByRole('button', { name: /^Lanjut/ }).click();
  await page.waitForTimeout(200);
  await page.getByRole('button', { name: /^Lanjut/ }).click();
  await page.waitForTimeout(300);
  const input = page.locator('input[type=file]');
  await input.setInputFiles({ name: 'catatan.txt', mimeType: 'text/plain', buffer: Buffer.from('bukan gambar') });
  await page.waitForTimeout(250);
  const e1 = await page.evaluate(() => document.querySelector('#main [role=alert]')?.innerText.trim());
  await input.setInputFiles({ name: 'besar.png', mimeType: 'image/png', buffer: Buffer.alloc(11 * 1024 * 1024, 1) });
  await page.waitForTimeout(250);
  const e2 = await page.evaluate(() => document.querySelector('#main [role=alert]')?.innerText.trim());
  const photos = await page.locator('#main .photos img').count();
  await page.screenshot({ path: `${SHOT}/state-upload-error-1440.png` });
  rec('S2-upload-fail', typeof e1 === 'string' && e1.includes('JPEG') && typeof e2 === 'string' && e2.includes('10 MB') && photos === 0,
    `salah tipe="${e1}"; terlalu besar="${e2}"; foto terpasang=${photos}`, { e1, e2, photos, consoleErrors: errors });
  await ctx.close();
}

// S3 chat send + empty send
{
  const { ctx, page, errors } = await fresh();
  await page.goto(BASE + '/user/chat', { waitUntil: 'networkidle' });
  await page.waitForTimeout(200);
  const before = await page.locator('#main .messages > *').count().catch(() => 0);
  const box = page.locator('#main textarea').first();
  await box.fill('Saya ingin bercerita tentang kejadian di sekolah.');
  await page.getByRole('button', { name: /Kirim pesan/ }).click();
  await page.waitForTimeout(1200);
  const st = await page.evaluate(() => ({
    count: document.querySelectorAll('#main .messages > *').length,
    text: document.querySelector('#main .messages')?.innerText.replace(/\s+/g, ' ').slice(-300),
    live: document.querySelectorAll('#main [aria-live]').length,
    console: 0,
  }));
  const emptyDisabled = await page.getByRole('button', { name: /Kirim pesan/ }).isDisabled().catch(() => null);
  await page.screenshot({ path: `${SHOT}/state-chat-sent-1440.png` });
  rec('S3-chat-send', st.count > before && /POLA|Terima kasih|Anda boleh|Aman|waktu/i.test(st.text || ''),
    `pesan ${before}→${st.count}; aria-live=${st.live}; tombol-kirim-kosong-disabled=${emptyDisabled}; tail="${(st.text || '').slice(-120)}"`,
    { ...st, before, emptyDisabled, consoleErrors: errors });
  await ctx.close();
}

// S4 admin filter empty + reset
{
  const { ctx, page, errors } = await fresh();
  await enterAdmin(page);
  const rowsBefore = await page.locator('.staff-table-wrap tbody tr').count();
  await page.locator('input[placeholder*="Cari"]').first().fill('zzzz-tidak-ada');
  await page.waitForTimeout(350);
  const st = await page.evaluate(() => ({
    count: document.querySelector('.staff-queue [role=status]')?.innerText,
    empty: document.querySelector('.staff-empty h3')?.innerText,
    rows: document.querySelectorAll('.staff-table-wrap tbody tr').length,
  }));
  await page.screenshot({ path: `${SHOT}/state-admin-filter-empty-1440.png` });
  await page.getByRole('button', { name: /Hapus filter/ }).click();
  await page.waitForTimeout(300);
  const rowsAfter = await page.locator('.staff-table-wrap tbody tr').count();
  rec('S4-admin-filter-empty', st.rows === 0 && /Tidak ada aduan/.test(st.empty || '') && rowsAfter === rowsBefore,
    `rows ${rowsBefore}→${st.rows}→${rowsAfter}; status="${st.count}"; empty="${st.empty}"`, { ...st, rowsBefore, rowsAfter, consoleErrors: errors });
  await ctx.close();
}

// S5 admin audit search empty
{
  const { ctx, page, errors } = await fresh();
  await enterAdmin(page);
  await page.locator('a[href="/admin/audit"]').first().click();
  await page.waitForTimeout(300);
  await page.locator('#main input').first().fill('zzzz-tidak-ada');
  await page.waitForTimeout(300);
  const empty = await page.locator('#main h2').first().innerText();
  await page.screenshot({ path: `${SHOT}/state-admin-audit-empty-1440.png` });
  rec('S5-admin-audit-empty', /Belum ada aktivitas/.test(empty), `empty="${empty}"`, { empty, consoleErrors: errors });
  await ctx.close();
}

// S6 404
{
  const { ctx, page, errors } = await fresh();
  await page.goto(BASE + '/tidak-ada', { waitUntil: 'networkidle' });
  const h1 = await page.locator('#main h1').innerText();
  const link = page.getByRole('link', { name: /Ke beranda/ });
  await link.click();
  await page.waitForTimeout(300);
  const final = new URL(page.url()).pathname;
  rec('S6-404', /tidak ditemukan/i.test(h1) && final === '/user', `h1="${h1}" klik-beranda→${final}`, { h1, final, consoleErrors: errors });
  await ctx.close();
}

// S7 403 Forbidden via detail tab under petugas
{
  const { ctx, page, errors } = await fresh();
  await enterAdmin(page);
  await page.locator('a[aria-label^="Tinjau"]').first().click();
  await page.waitForTimeout(300);
  const tab = page.getByRole('link', { name: /Temuan SYN-001/ });
  const tabCount = await tab.count();
  if (tabCount) { await tab.click(); await page.waitForTimeout(300); }
  const h1 = await page.locator('#main h1').innerText();
  await page.screenshot({ path: `${SHOT}/state-403-1440.png` });
  rec('S7-403', tabCount > 0 && /Akses dibatasi/.test(h1), `tabTemuan=${tabCount}; h1="${h1}"`, { h1, tabCount, consoleErrors: errors });
  await ctx.close();
}

// S8 session expiry with clock fast-forward
{
  const { ctx, page, errors } = await fresh();
  await page.clock.install();
  await page.goto(BASE + '/user/riwayat', { waitUntil: 'networkidle' });
  await page.locator('summary:has-text("Coba dengan aduan fiktif")').click();
  await page.getByRole('button', { name: /Isi kredensial demo/i }).click();
  await page.getByRole('button', { name: /Buka aduan/i }).click();
  await page.waitForTimeout(300);
  const urlBefore = new URL(page.url()).pathname;
  await page.clock.fastForward(15 * 60 * 1000 + 2000);
  await page.waitForTimeout(400);
  const st = await page.evaluate(() => ({ path: location.pathname, h1: document.querySelector('#main h1')?.innerText, body: document.body.innerText.includes('POLA-DEMO-2026'), buttons: [...document.querySelectorAll('#main a')].map(a => a.innerText.trim()).slice(0, 5) }));
  await page.screenshot({ path: `${SHOT}/state-session-expired-1440.png` });
  rec('S8-session-expired', st.path === '/user/sesi-berakhir' && !st.body, `awal=${urlBefore}; setelah 15m=${st.path}; h1="${st.h1}"; referensi terlihat=${st.body}`, { ...st, urlBefore, consoleErrors: errors });
  await ctx.close();
}

// S9 full submit to receipt
{
  const { ctx, page, errors } = await fresh();
  await page.goto(BASE + '/user/lapor/formulir', { waitUntil: 'networkidle' });
  await page.locator('#main textarea').first().fill('Kejadian uji: seseorang mengirim pesan ancaman berulang. Saya tidak ingat waktu pastinya.');
  await page.getByRole('button', { name: /^Lanjut/ }).click();
  await page.waitForTimeout(200);
  await page.getByRole('button', { name: /^Lanjut/ }).click();
  await page.waitForTimeout(250);
  await page.getByRole('button', { name: /Tinjau aduan/ }).click();
  await page.waitForTimeout(350);
  await page.locator('#main input[type=checkbox]').first().check();
  const send = page.getByRole('button', { name: /Kirim aduan/ });
  await send.click();
  await page.waitForTimeout(1200);
  const st = await page.evaluate(() => ({
    path: location.pathname, h1: document.querySelector('#main h1')?.innerText,
    body: document.body.innerText.slice(0, 6000),
  }));
  const ref = (st.body.match(/POLA-[A-Z0-9-]+/g) || [])[0];
  await page.screenshot({ path: `${SHOT}/state-receipt-1440.png` });
  rec('S9-submit', st.path === '/user/lapor/diterima' && !!ref, `path=${st.path}; referensi=${ref}; h1="${st.h1}"`, { ...st, ref, consoleErrors: errors });
  await ctx.close();
}

// S10 simulated send timeout
{
  const { ctx, page, errors } = await fresh();
  await page.goto(BASE + '/user/lapor/formulir', { waitUntil: 'networkidle' });
  await page.locator('#main textarea').first().fill('Cerita untuk uji timeout pengiriman.');
  await page.getByRole('button', { name: /^Lanjut/ }).click();
  await page.waitForTimeout(150);
  await page.getByRole('button', { name: /^Lanjut/ }).click();
  await page.waitForTimeout(200);
  await page.getByRole('button', { name: /Tinjau aduan/ }).click();
  await page.waitForTimeout(300);
  await page.locator('#main input[type=checkbox]').first().check();
  await page.locator('summary:has-text("Kontrol demo")').click();
  await page.locator('#main input[type=checkbox]').last().check();
  await page.getByRole('button', { name: /Kirim aduan/ }).click();
  await page.waitForTimeout(1200);
  const st = await page.evaluate(() => ({ path: location.pathname, alert: document.querySelector('[role=alert]')?.innerText.replace(/\s+/g, ' ').trim() }));
  await page.screenshot({ path: `${SHOT}/state-send-timeout-1440.png` });
  rec('S10-send-timeout', st.path === '/user/lapor/tinjau' && /belum dapat dikonfirmasi/.test(st.alert || ''), `path=${st.path}; alert="${st.alert}"`, { ...st, consoleErrors: errors });
  await ctx.close();
}

await browser.close();
fs.writeFileSync(`${ROOT}/evidence/json/states.json`, JSON.stringify(out, null, 1));
console.log(`TOTAL ${out.length} pass=${out.filter(o => o.pass).length}`);
