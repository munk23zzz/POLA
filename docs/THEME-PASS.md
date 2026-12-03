# Theme pass — satu produk, satu bahasa visual

Pass ini menyatukan tema halaman pengguna dan admin ke kanvas `--paper` dan satu
sistem kontrol. Semua perubahan berbasis CSS Module; tidak ada token baru, tidak ada
warna hardcode baru (turunan memakai `color-mix()` di atas token yang ada), dan tidak
ada perubahan teks, `aria`, `role`, atau struktur DOM.

Referensi arah: `docs/REFERENSI-VISUAL-V4.md` §3 dan `HomePage.module.css` (pass
sebelumnya) — kertas hangat, satu display serif untuk H1, kartu putih bergaris
`--border-soft`, primer berupa pil tinta.

## 1. Ringkasan perubahan per berkas

| Berkas | Baris | Perubahan | Sebelum → sesudah |
|---|---|---|---|
| `src/shared/styles/Primitives.module.css` | 5 | `body { min-height: 100dvh }` | Halaman pendek (mis. login petugas) menyisakan pita putih di bawah kanvas → kertas penuh setinggi viewport. |
| sama | 25–55 | Tombol dasar: `--r-field`, isi `--surface`, tinta `--ink`, hover `--surface-2` | Radius 9 acak, putih, `--navy` → satu sistem tombol sekunder. |
| sama | 57–76 | `.primary` = pil tinta `999px`; `.primary:disabled` = permukaan netral (bukan biru pucat) | Tombol utama biru navy radius 9 → pil tinta; keadaan nonaktif terbaca "mati", bukan biru redup. |
| sama | 82–95 | Basis `input/select/textarea` lewat `:where(...)` (spesifisitas 0) + placeholder `--ink-soft` | Tidak ada basis; tiap halaman menebak sendiri → semua field putih, garis `--border-strong`, radius `--r-field`, tinggi 44px, dan modul halaman tetap bisa menang (input pencarian tanpa garis). |
| sama | 156–166 | Cincin fokus tunggal `3px solid var(--info)`, offset 2px | `#245fb3` hardcode offset 3px → satu cincin fokus yang sama di portal dan admin. |
| sama | 173–182 | `h1/h2/h3:focus-visible { outline: none }` | H1 menerima fokus programatik saat pindah halaman dan sempat menggambar kotak fokus → tidak lagi. |
| `src/features/reporting/styles/Reporting.module.css` | 1–6 | `.content-shell` padding inline `20px` | Konten menempel ke tepi di 375–1023px (margin ResponsiveLayout kalah urutan muat) → gutter konsisten. |
| sama | 91–141 | Avatar asisten: lingkaran `--plum-wash` bergaris plum; `.chat-notice` `--ink-soft` | Kotak radius 13 biru muda → avatar bulat plum, teks pemberitahuan lolos kontras. |
| sama | 139–179 | `.message` = kartu putih `border-radius 16/16/16/4` + hairline + bayangan lembut; `.message.user` = pil `--ink` teks putih | Asisten hanya paragraf telanjang / gelembung abu; pengguna ungu muda → dua gelembung yang berbeda peran. |
| sama | 198–215 | Saran cepat: pil 40px, putih, garis kuat; composer `.chat-input-area form` = kartu putih radius `--r-card` + `--shadow-card` | Tombol saran 38px radius 20 tanpa garis; kotak input abu `--surface-2` garis gelap → kartu putih berambut. |
| sama | 291–299 | `.form-layout` 220px + 760px, `align-items: start` | 240px + 65px gap, rail ikut meregang → kolom form jadi kartu yang tidak melar. |
| sama | 345–355 | `.form-card, .review-document` = kartu putih `--border-soft`, `--r-card`, `--shadow-card`, `min-width: 0` | Border `--border` radius 14 tanpa bayangan → bahasa kartu yang sama dengan beranda. |
| sama | 367 | Label opsional `--ink-soft` | `#65748b` / `--ink-mute` (kontras 3.74) → 5.55:1, lolos axe. |
| sama | 373–395 | Field: putih, `--border-strong`, `--r-field`, 44px, `max-width: 72ch` | Isian biru-abu radius 8 selebar 820px → putih, 44px, panjang baris ≤72ch. |
| sama | 413–421 | `.form-navigation` `flex-wrap: wrap` + hairline | `nowrap` menjadi akar luapan 522px di 375px → boleh membungkus. |
| sama | 424–436 | `.soft-note` `--surface-2` + garis + `--r-md` | Blok biru `--surface-3` tanpa garis → catatan tenang. |
| sama | 509–518 | `.consent-card` putih + garis + bayangan | Panel `--surface-2` → kartu putih, sama dengan panel dokumen. |
| sama | 666–688 | `.credential-card` putih `--border-soft` `--r-card`, angka tabular | Border `#d5dfeb` radius 15 tanpa latar → kartu kuitansi. |
| sama | 718–735, 776–790 | `.recovery-card` & `.privacy-illustration` dari token (`--plum-wash`, `color-mix`) | Lavender hardcode (#f3f0f8/#e5ddec/#8b76a2) → turunan token. |
| sama | 867–884 | `.status-badge` pil `--surface-3`; `.warning` turunan `--gold` | #edf3fb / #fff4d6 hardcode → token; teks selalu ada. |
| sama | 886–903 | `.request-panel` turunan `--gold` (7% isi, 34% garis) | #fffaf0/#ebd9a7 hardcode → warna hangat dari token. |
| sama | 1188–1268 | Blok reflow `max-width: 1023px` & `767px` (review, case, recovery, two-fields, facts) | Media query di `ResponsiveLayout` kalah urutan muat → halaman riwayat meluber 463px di 390px; sekarang runtuh. |
| sama | 1270–1275 | `.alternate button { min-height: 40px }` | Tautan alternatif beranda 36px → tidak ada kontrol portal di bawah 40px. |
| sama | 1277–1330 | Reflow formulir `max-width: 900px`: `.form-layout` jadi kolom, `.step-rail` daftar mendatar yang membungkus | Grid 240px + 760px + rail `nowrap` → luapan 521px pada 375px; sekarang `scrollWidth == 375`. |
| `src/features/reporting/pages/ChatPage.module.css` | 19–22 | `body:has(.chat-layout) :global(#main)` | `#main` di dalam CSS Module ikut di-hash (`. #_main_...`) sehingga aturan tinggi mati — kolom percakapan hanya setinggi isi dan menyisakan kertas kosong; sekarang penuh `100dvh - 72px`. |
| sama | 36–44 | Rail percakapan: latar transparan (kertas), garis kanan hairline | Panel `--surface-2` berwarna biru → kertas dengan hairline. |
| sama | 54–75 | Item percakapan aktif = kartu putih bergaris hairline; titik plum | Blok `--border-soft` tanpa garis → kartu terpilih. |
| sama | 125–133 | Avatar lingkaran `--plum-wash`, 38px | Kotak radius 10 abu-biru 34px → lingkaran plum. |
| sama | 172–217 | Gelembung: asisten putih 16/16/16/4 + hairline + bayangan; pengguna `--ink` teks `--surface`; asisten `max 66ch` | Pesan asisten tanpa bubble, pengguna ungu muda → bubble sesuai brief. |
| sama | 219–253 | Composer: area `--paper` sticky bawah, kartu putih `--r-panel` + `--shadow-card` | Panel putih penuh + form abu radius 20 → kartu composer putih di atas kertas, menempel bawah kolom. |
| sama | 260–295 | Tombol kirim pil 44px; nonaktif = `--surface-3`, teks `--ink-soft`, dan teks bantuan diganti "Tulis pesan dulu untuk mengirim" lewat `:has()` + `::before` | Tombol 38px radius 12 dengan `opacity` saja → keadaan nonaktif dijelaskan, bukan sekadar diredupkan. |
| `src/features/case-management/styles/AdminWorkspace.module.css` | 1–4 | `body:has(.staff-shell), body:has(.staff-entry)` → `--paper` | `--surface-2` (abu-biru) → kertas, termasuk halaman masuk. |
| sama | 16–130 | Sidebar tinta: garis `color-mix(--surface)`, item radius `--r-field`, badge pil, avatar `--plum-wash`, tombol keluar radius 999 bergaris terang | `#ffffff25`, radius 9, badge radius 5, avatar #e7dff3 → satu sistem di atas panel tinta. |
| sama | 133–150 | Topbar bergaris `--hairline`, titik `--plum` | #dde4ef / #8874aa → token. |
| sama | 190–243 | KPI: kartu putih `--border-soft` `--r-card`, angka 34px tabular, state terpilih `--plum-wash` + garis bawah plum | Radius 14, border `--border`, angka tanpa tabular → kartu KPI yang sama dengan panel lain. |
| sama | 246–341 | Antrean: kartu putih, filter 44px `--border-strong` `--r-field`, select 44px | Input 38px radius 9 border #d9e1ec → kontrol 44px. |
| sama | 343–392 | Tabel: header 12px medium `--ink-soft` + hairline, badan 14px tabular, baris hairline | Header 11px, badan 12px, garis `--surface-sunken` → keterbacaan workspace. |
| sama | 394–445 | Pil status: radius 999, teks + titik `::before`; `.amber` → `--danger-wash/--danger-border/--accent`, `.green` → `--success` | #fff3d5/#805600 hardcode, warna saja → token + penanda, teks tetap. |
| sama | 500–510 | `.staff-entry select` menyamakan radius/tinggi field (memakai `!important` karena ada gaya inline di markup) | Select radius 8 abu → radius 10 putih 44px. |
| sama | 591–656 | Dokumen kasus & catatan: `--border-soft`, `--r-card`, catatan `--plum-wash` | #f0edf7, radius 13, border `--border` → bahasa kartu yang sama. |
| sama | 747–760 | Panel tindakan: putih `--border-soft` `--r-card` | Radius 13 border `--border` → sama dengan dokumen. |
| sama | 1197–1240 | Header admin: pill "Admin" `--plum-wash`, caption hairline | #eee9f7, radius 5, border `--border` → token. |
| `src/features/administration/Workspace.module.css` | 55–61 | `.panel` putih `--border-soft` `--r-card` | Border `--border` radius 14 → konsisten. |
| sama | 101–156 | Field & tombol halaman administrasi: 44px, `--r-field`, primer pil tinta, fokus `--info` | Radius 9, putih, fokus offset 3 → sistem kontrol yang sama. |
| sama | 192–206 | Tabel: header 12px medium, badan tabular, baris hairline | Header `--surface-3` 550, baris `--border-soft` → tabel admin yang sama dengan antrean. |
| sama | 209–260 | `.strip` pil tinta `--r-card`; bar progres & avatar dari token | #6b7fab / #e7edf7 hardcode → turunan token. |
| sama | 311–316 | `.empty` `--surface-2` + garis putus-putus | `--surface-3` tanpa garis → keadaan kosong yang jelas. |
| `src/app/layouts/DesktopWorkspace.module.css` | 25–31 | `:global(#main)` untuk form/tracking/review/recovery (id ikut di-hash di CSS Module → aturan tinggi sebelumnya mati) | Halaman form setinggi isi, aksi bawah bisa keluar viewport di 1024×768 → tinggi viewport, aksi terjangkau. Beranda sengaja tidak diubah (lihat catatan). |
| sama | 127–175 | Rail langkah: latar `--paper`, garis hairline, item radius `--r-field`, aktif = wash tinta 5% (tanpa kartu putih) | Panel `--surface-2` + item aktif blok abu → daftar di atas kertas. |
| sama | 180–225 | Kolom form = kartu putih `min(760px, 100% - 64px)`, `--r-card`, `--shadow-card`, tinggi `calc(100% - 48px)`, field `max-width: 72ch` | Kolom borderless penuh dengan isian abu → kartu 760px dengan isian putih. |
| sama | 213–221 | Navigasi form sticky di dalam kartu + hairline | Sticky tanpa garis → footer kartu yang jelas. |
| `src/app/layouts/ResponsiveLayout.module.css` | 289–322 | Daftar langkah membungkus, `min-width: 0`, padding kartu 20px (diselaraskan dengan blok Reporting yang menang urutan) | `flex nowrap` + rail 3 kolom → tidak ada luapan. |
| `src/app/layouts/AccessibilityLayout.module.css` | 102–116 | Menu publik mobile: putih, hairline, radius bawah `--r-card`, `--shadow-card` | Putih + #d5deea + bayangan hardcode → token. |
| sama | 146–156 | `.mobile-chat-actions button` 40px, pil bergaris | 30px tanpa garis → target sentuh 40px. |

## 2. Verifikasi yang dijalankan

| Perintah | Hasil |
|---|---|
| `npm run typecheck` | exit 0 |
| `npm run build` | exit 0 (`dist/assets/index-un3deVNz.css` 92.9 kB, 17.7 kB gzip) |
| `npm test` | exit 0 — 12/12 unit lulus (2 berkas) |
| `npm run test:e2e` | exit 1 — **29 lulus, 3 gagal** |

### 2.1 Perbandingan e2e dengan baseline (sebelum pass ini: 23 lulus, 9 gagal)

Gagal di baseline (9):

| Tes | Baseline | Sekarang |
|---|---|---|
| `desktop-layout.spec` 1280×720 | gagal | **lulus** |
| `desktop-layout.spec` 1440×900 | gagal | **lulus** |
| `desktop-layout.spec` 1920×1080 | gagal | **lulus** |
| `proposal.spec:19` layar sempit & desktop pendek | gagal | **lulus** |
| `pola.spec:209` chat fullscreen composer | gagal | **lulus** |
| `ux-audit.spec:79` smoke/aksesibilitas/reflow | gagal | **lulus** |
| `pola.spec:145` foto opsional…keluar saat dialog | gagal | gagal (sebab sama) |
| `staff.spec:105` layout dashboard & detail responsif | gagal | gagal (sebab sama) |
| `v4-workspace.spec:7` supervisor assignment | gagal | gagal (sebab sama) |

Tidak ada tes yang berubah dari lulus menjadi gagal. Tiga sisa kegagalan bukan
regresi tema dan tidak bisa diperbaiki dari CSS:

1. `pola.spec:145` — dialog "Akhiri percakapan sementara?" hanya punya tombol
   *Lanjut bercerita* dan *Akhiri sesi*; tes menunggu tombol *Keluar Cepat* di dalam
   dialog lalu menunggu 30 detik. Perlu keputusan produk/tes, bukan CSS.
2. `staff.spec:105` — pada 390px navigasi sidebar admin memang terlipat di balik
   tombol "Menu ruang kerja", sedangkan tes mengklik tautan "Antrean aduan" langsung.
3. `v4-workspace.spec:7` — halaman Penugasan tidak memiliki kontrol berlabel "Aduan"
   yang ditunggu tes (`selectOption` timeout).

## 3. Tangkapan layar

Semua di `docs/refs/theme-pass/`. Dapat diulang dengan
`POLA_URL=http://127.0.0.1:5193 node scripts/theme-shots.mjs` (dev server aktif).

Sesudah (viewport sebenarnya, Playwright):

- `chat-1440.png`, `chat-1024.png`, `chat-390.png`, `chat-percakapan-1440.png`
- `formulir-1440.png`, `formulir-1024.png`, `formulir-390.png`, `formulir-375.png`
- `tinjau-1440.png`, `tinjau-375.png`, `penerimaan-1440.png`, `penerimaan-390.png`
- `riwayat-1440.png`, `riwayat-390.png`
- `admin-masuk-1440.png`, `admin-masuk-390.png`, `admin-dashboard-1440.png`,
  `admin-dashboard-390.png`, `admin-antrean-1440.png`, `admin-antrean-390.png`
- `admin-detail-1440.png`, `admin-detail-1024.png`, `admin-detail-390.png`
- `bantuan-1440.png`, `bantuan-390.png`, `personalisasi-1440.png`,
  `tracking-1440.png`, `tracking-390.png`
- `home-1440.png`, `home-1280.png` — hanya pemeriksaan regresi beranda (tidak diubah)

Sebelum (dari salinan `pola-src-backup-theme-pass-20261203-1829.tgz`):
`before-chat-1440.png`, `before-formulir-1440.png`, `before-formulir-375.png`,
`before-admin-masuk-1440.png`, `before-admin-dashboard-1440.png`,
`before-admin-detail-1440.png`.

### 3.1 Observasi sebelum → sesudah

- **Formulir (1440).** Sebelum: rail panel abu-biru setinggi halaman, isian biru-abu
  radius 8 selebar ±820px, tanpa kartu, tombol radius 9. Sesudah: rail daftar di atas
  kertas, kartu putih 760px dengan isian 648px (68–72ch), tombol "Lanjut" pil tinta,
  navigasi menempel di dasar kartu.
- **Formulir (375).** Sebelum: `scrollWidth = 521` pada viewport 375 (rail 240px +
  kolom minmax + gap 65px, navigasi `nowrap`). Sesudah: `scrollWidth = 375`,
  `scrollWidth == clientWidth` di 320/360/375/390/768/1024/1440 untuk formulir,
  chat, dan riwayat.
- **Chat (1440).** Sebelum: kolom percakapan hanya setinggi isi (±510px) dan sisanya
  kertas kosong karena aturan `#main` mati setelah di-hash; pesan asisten paragraf
  telanjang; composer kotak abu. Sesudah: kolom penuh 828px, bubble asisten putih,
  bubble pengguna tinta, composer kartu putih menempel di dasar kolom.
- **Riwayat/Recovery (390).** Sebelum: kartu 2 kolom meluber (`scrollWidth 463`),
  konten menempel tepi. Sesudah: satu kolom dengan gutter 20px, `scrollWidth 390`.
- **Admin (1440).** Sebelum: kanvas `--surface-2`, KPI radius 14 border `--border`,
  header tabel 11px, badan 12px, pil amber hardcode tanpa penanda. Sesudah: kanvas
  kertas, KPI radius 16 border `--border-soft`, header 12px medium, badan 14px
  tabular, pil radius 999 dengan titik + teks dari token danger/success/surface.
- **Admin masuk (1440).** Sebelum: pita putih di bawah kanvas, select radius 8.
  Sesudah: kertas penuh, select putih 44px radius 10.

## 4. Catatan & batas

- **Beranda tidak diubah.** `.home` tetap memakai aturan `#main` lama (mati karena
  di-hash). Ketika `:global(#main)` dicoba untuk beranda, hero dan baris proses
  saling menimpa pada 1280×720 karena tinggi grid dipaksa `100dvh`; karena
  `HomePage.module.css` di luar lingkup, eksperimen itu dibatalkan dan beranda
  dikembalikan ke perilaku sebelumnya. Tes `desktop-layout` 720p justru lulus karena
  halaman form/tracking kini setinggi viewport.
- **Select halaman masuk petugas** memakai `style={{ borderRadius: 8 }}` di markup;
  CSS hanya bisa menyamakannya dengan `!important` (`.staff-entry select`).
- **Pil status admin** memakai titik `::before` + teks; ikon Lucide per status butuh
  perubahan markup (`ComplaintStatusBadge.tsx`) yang dilarang di pass ini.
- **Cincin fokus** kini `--info` 3px di semua kontrol (sebelumnya `#245fb3`).
  `h1` yang menerima fokus programatik tidak menggambar cincin.
- Warna hardcode yang tersisa hanya di berkas di luar lingkup (`HomePage.module.css`,
  `UserHeader/UserFooter`) dan pada `rgb(...)` bayangan yang diturunkan dari `--ink`
  lewat `color-mix`.
