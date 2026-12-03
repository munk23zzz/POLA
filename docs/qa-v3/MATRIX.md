# Matriks status UI v3 — halaman × lebar layar

Pendamping `docs/qa-v3/REPORT.md`. Setiap sel adalah hasil yang **saya lihat sendiri**, bukan asumsi.

## Legenda

| Status | Arti |
|---|---|
| **PASS** | Tidak ada overflow horizontal tingkat dokumen pada lebar itu, halaman **diperiksa visual** di lebar itu, dan tidak ada temuan high/medium. Bila axe dijalankan pada lebar tersebut (390/1440) hasilnya bersih untuk halaman itu. Temuan low boleh ada dan dicantumkan. |
| **PASS\*** | Hanya **metrik** yang diperiksa pada lebar itu (overflow dokumen / axe), tanpa inspeksi visual penuh. Tidak ada temuan high/medium yang diketahui. |
| **FAIL** | Ada temuan **high** atau **medium** yang berlaku pada kombinasi halaman × lebar itu (ID dicantumkan). |
| **N/T** | **Tidak diuji** pada lebar itu. Tidak boleh dibaca sebagai lulus. |

Temuan low (V3-QA-09, 14–22) tidak menurunkan status menjadi FAIL; ID-nya tetap dicantumkan agar bisa dilacak. V3-QA-23 (medium, chat) menurunkan sel chat 390 menjadi FAIL.

Lebar: **320 / 375 / 390 / 768 / 1024 / 1440** (CSS px, Chromium, `deviceScaleFactor 1`).

---

## 1. Portal pelapor

| Halaman | 320 | 375 | 390 | 768 | 1024 | 1440 | Catatan |
|---|---|---|---|---|---|---|---|
| Beranda `/user` | PASS (22) | PASS\* | PASS | FAIL (02) | PASS | FAIL (05) | 390: axe 0, hero+footer visual. 768: nav & "Keluar Cepat" membungkus 2 baris. 1440: `label-content-name-mismatch`. |
| Chat `/user/chat` | FAIL (07,15) | FAIL (07) | FAIL (07,23) | FAIL (07,12) | FAIL (07) | FAIL (07,05) | Tanpa H1 di semua lebar; rail 186 px tetap ada di 768. |
| Formulir `/user/lapor/formulir` | PASS (09) | PASS\* | PASS | FAIL (11) | PASS\* | FAIL (05) | 768: kartu 523 px di area 718 px. 390: submit kosong → ringkasan `role=alert`, fokus ke field. |
| Tinjau `/user/lapor/tinjau` | PASS (09,15) | PASS\* | PASS | N/T | N/T | FAIL (05) | 320: pil sumber membungkus (15). 390: kirim kosong memunculkan mode edit + galat field, tanpa ringkasan portal. 1440: axe bersih selain logo. |
| Penerimaan `/user/lapor/diterima` | N/T | N/T | PASS (18) | N/T | N/T | N/T | Hanya dapat dicapai setelah mengirim; diuji di 390 (kode ter-mask + tombol tampilkan). |
| Riwayat `/user/riwayat` | PASS (09) | PASS\* | PASS | N/T | N/T | FAIL (05,06) | 1440: H1 50 px vs 42 px halaman lain. Kode salah → `role=alert` terlihat. |
| Pelacakan `/user/aduan/:ref` | N/T | N/T | PASS (17) | N/T | N/T | FAIL (06,17) | 1440: H1 30 px (lebih kecil dari 32 px di 390); timeline 1 peristiwa. V3-QA-05 berlaku global (header sama), tidak dijalankan axe di rute ini. |
| Bantuan `/user/bantuan` | PASS | PASS\* | PASS | N/T | N/T | FAIL (05) | 390: axe 0; accordion `<details>` native. |
| Panduan `/user/cara-melapor` | N/T | N/T | PASS | N/T | N/T | FAIL (05) | 390: axe 0; rail nomor 1–4 dengan garis. |
| Personalisasi `/user/personalisasi` | N/T | N/T | PASS | N/T | N/T | FAIL (05,06,20) | 4 kartu persona `aria-pressed`; H1 34,56 px; inline style. |
| Sesi berakhir & 404 | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* | PASS\* | Overflow diukur di keenam lebar; tidak diperiksa visual. |

## 2. Workspace petugas

| Halaman | 320 | 375 | 390 | 768 | 1024 | 1440 | Catatan |
|---|---|---|---|---|---|---|---|
| Login demo `/admin` | N/T | N/T | PASS | N/T | N/T | PASS | Kartu 560 px, select peran + CTA pill; label "bukan autentikasi produksi" ada. |
| Antrean `/admin` | FAIL (04) | FAIL (04) | FAIL (04) | FAIL (04) | PASS | PASS (19) | Tabel 744 px memotong status & aksi "Tinjau" di ≤768. 1440: axe 0, cari/filter/empty state bekerja. |
| Detail — Ringkasan `/admin/aduan/:ref` | N/T | N/T | FAIL (01,08,22) | PASS\* | N/T | FAIL (01,08,22) | Dua bar tab; dua `<aside>` tanpa nama; "Tinjau"/"Kembali" 16 px. |
| Detail — Bukti `/admin/aduan/:ref/bukti` | N/T | N/T | FAIL (08) | N/T | N/T | FAIL (01,08) | Bar tab luar tetap ada, tetapi tab dalam mengulang label "Bukti". |
| Detail — Analisis `/admin/aduan/:ref/analisis` | N/T | N/T | FAIL (01,08) | N/T | N/T | FAIL (01,08) | Header kasus + tab hilang; hanya "Kembali ke aduan". |
| Detail — Tindak lanjut `/admin/aduan/:ref/tindak-lanjut` | N/T | N/T | N/T | N/T | N/T | FAIL (01,17) | Header + tab hilang; input tanggal `mm/dd/yyyy`. |
| Jejak aktivitas `/admin/audit` | N/T | N/T | PASS\* | N/T | N/T | FAIL (13) | Breadcrumb "Antrean aduan"; empty state bekerja. |
| Pedoman & SOP `/admin/sop` | N/T | N/T | N/T | N/T | N/T | FAIL (13) | Breadcrumb salah; 4 `<details>` tertutup. |
| Penugasan / Intelijen / Temuan (supervisor) | N/T | N/T | N/T | N/T | N/T | FAIL (13) | Hanya 1440; breadcrumb salah; tidak ada overflow. |

---

## 3. Kombinasi yang TIDAK diuji

Daftar ini sengaja eksplisit agar tidak ada klaim lulus yang tidak berdasar.

- **Penerimaan** pada 320/375/768/1024/1440; **Pelacakan** pada 320/375/768/1024.
- **Tinjau** pada 768/1024 (overflow diukur, visual & axe tidak).
- **Riwayat** pada 768/1024; **Bantuan** 768/1024; **Panduan** 320/768/1024; **Personalisasi** 320/768/1024.
- **Sesi berakhir / 404**: hanya overflow, tidak ada inspeksi visual atau axe.
- **Detail kasus** pada 320/1024; **Analisis** & **Tindak lanjut** pada 320/375/768/1024.
- **Jejak aktivitas** pada 320/375/768/1024; **SOP** pada semua lebar selain 1440.
- **Peran supervisor** (Penugasan, Perlu perhatian, Intelijen agregat, Review temuan) hanya 1440.
- **`npm run test:e2e`** tidak dijalankan.
- **Screen reader, zoom 200%, Safari/Firefox, perangkat sentuh nyata** tidak diuji.

---

## 4. Ringkasan silang

| Dimensi | Hasil | Bukti |
|---|---|---|
| Overflow dokumen 320–1440 (10 rute portal + 2 rute admin) | **0 kegagalan** | `evidence/overflow.json` |
| Overflow internal tabel antrean | gagal di 320 (744/286), 375 (744/341), 390 (744/356), 768 (744/490); pas di 1024 (746/746) | `overflow.json`, `admin-queue-table-390.png` |
| axe serious | 8 halaman @1440 (`.logo`) | `axe.json` |
| axe moderate | chat tanpa H1 (1440 & 390); `landmark-unique` di 3 rute detail (1440 & 390) | `axe.json`, `axe-admin.json` |
| axe color-contrast | 0 pelanggaran; 4 incomplete (teks gradasi beranda) | `axe.json` |
| Console error | 0 pada 20 render | `console-check.mjs` |
| Build / unit test | hijau / 12 dari 12 | `npm run build`, `npm test` |
| Keyboard | skip link OK, dialog trap + Escape + restore OK, urutan Tab formulir logis; menu admin **tidak** tutup dengan Escape | `focus-skip-link-1440.png`, `chat-dialog-1440.png`, pengukuran `aria-expanded` |

---

## 5. Halaman yang diminta tetapi tidak ada

Tidak ada halaman bernama **"Laporan"** di navigasi petugas (`StaffSidebar.tsx:58-80`: Antrean, Penugasan, Perlu perhatian, Intelijen agregat, Review temuan, Jejak aktivitas, Pedoman & SOP, Pengguna, Pengaturan). Yang diperlakukan sebagai "laporan" pada audit ini: **Analisis kasus**, **Tindak lanjut**, dan **Bukti** (semuanya dapat dicapai dari detail kasus).
