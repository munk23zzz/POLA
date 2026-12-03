export const BASE = 'http://127.0.0.1:5199';
export const WIDTHS = [1440, 1024, 768, 390, 320];

export const reporterRoutes = [
  { id: 'user-home', path: '/user', expect: '/user' },
  { id: 'user-personalisasi', path: '/user/personalisasi', expect: '/user/personalisasi' },
  { id: 'user-chat', path: '/user/chat', expect: '/user/chat' },
  { id: 'user-formulir', path: '/user/lapor/formulir', expect: '/user/lapor/formulir' },
  { id: 'user-tinjau', path: '/user/lapor/tinjau', expect: '/user/lapor/tinjau' },
  { id: 'user-riwayat', path: '/user/riwayat', expect: '/user/riwayat' },
  { id: 'user-bantuan', path: '/user/bantuan', expect: '/user/bantuan' },
  { id: 'user-cara-melapor', path: '/user/cara-melapor', expect: '/user/cara-melapor' },
  { id: 'user-sesi-berakhir', path: '/user/sesi-berakhir', expect: '/user/sesi-berakhir' },
  { id: 'user-informasi-umum', path: '/user/informasi-umum', expect: '/user/informasi-umum' },
  { id: 'redirect-root', path: '/', expect: '/user' },
  { id: 'redirect-diterima', path: '/user/lapor/diterima', expect: '/user/riwayat' },
  { id: 'redirect-aduan-nosession', path: '/user/aduan/POLA-DEMO-2026', expect: '/user/riwayat' },
  { id: 'redirect-lengkapi-nosession', path: '/user/aduan/POLA-DEMO-2026/lengkapi', expect: '/user/riwayat' },
  { id: 'redirect-petugas', path: '/petugas/audit', expect: '/admin/audit' },
  { id: 'user-404', path: '/tidak-ada', expect: '/tidak-ada' },
];

export const adminRoutes = [
  { id: 'admin-gate', path: '/admin/masuk', via: 'direct' },
  { id: 'admin-queue', path: '/admin', via: 'enter' },
  { id: 'admin-audit', path: '/admin/audit', via: 'link' },
  { id: 'admin-sop', path: '/admin/sop', via: 'link' },
  { id: 'admin-detail', path: '/admin/aduan/POLA-DEMO-2026', via: 'detail' },
  { id: 'admin-analisis', path: '/admin/aduan/POLA-DEMO-2026/analisis', via: 'tab' },
  { id: 'admin-tindak-lanjut', path: '/admin/aduan/POLA-DEMO-2026/tindak-lanjut', via: 'tab' },
  { id: 'admin-temuan-detail', path: '/admin/aduan/POLA-DEMO-2026/temuan', via: 'tab' },
  { id: 'admin-penugasan-supervisor', path: '/admin/penugasan', via: 'link', role: 'supervisor' },
  { id: 'admin-eskalasi', path: '/admin/eskalasi', via: 'link', role: 'supervisor' },
  { id: 'admin-intelijen', path: '/admin/intelijen', via: 'link', role: 'supervisor' },
  { id: 'admin-temuan', path: '/admin/temuan', via: 'link', role: 'supervisor' },
  { id: 'admin-pengguna', path: '/admin/pengguna', via: 'link', role: 'teknis' },
  { id: 'admin-pengaturan', path: '/admin/pengaturan', via: 'link', role: 'teknis' },
];

export async function openAdmin(page, route) {
  await page.goto(BASE + '/admin', { waitUntil: 'networkidle' });
  const enter = page.getByRole('button', { name: /Masuk sebagai/i }).first();
  if (await enter.count()) {
    await enter.click();
    await page.waitForTimeout(250);
  }
  if (route.role) {
    const sel = page.locator('label:has-text("Simulasi peran") select').first();
    await sel.selectOption(route.role);
    await page.waitForTimeout(250);
  }
  const expand = async () => {
    const toggle = page.locator('button.staff-navigation-toggle, button:has-text("Menu ruang kerja")').first();
    if (await toggle.count() && await toggle.isVisible()) {
      const expanded = await toggle.getAttribute('aria-expanded');
      if (expanded !== 'true') { await toggle.click(); await page.waitForTimeout(200); }
    }
  };
  if (route.via === 'enter' || route.via === 'detail' || route.via === 'tab') {
    if (route.via !== 'enter') {
      await expand();
      await page.locator('a[aria-label^="Tinjau"]').first().click();
      await page.waitForTimeout(350);
    }
    if (route.via === 'tab') {
      await page.locator(`a[href="${route.path}"]`).first().click();
      await page.waitForTimeout(350);
    }
  } else if (route.via === 'link') {
    await expand();
    await page.locator(`a[href="${route.path}"]`).first().click();
    await page.waitForTimeout(400);
  }
  return page.url();
}

export async function openReporterAuthed(page, path) {
  await page.goto(BASE + '/user/riwayat', { waitUntil: 'networkidle' });
  await page.locator('summary:has-text("Coba dengan aduan fiktif")').click();
  await page.getByRole('button', { name: /Isi kredensial demo/i }).click();
  await page.getByRole('button', { name: /Buka aduan/i }).click();
  await page.waitForTimeout(400);
  if (path.endsWith('/lengkapi')) {
    await page.getByRole('button', { name: /Lengkapi aduan/i }).click();
    await page.waitForTimeout(400);
  }
  return page.url();
}

export const PROBE = `(() => {
  const de = document.documentElement;
  const vw = window.innerWidth;
  const all = [...document.querySelectorAll('body *')];
  const offenders = [];
  for (const el of all) {
    const cs = getComputedStyle(el);
    if (cs.position === 'fixed' || cs.display === 'none' || cs.visibility === 'hidden') continue;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) continue;
    const overflowX = getComputedStyle(el).overflowX;
    if (overflowX === 'auto' || overflowX === 'scroll') continue;
    if (r.right > vw + 1 || r.left < -1) {
      offenders.push({
        tag: el.tagName.toLowerCase(),
        cls: (el.className && el.className.toString().slice(0, 70)) || '',
        text: (el.innerText || '').trim().slice(0, 50),
        left: Math.round(r.left), right: Math.round(r.right), width: Math.round(r.width)
      });
      if (offenders.length >= 10) break;
    }
  }
  return {
    scrollWidth: de.scrollWidth, clientWidth: de.clientWidth, bodyScrollWidth: document.body.scrollWidth,
    innerWidth: vw, docHeight: de.scrollHeight, offenders
  };
})()`;
