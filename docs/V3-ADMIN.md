# V3 — Workspace petugas & admin

Pass ini menerapkan bagian **Admin** dari `docs/DESIGN-UPGRADE-V3.md`: KPI sebagai kartu, tabel
rapat, detail kasus tiga zona, sidebar presisi, login sebagai kartu, dan hierarki judul–meta–aksi.
Token (`tokens.css`, `theme.css`), Primitives, Motion, Reporting, ChatPage, dan HomePage tidak diubah.

## Berkas yang disentuh

| Berkas | Perubahan |
|---|---|
| `src/features/case-management/styles/AdminWorkspace.module.css` | tulis ulang terarah: sidebar, topbar, judul, KPI, tabel, badge, login, detail, panel aksi, kronologi, header admin, responsif |
| `src/features/administration/Workspace.module.css` | halaman operasional (penugasan, audit, SOP, pengguna, pengaturan, analisis, intelijen): heading, panel, tabel, strip, tab, baris, form |
| `src/features/case-management/pages/CaseDetailPage.tsx` | bungkus badge status dengan ikon + kelas `staff-status-line`; tab alur memakai `caseTabs` (kelas & wrapper saja; teks, `aria`, `role` tetap) |
| `docs/refs/v3/admin/*.png` | tangkapan 1440/1024/390 (login, dashboard, antrean, detail, laporan) + ekstra |
| `docs/refs/v3/admin/measurements.json` | hasil ukur `getComputedStyle` untuk klaim di bawah |
| `docs/refs/v3/admin/before/*.png` | tangkapan kondisi awal (1440) untuk pembanding |

Layout (`DesktopWorkspace`, `ResponsiveLayout`, `AccessibilityLayout`) **tidak** perlu diubah: seluruh
perbaikan reflow dan kepadatan admin selesai di dua modul di atas.

## Sebelum → sesudah per butir kontrak

### 1. KPI sebagai kartu

| | Sebelum | Sesudah |
|---|---|---|
| Struktur | satu strip bergaris dengan pembatas internal (`AdminWorkspace.module.css:190` → kini `:264`) | empat kartu terpisah, `gap` 14 px, `border-radius: 16px`, `1px solid var(--border-soft)`, latar `--surface`, tanpa bayangan |
| Angka | 34 px, `:233` → `:318` | 32 px, `font-variant-numeric: tabular-nums`, `letter-spacing: -0.02em` |
| Label | 12 px, `:228` → `:308` | 13 px, `--ink-soft`, bobot 500 |
| Keadaan terpilih | `inset 0 -2px 0 --plum` (garis bawah), `:223` → `:298` | latar `--plum-wash`, garis kiri `inset 2px 0 0 var(--ink)` |
| Gradasi | tidak ada | tetap tidak ada |

Terverifikasi (`measurements.json`): `radius 16px`, `border 1px rgb(232,237,243)`, `background rgb(255,255,255)`,
`box-shadow none`, `numberSize 32px`, `labelSize 13px`.

### 2. Tabel

| | Sebelum | Sesudah |
|---|---|---|
| Header | 12 px tetapi berlatar `--surface-2`, garis `--hairline` (`:343` → `:437`) | 12 px `--ink-soft`, latar transparan, garis bawah `--border-soft`, `letter-spacing: 0`, tanpa `text-transform` |
| Baris | 14 px, garis `--hairline` (`:354` → `:449`) | 14 px, `tabular-nums`, garis `--border-soft`, padding 15/20 |
| Hover | tidak ada | `background: var(--surface-2)` (`:453`) |
| Baris terpilih | tidak ada | `--plum-wash` + garis kiri 2 px tinta (`:467`) — terikat ke `tr:focus-within` dan `[aria-selected="true"]` karena demo tidak menyimpan state pilihan baris |

Diukur: header 12 px `rgb(82,102,127)`, sel 14 px, garis baris kedua `1px rgb(232,237,243)`,
hover `rgb(248,250,252)`, fokus baris `rgb(240,235,248)` + `inset 2px 0 0 rgb(23,59,101)`.

### 3. Detail kasus

| | Sebelum | Sesudah |
|---|---|---|
| Panel kanan | 310 px (`:584` → `:785`); 280 px di ≤1200 | 332 px di 1440, 320 px di 1024, 352 px di ≥1700 |
| Badge status | titik + teks saja (`ComplaintStatusBadge`) | pil dengan ikon status + teks; ikon dipilih per status di `CaseDetailPage.tsx:35`, gaya `.staff-status-line` (`AdminWorkspace.module.css:757`) |
| Tab alur | garis bawah 2 px tetapi tanpa keadaan hover; `Workspace.module.css:290` → `.caseTabs:460` | indikator bawah 2 px `--ink`, hover garis `--border-strong`, bisa digeser horizontal di layar sempit |
| Kronologi | garis 1 px + titik 7 px polos (`:914` → `:1149`) | garis `--border-soft`, titik 9 px bercincin `--plum` di atas `--surface`, waktu `tabular-nums` 11,5 px, jarak 22 px |

Diukur: `grid-template-columns: 776px 332px`, indikator tab `2px rgb(23,59,101)`, badge berikon `true`
(teks "Diterima"), garis kronologi `1px solid rgb(232,237,243)`, titik `2px solid rgb(143,121,168)`.

### 4. Sidebar

| | Sebelum | Sesudah |
|---|---|---|
| Item aktif | latar `surface 13%` + garis kiri 3 px `--plum-soft` (`:1277`, aturan tambahan di akhir berkas) | latar `--plum-wash`, teks `--ink`, garis kiri `inset 2px 0 0 var(--ink)` (`:92`) |
| Ikon | 17–20 px campur (`StaffSidebar.tsx` memakai 17/18/20) | dipaksa 18 px untuk semua tautan rel (`:63`) |
| Jarak | `gap: 10px` pada rel, padding 12 px | `gap: 4px`, padding 9/10 px, radius `--r-sm` (`:23`, `:68`) |
| Lebar | 240 px (`:10` → `:16`), 190 px di ≤1200 | 248 px, 232 px di ≤1200 (teks tidak lagi pecah) |

Diukur: `activeBg rgb(240,235,248)`, `activeColor rgb(23,59,101)`, `activeShadow inset 2px 0 0 rgb(23,59,101)`,
ikon `18px`, `gap 4px`.

### 5. Login admin/petugas sebagai kartu

Sebelum: kolom teks telanjang di kanvas, lebar 690 px, tanpa permukaan (`:480` → `:614`).
Sesudah: kartu putih `max-width: 560px`, radius `--r-panel` (22 px), garis `--border-soft`, `--shadow-1`,
padding 36 px, ikon 46 px, satu aksi utama selebar kartu (pil tinta), catatan sesi 12 px.
Kicker "Workspace petugas · Demo" 12,5 px bobot 600 (bukan huruf kapital).

### 6. Hierarki halaman

`judul (serif 30–38 px) → kalimat pendukung 14 px --ink-soft → meta 12–13 px → aksi kanan`:
topbar 12 px (`:197`), kicker 13 px (`Workspace.module.css:57`), intro 14,5 px (`:35`), badge kanan 12 px,
meta "Sesi simulasi aktif" 12,5 px (`:222`).

## Halaman operasional (`Workspace.module.css`)

- `.page` 1280 px maksimum, padding 28/32; `h1` serif `clamp(28px, 2.4vw, 38px)`; `h2` 17 px.
- `.panel` radius 16, garis `--border-soft`, padding 22/24 — sama dengan kartu KPI dan kartu antrean.
- `.table` header 12 px `--ink-soft`, sel 14 px, garis `--border-soft`, hover `--surface-2`.
- `.grid` `minmax(0,1fr) 320px` (sebelumnya `1.6fr 1fr` yang membuat panel kanan ikut melebar).
- `.strip` (laporan) tetap satu blok tinta — satu momen tebal per halaman — dengan radius kartu dan ikon `--plum-soft`.
- `.bar` 6 px (sebelumnya 10 px), `.row` berbaris dengan garis `--border-soft`, daftar langsung di dalam
  kartu tidak menyisakan garis penutup (`.panel > .row:last-child`).
- `.steps` memakai nomor serif italic karena urutannya nyata (tujuh tanggung jawab), bukan dekorasi.
- `.caseTabs`: kelas tab khusus detail aduan. Nama `tabs` sengaja tidak dipakai lagi karena
  `classes("tabs")` di `ComplaintStatusPage` menarik kelas itu dari setiap modul; memisahkannya
  mencegah tab portal pelacak ikut berubah.

## Kontras (dihitung terhadap latar masing-masing)

| Pasangan | Rasio |
|---|---|
| `--ink` / `--surface` | 11,35:1 |
| `--ink` / `--plum-wash` (item sidebar aktif, baris terpilih) | 9,70:1 |
| `--ink-soft` / `--surface` (header tabel, label KPI) | 5,89:1 |
| `--ink-soft` / `--paper` (intro, topbar) | 5,55:1 |
| `--accent` / `--danger-wash` (badge "Perlu dilengkapi") | 7,74:1 |
| `--success` / `--success-wash` (badge "Ditutup") | 6,38:1 |
| Teks catatan sidebar | ≥ 4,96:1 (campuran 58% permukaan terang) |

## Verifikasi

- `npm run typecheck` — 0 galat.
- `npm run build` — sukses (CSS 118,98 kB / 21,72 kB gzip, JS 402,47 kB).
- `npm test` — 12/12 lulus.
- `npm run test:e2e` — **29 lulus / 3 gagal**, sama dengan baseline. Ketiga kegagalan adalah yang sudah
  ada sebelumnya: `pola.spec.ts:145`, `staff.spec.ts:105`, `v4-workspace.spec.ts:7`. Seluruh tes admin
  yang relevan lulus: `staff.spec.ts:20`, `staff.spec.ts:84` (termasuk audit axe), `staff.spec.ts:135`,
  `ux-audit.spec.ts:62`, `ux-audit.spec.ts:79`.
  Catatan: satu run antara sempat mencatat `pola.spec.ts:3` (alur chat) gagal karena `ChatPage.tsx` sedang
  diubah paralel oleh pass lain; run akhir hijau untuk berkas itu.
- Reflow: `scrollWidth == clientWidth` di 390, 1024, 1440 untuk dashboard, detail, dan laporan
  (lihat `measurements.json`).

## Tangkapan layar

`docs/refs/v3/admin/`:

- `login-{1440,1024,390}.png`
- `dashboard-{1440,1024,390}.png`
- `antrean-{1440,1024,390}.png` (KPI "Sedang diperiksa" aktif, tabel terfilter)
- `detail-{1440,1024,390}.png`, `detail-riwayat-1440.png` (kronologi)
- `laporan-{1440,1024,390}.png`
- tambahan: `penugasan-1440.png`, `audit-1440.png`, `pengaturan-1440.png`,
  `antrean-hover-1440.png` (hover baris), `antrean-fokus-1440.png` (baris terpilih)
- pembanding awal: `before/{login,dashboard,detail,laporan}-1440.png`

## Mengulang tangkapan & ukur

```bash
# butuh dev server yang berjalan (port lain boleh)
BASE_URL=http://127.0.0.1:5195 node scripts/v3-admin-shots.mjs
```

Skrip menulis ulang seluruh PNG di `docs/refs/v3/admin/` dan `measurements.json`.
Kondisi awal tersimpan di `docs/refs/v3/admin/before/` dan tidak ditimpa skrip ini.

## Keterbatasan yang tersisa

1. **Baris terpilih bersifat sementara.** Data demo tidak punya state pilihan baris; penanda
   `--plum-wash` + garis 2 px mengikuti fokus keyboard dan `aria-selected`, bukan klik. Menambah state
   berarti mengubah `CaseTable.tsx` (di luar kepemilikan berkas ini).
2. **Kronologi hanya satu peristiwa** pada fixture `POLA-DEMO-2026-B`, sehingga garis waktu belum teruji
   dengan banyak titik.
3. **Nav mobile tetap terlipat** di balik "Menu ruang kerja" (perilaku lama). Kegagalan `staff.spec.ts:105`
   berasal dari tes yang mengklik tautan nav pada 390 px saat nav tertutup; memperbaikinya berarti mengubah
   perilaku navigasi, bukan gaya.
4. **Warna sidebar tetap tinta navy.** Brief meminta "latar terang" untuk item aktif; rail gelap dipertahankan
   sebagai jangkar merek, item aktif memakai `--plum-wash` + garis tinta.
