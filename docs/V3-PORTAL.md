# V3 — Portal pelapor

Penerapan bagian **Portal** di `docs/DESIGN-UPGRADE-V3.md` pada chat, formulir, tinjau, penerimaan, pelacakan, bantuan, panduan, personalisasi, dan pemulihan. Token, tema, Primitives, layout, dan beranda tidak diubah. Tangkapan layar: `docs/refs/v3/portal/before/` dan `docs/refs/v3/portal/after/` (1440/1024/390/320).

## 1. Percakapan (`/user/chat`)

| Bagian | Sebelum | Sesudah | Berkas |
|---|---|---|---|
| Gelembung asisten | kartu putih, bayangan dua lapis 0 12px 28px, padding 14/18 | kartu putih radius 16 dengan sudut kiri-bawah 4, garis `--border-soft`, `--shadow-1`, padding 11/16 | `ChatPage.module.css:214` |
| Gelembung pengguna | pil tinta, tanpa meta | tinta penuh, sudut kanan-bawah 4, waktu turun ke bawah teks | `ChatPage.module.css:254`, `:271` |
| Avatar | hanya di kepala percakapan, plum-wash berbingkai | avatar plum pekat 40px di kepala + avatar 28px pada tiap balasan asisten | `ChatPage.module.css:132`, `:200`; `ChatPage.tsx:203`, `:219` |
| Waktu pesan | tidak ada | 12px tabular di baris meta, dicatat saat kirim (tidak dikarang untuk pesan lama) | `ChatPage.module.css:247`; `ChatPage.tsx:42`, `:92`, `:110` |
| Saran cepat | pil 40px, 12.5px | pil 40px, 13px, hover garis tinta + `--surface-2` | `ChatPage.module.css:303`, `:318` |
| Composer | kartu radius 22, bayangan kartu, hint 11px | kartu radius 16, `--shadow-2`, cincin plum saat fokus, hint 12px, tombol kirim nonaktif tetap terbaca dengan alasan "Tulis pesan dulu untuk mengirim" | `ChatPage.module.css:285`, `:323`, `:334`, `:380` |
| Tombol "Tinjau aduan" nonaktif | `opacity .55` | permukaan netral + tinta `--ink-soft`, `cursor: not-allowed` | `ChatPage.module.css:159` |
| Memuat / galat | teks 13px tanpa bingkai | baris status 12.5px dengan titik plum; panel galat radius 12 + tombol Coba lagi 36px | `ChatPage.module.css:404`, `:422` |

Animasi masuk gelembung dihapus: dokumen riset menolak animasi yang membuat konten sempat pudar, dan axe menangkap rasio kontras 2.99:1 saat opasitas masih berjalan.

## 2. Formulir (`/user/lapor/formulir`)

| Bagian | Sebelum | Sesudah | Berkas |
|---|---|---|---|
| Rail langkah | daftar tanpa indikator, dan **runtuh jadi grid 3 kolom 38–47px** karena nama kelas `step-rail` bertabrakan dengan daftar proses beranda | daftar vertikal; indikator aktif garis 2px di tepi kiri; nomor terisi; langkah terlewat menampilkan centang | `Reporting.module.css:303`, `:350`, `:1706`; `ReportFormPage.tsx:59` |
| Judul halaman | rata kiri 20px dari shell, kartu 760px terpusat (judul dan kartu tidak satu garis) | judul disejajarkan dengan tepi kiri kartu 760px | `Reporting.module.css:1633` |
| Label field | 13.5px tebal, `--ink-deep` | 13px medium, `--ink-soft`; "· opsional" 12px | `Reporting.module.css:396` |
| Field | 44px, garis `--border-strong` | 44px, hover garis `--ink-soft`, fokus cincin plum, galat: garis maroon + latar 2.5% | `Reporting.module.css:411`, `:438`, `:452` |
| Ringkasan galat | tidak ada | blok di atas isian, role `alert`, daftar field yang perlu diperiksa; pesan lengkap tetap di bawah field; ringkasan hilang begitu isian diubah | `Reporting.module.css:480`; `ReportFormPage.tsx:82`, `:31` |
| Bantuan | 13px `--ink-soft`, 72ch | 13px, 1.65, 66ch | `Reporting.module.css:470` |

## 3. Tinjau (`/user/lapor/tinjau`)

| Bagian | Sebelum | Sesudah | Berkas |
|---|---|---|---|
| Subjudul dokumen | 19–21px bawaan | 24px, tracking −0.015em | `Reporting.module.css:548` |
| Cerita | 15px tanpa batas baca | 16.5px / 1.75, `--prose-max` (68ch) | `Reporting.module.css:581` |
| Fakta | dua kolom tanpa garis | dipisah garis 1px atas-bawah, label 12px, nilai 15.5px | `Reporting.module.css:591` |
| Kartu persetujuan | 24px, teks 13px | 26px, teks 13.5px / 1.7, tombol 44px, sticky | `Reporting.module.css:620` |
| Label sumber | pil 999px | pil `--r-pill`, 12px | `Reporting.module.css:570` |

## 4. Penerimaan (`/user/lapor/diterima`)

| Bagian | Sebelum | Sesudah | Berkas |
|---|---|---|---|
| Nomor kasus | 22px bold | `clamp(24px, 2.6vw, 30px)` tabular, tracking −0.01em | `Reporting.module.css:806` |
| Kode akses | baris polos dengan tombol mata | panel bergaris putus-putus, latar `--surface-2`, kode 18px tabular, tombol tampil/sembunyi 44px | `Reporting.module.css:823` |
| Peringatan | soft-note plum, teks 13px | blok bernada hangat (10% `--gold`), garis kiri 2px campuran gold+tinta, teks `--ink-deep` 13px | `Reporting.module.css:865` |
| Salin | tombol sekunder biasa | tombol selebar kartu, 44px, garis kuat, hover tinta | `Reporting.module.css:849` |
| Judul | 36px | `clamp(34px, 3.6vw, 44px)`, paragraf pendukung 52ch | `Reporting.module.css:751`, `:762` |

Kode tetap tidak pernah masuk URL; halaman hanya menampilkan nomor referensi.

## 5. Pelacakan (`/user/aduan/:ref`)

| Bagian | Sebelum | Sesudah | Berkas |
|---|---|---|---|
| Timeline | garis `--border-soft`, titik cincin 11px; status hanya dibedakan warna | garis 1px; titik 12px, tahap selesai terisi + centang (bentuk, bukan warna), tahap berjalan 14px + halo plum | `Reporting.module.css:1139`, `:1154`, `:1168`, `:1183` |
| Label waktu | 12px `--ink-soft` | 12px `--ink-soft` (kontras 5.5:1) | `Reporting.module.css:1193` |
| Judul peristiwa | 18px bawaan | 15.5px, jarak 7/5 | `Reporting.module.css:1199` |
| Badge status | teks + ikon, 12px | tetap teks + ikon, pil `--r-pill`, bobot 500 | `Reporting.module.css:1064` |
| Tab | garis bawah 2px pada border, `gap 20` | indikator `inset 0 -2px` tinta, hover tinta, tab bergulir sendiri di layar sempit | `Reporting.module.css:1220`, `:1244` |
| Nomor referensi | 19px | 22px tabular | `Reporting.module.css:1056` |

## 6. Bantuan & panduan

| Bagian | Sebelum | Sesudah | Berkas |
|---|---|---|---|
| Artikel | 800px | 760px, daftar 720px, jawaban 66ch | `Reporting.module.css:1273` |
| Pertanyaan FAQ | 16px | 17px, tracking −0.01em, ikon plus berputar 45° saat terbuka | `Reporting.module.css:1288`, `:1306` |
| Jawaban | 15px, jarak 17px | 15.5px / 1.75, jarak 12px | `Reporting.module.css:1316` |
| Langkah panduan | tiga kartu angka plum-wash, tanpa penghubung | nomor serif italic 44px di kertas, garis penghubung 1px, subjudul 21px, paragraf 15.5px / 60ch | `Reporting.module.css:1329`, `:1337`, `:1347`, `:1362` |

## 7. Personalisasi & pemulihan

| Bagian | Sebelum | Sesudah | Berkas |
|---|---|---|---|
| Personalisasi kicker | teks tebal 13px tanpa penanda | `Eyebrow` (titik plum + 13px `--ink-soft`), sama dengan halaman portal lain | `PersonalizationPage.tsx:15` |
| Personalisasi H1 | cincin fokus 3px `--info` muncul setelah pindah rute | cincin dihapus untuk H1 yang difokuskan otomatis (`tabindex −1`), bukan target Tab | `Reporting.module.css:1661` |
| Catatan personalisasi | selebar 1100px (±120 karakter/baris) | 68ch | `PersonalizationPage.tsx:48`; `Reporting.module.css:1733` |
| Pemulihan H1 | 44px / 1.3 | `clamp(36px, 3.8vw, 50px)` / 1.12 | `Reporting.module.css:902` |
| Kartu pemulihan | padding 32, H2 23px | padding 34, H2 24px, teks 14.5px / 1.7 | `Reporting.module.css:950` |
| Keadaan kosong / netral | teks tanpa bingkai, H1 34/38px | `.simple` 560px + ikon 36px; `.neutral` kartu 720px dengan bayangan, H1 serif | `Reporting.module.css:1376`, `:1401` |

## 8. Lintas halaman

- Kicker + H1 serif + satu kalimat pendukung + satu aksi utama sudah dimiliki semua halaman; H1 memakai `--display` dari `theme.css`. Tidak ada label HURUF KAPITAL SEMUA yang ditambahkan.
- Tidak ada gradasi baru. Warna hanya dari token (`--plum` hanya untuk kehadiran AI dan cincin fokus; `--gold` hanya latar/garis peringatan, tidak untuk teks).
- Tidak ada `!important` baru di luar aturan tombol nonaktif yang sudah ada.
- Teks, `aria`, `role`, urutan fokus, dan nilai tes tidak diubah. Satu-satunya penambahan teks adalah `<time>` dari waktu kirim nyata dan judul ringkasan galat "Periksa isian berikut" + nama field.
- Rasio kontras: teks kecil 12–13px memakai `--ink-soft` (5.55:1) alih-alih `--ink-mute` (3.5–3.7:1) agar lolos 4.5:1; axe melaporkan 0 pelanggaran di 9 keadaan × 2 lebar.

## 9. Verifikasi

| Perintah | Hasil |
|---|---|
| `npm run typecheck` | 0 galat |
| `npm run build` | sukses (CSS 118.75 kB / 21.7 kB gzip, JS 402 kB / 120 kB gzip) |
| `npm test` | 12/12 lulus |
| `npm run test:e2e` | **30 lulus / 2 gagal** (baseline 29/3). Semua spesifikasi portal lulus: `pola.spec` 7/7, `ux-audit` 5/5, `desktop-layout` 3/3, `motion` 2/2, `proposal` 2/2. Dua kegagalan ada di layar admin dan bukan berkas ini: `staff.spec:105` (tautan "Antrean aduan" tidak ditemukan) dan `v4-workspace.spec:7` (label "Aduan"), keduanya di `AdminWorkspace`/`Workspace` yang sedang diubah agen lain. |
| axe (wcag2a/2aa/21aa/22aa) | 0 pelanggaran: chat, formulir (galat), tinjau, penerimaan, pelacakan, bantuan, panduan, personalisasi, pemulihan × 1440/390 |
| Overflow horizontal | 0 pada 1440/1024/390/320 untuk seluruh halaman portal, kecuali 6px di 320 pada penerimaan/pelacakan yang berasal dari header (tombol "Kunci riwayat" muncul setelah akses terbuka) — `UserHeader.module.css`, di luar kepemilikan berkas ini |

## 10. Celah yang tersisa

1. Header 320px: "Kunci riwayat" + "Keluar Cepat" melebar 6px saat akses aktif; perlu perbaikan di `UserHeader.module.css`/layout, bukan modul portal.
2. Kartu persona di halaman personalisasi masih memakai `Workspace.module.css` (tidak boleh disentuh); hanya kicker, cincin fokus, dan batas baca catatan yang dirapikan dari modul portal.
3. Tombol "Tinjau aduan" di kepala chat yang nonaktif belum punya kalimat sebab (teks tidak boleh ditambah); keadaan nonaktif dibuat tetap terbaca, bukan pudar.
4. `staff.spec:105` dan `v4-workspace:7` gagal karena perubahan admin yang sedang berjalan; bukan regresi portal, tetapi membuat e2e belum hijau.
