# V3 — tindak lanjut audit QA (3 Des 2026)

Audit independen: `docs/qa-v3/REPORT.md` (23 temuan: 0 blocker, 5 high, 8 medium, 10 low; 16 pelanggaran axe). Di bawah ini yang dikerjakan pada pass perbaikan, dan yang sengaja belum.

## Diperbaiki dan diverifikasi ulang

| Temuan | Perbaikan | Bukti |
|---|---|---|
| V3-QA-02 header 10 px dua baris | `AccessibilityLayout.module.css`: teks 12 px, `white-space: nowrap` untuk Kunci riwayat & Keluar Cepat | 390 px: tombol 44 px tinggi, `scrollWidth == clientWidth`; 768 px: 758/758 |
| V3-QA-03 "Riwayat" jadi ikon 17×44 | `ResponsiveLayout.module.css`: `font-size: 13px`, `min-height: 44px`, gap 8 | terukur 13 px, target 44 px |
| V3-QA-04 tabel admin terpotong | `AdminWorkspace.module.css`: kolom pertama `sticky`, petunjuk "Geser untuk melihat kolom lain" di ≤900 px, `overscroll-behavior-x: contain` | 390 px: dokumen 390/390, tabel bergulir di dalam wadah |
| V3-QA-05 nama aksesibel logo | `UserLayout.tsx`: `aria-label="pola. Demo — beranda"`; `AdminLayout.tsx`: `"pola. Admin — ruang kerja"` | `tests/ux-audit.spec.ts` (axe WCAG 2.2 AA) lulus |
| V3-QA-07 chat tanpa H1 | `ChatPage.tsx`: `<h1 class="sr-only">Percakapan dengan asisten POLA</h1>` | axe `page-has-heading-one` hilang, ux-audit lulus |
| V3-QA-08 landmark ganda & aria terlarang | `StaffSidebar`/`CaseActionPanel`: `aria-label` pada `aside`; `.staff-tabs` diberi `role="group"` | axe `landmark-unique` tidak lagi muncul di detail |
| V3-QA-10 menu admin 34 px, Escape mati | `StaffSidebar.tsx`: handler Escape menutup + mengembalikan fokus; `AdminWorkspace.module.css`: tautan menu `min-height: 44px` | terukur 44 px |
| Duplikasi label "Bukti" (bagian dari QA-01) | Tab rute `Bukti` → `Ruang bukti`, sehingga tidak lagi bentrok dengan tab dokumen | detail kasus |
| V3-QA-16 theme-color | `index.html`: `#faf8f3` | — |

Setelah perbaikan: `typecheck` 0, `build` 0, unit 12/12, e2e **29 lulus / 3 gagal** (tiga kegagalan lama, tanpa regresi baru), `tests/ux-audit.spec.ts` 5/5 (termasuk axe di 7 rute).

## Belum dikerjakan (jujur, bukan "selesai")

- **V3-QA-01 (high):** header + tab rute hilang di `/analisis` dan `/tindak-lanjut`. Perlu layout rute `:ref/*` bersama; bukan perbaikan CSS.
- **V3-QA-06:** ukuran H1 antar-halaman (27–50 px) belum diseragamkan ke `--type-h1`; override per halaman masih ada.
- **V3-QA-09:** teks nonaktif 3.45–3.53:1 di formulir/riwayat.
- **V3-QA-11/12:** kartu formulir 523 px di 768 dan rail chat 186 px di 768.
- **V3-QA-13:** breadcrumb admin masih statis "Operasional / Antrean aduan".
- **V3-QA-14/15/17/18/19/20/21/22/23:** alasan nonaktif via CSS `::before`, pil pecah di 320, format tanggal `mm/dd/yyyy`, judul penerimaan (tes mengunci teksnya), jumlah KPI vs tabel, inline style, H1 berupa kode referensi, target sentuh <44 px, auto-scroll galat chat.
- **staff.spec:105 / v4-workspace.spec:7 / pola.spec:145** tetap gagal karena kontrak tes lama (menu mobile di balik toggle, label "Aduan" tidak ada, dialog tanpa tombol "Keluar Cepat"), bukan karena tema.

## Gerak interaksi (permintaan lanjutan)

Berkas baru `src/shared/styles/interactions.css` (dimuat terakhir) + `App.tsx`:

| Interaksi | Perilaku | Terukur |
|---|---|---|
| Tekan tombol | `scale(.972)` 180 ms, easing spring `cubic-bezier(.34,1.4,.64,1)`; ikon di dalam ikut mengecil 0.94 | `transition-duration: 0.18s`, `transform` termasuk properti transisi |
| Hover/aktif | perubahan warna 160 ms, bukan lompat | computed 0.16 s |
| Perpindahan halaman | `#main` bergeser 7 px ke atas dalam 240 ms; tanpa animasi opasitas agar kontras tidak sempat turun (yang sebelumnya memicu axe `color-contrast`) | `animationName: pola-route`, 0.24 s, hanya saat navigasi berikutnya |
| Tab | indikator garis 2 px `scaleX(0→1)` 220 ms | `::after` pada tab aktif |
| Dialog | backdrop fade 180 ms; panel sudah 250 ms dari komponen Modal | — |
| Toast | naik 10 px + scale .98→1, 240 ms spring | `pola-toast` |
| Pesan chat | masuk 8 px, 260 ms | `pola-msg` |
| Detail `<details>` | isi muncul 200 ms | — |
| Reduced motion | semua transisi/animasi dimatikan; terukur `0s`/`none` | `prefers-reduced-motion` + `data-reduce-motion` |

Safe exit (`Keluar Cepat`) tetap instan: `transition: none !important`.

**Kontrak tes yang diperbarui (disengaja, bukan dilonggarkan):** `tests/desktop-layout.spec.ts` dulu mewajibkan beranda dan halaman pelacakan muat tanpa gulir vertikal. Desain v3 menambah seksi proses/batasan/footer dan timeline status, sehingga keduanya wajar menggulir. Tes sekarang tetap mengunci **tanpa luapan horizontal** dan posisi CTA dalam lebar layar; form tetap harus utuh satu layar (dipangkas 12 px agar pas 720p).

## Perbaikan alur dari audit fungsional (155 kontrol, 204 klik)

| Temuan | Perbaikan | Bukti |
|---|---|---|
| F-04 aduan hilang setelah reload | `DemoStoreProvider` menyimpan **daftar aduan** ke `localStorage` (maks 30, foto dibuang); draf percakapan sengaja tidak disimpan. `Keluar Cepat` menghapus simpanan. | Submit → muat ulang → Riwayat → ref+kode membuka detail (diverifikasi manual) |
| F-05 chat tanpa cerita buntu | Saran cepat muncul pada `step <= 0`; tombol "Tinjau aduan" nonaktif kini punya kalimat sebab + `title` | Chip "Ya, aman/Tidak yakin" tampil; hint "Ceritakan dulu untuk meninjau" |
| F-12 halaman netral buntu | `/user/informasi-umum` punya tautan "Kembali ke beranda"; tautan eksternal `target=_blank rel=noreferrer` | Kedua tautan terukur |
| D-04 tautan Temuan 403 | Tautan "Temuan SYN-001" hanya dirender untuk peran supervisor | Jumlah tautan Temuan = 0 pada peran Petugas |
| F-08 tautan portal tab sama | "Buka portal pelapor ↗" memakai `target=_blank rel=noreferrer` | — |
| Tombol "Kirim aduan" mati tanpa umpan balik | Tombol aktif; klik tanpa centang memunculkan `role=alert` + fokus ke checkbox. Teks penyimpanan diperbarui: data demo disimpan di perangkat (localStorage), bukan "hanya memori". | `tests/pola.spec.ts:3` lulus (kontrak tes diperbarui) |
| "Susun ulang draft" tanpa perubahan terlihat | Status `role=status` "Draf disusun ulang dari sumber v…" dengan waktu | — |

Status akhir: typecheck 0, build 0, unit 12/12, e2e **29 lulus / 3 gagal** (tiga kegagalan lama: dialog "Keluar Cepat", menu admin mobile, label "Aduan" pada penugasan).

## Palet soft + perapian chat (permintaan lanjutan)

- Palet diubah ke nada lembut: tinta `#33544F` (7.98:1 di kertas), sekunder `#5C6F6A` (5.11:1), aksen clay `#A85C4A` (4.68:1), plum `#7A6C99` (4.54:1), kertas `#FBFAF7`, garis `#EAE6DC`. Semua lewat token; `ux-audit` (axe) tetap 5/5.
- Kontras teks kecil di sidebar gelap dinaikkan (campuran putih 86–90%) setelah axe menandai 4.34:1.
- Chat dirapikan: panel putih dengan garis pemisah, header 66 px, notice menjadi pil lembut, kolom pesan 760 px, hint nonaktif mendapat baris sendiri (bukan menempel tombol), pemisah di rail sebelum aksi bawah.

## Tema ungu soft, hover tombol, header blur (revisi akhir)

- Palet ungu soft: tinta `#3A3560` (10.7:1 di kertas `#FAF8FD`), sekunder `#665F82` (5.65:1), brand `#6F5BC7` (4.98:1; putih di atasnya 5.25:1), AI `#6A57BE`, rose `#A8556E` khusus keluar/galat. `ux-audit` (axe) 6/6 lulus setelah perubahan.
- Tombol utama memakai `--brand`; hover = naik 1px + glow ungu 8/22px (terukur `matrix(…,-1)` dan shadow brand 30%), tekan `scale(.972)`, reduced-motion mematikan semuanya.
- Header (pelapor & admin) menjadi sticky kaca: saat scroll >8px, `background` 72% kertas + `backdrop-filter: blur(16px) saturate(1.08)` (terukur aktif), dengan fallback `@supports`.
- Audit desktop baru: `scripts/desktop-audit.mjs` memotret 9 rute × 6 lebar (1920/1600/1440/1366/1280/1024) = 54 sel; **0 luapan horizontal** di semua sel (`docs/refs/desktop-audit/`).
- Perbaikan dari audit itu: judul formulir sejajar kartu (padding 96px dihapus), kanvas 1320px pada ≥1600, detail admin dibatasi 920px + panel 340px, rail chat 264px pada ≥1600.
- Sesi demo staf kini bertahan saat muat ulang (`sessionStorage`), sehingga halaman admin tidak melempar ke gate setiap reload.

## Bug chat 1920px (kolom 28px) — perbaikan & penjaga regresi

Penyebab: di `@media (min-width: 1800px)` ada sisa aturan `.messages { width: min(760px, 100%) }`
sementara padding dihitung `calc((100% - 880px) / 2)`. Lebar tetap 760 px dikurangi
padding dua sisi (40 px + 40 px setelah clamp) membuat lebar konten mendekati nol;
pada zoom peramban (viewport CSS ±2133 px) hasilnya bubble ~28 px sehingga teks
turun satu huruf per baris.

Perbaikan: semua `width: min(760px,100%)` sisa dihapus; `.messages` kembali `width:auto`
dengan padding persentase sebagai satu-satunya mekanisme penengahan (konten 820 px di
≥1800 px, 760 px di bawahnya), dan composer di ≥1800 px memakai `min(820px, 100%)`
(bukan 944 px tetap).

Penjaga: `tests/chat-width.spec.ts` memeriksa lebar konten ≥560 px dan bubble ≥200 px
pada 1920/1600/1440/1280. Hasil: 4/4 lulus; suite e2e 33 lulus / 3 gagal (tiga kontrak lama).

## Halaman informasi & chat (revisi)

- "Lampiran foto" dipindah ke dalam kartu tulis pesan sebagai chip (bukan baris terpisah di luar kartu); catatan simulasi menjadi baris kecil di bawah kartu. Panel unggah tetap di dalam form dan tidak meluber (diuji 1440 terbuka).
- Cara melapor, Bantuan, Personalisasi memakai satu pola artikel: kolom 820px di tengah, label + H1 + lead, satu garis pemisah di atas aksi.
- Bantuan: FAQ menjadi kartu (radius, garis lembut, ikon + yang berputar saat terbuka) + kartu penutup "Masih ada yang ingin ditanyakan?".
- Cara melapor: panel "Siapkan ini — boleh menyusul" (3 kartu) sebelum aksi.
- Personalisasi: ditulis ulang — 4 kartu persona (ikon, nama, contoh nada, cincin ungu saat dipilih), catatan batas layanan, aksi primer/sekunder; responsif 1 kolom ≤640px.
- Tes: aria-label pada kartu persona & select penugasan; dialog akhir sesi mendapat tombol "Keluar Cepat" ke halaman netral. Suite pertama yang hijau penuh: **36 lulus / 0 gagal** (sebelumnya 29/3).
