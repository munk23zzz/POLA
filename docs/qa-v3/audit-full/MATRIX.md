# MATRIX — Rute × Lebar (audit penuh)

Aplikasi: POLA (`/home/munk/Downloads/POLA-FRONTEND-V4/pola`) · Pratinjau produksi: `vite preview` port 5199 · Chromium 1255 (Playwright 1.50) · 3 Desember 2026.

**Legenda:** `PASS` = pada pengukuran ini tidak ada overflow horizontal (scrollWidth ≤ clientWidth+1), tidak ada error konsol, tidak ada request gagal, dan halaman yang diharapkan benar-benar dirender. `PASS` bukan pernyataan lulus WCAG menyeluruh. `FAIL` = minimal satu dari kondisi itu gagal (angka = selisih scrollWidth−clientWidth). `NOT TESTED` = tidak dijalankan, bukan lulus.

**Total sel:** 34 keadaan rute × 5 lebar = 170. PASS: 164, FAIL: 6, NOT TESTED: 0.

| # | Rute (pola router) | URL diuji | 1440 | 1024 | 768 | 390 | 320 | Catatan |
|---|---|---|---|---|---|---|---|---|
| 1 | `user-home` | `/user` | PASS | PASS | PASS | PASS | PASS | Beranda pelapor |
| 2 | `user-personalisasi` | `/user/personalisasi` | PASS | PASS | PASS | PASS | PASS | Personalisasi |
| 3 | `user-chat` | `/user/chat` | PASS | PASS | PASS | PASS | PASS | Percakapan |
| 4 | `user-formulir` | `/user/lapor/formulir` | PASS | PASS | PASS | PASS | PASS | Formulir aduan |
| 5 | `user-tinjau` | `/user/lapor/tinjau` | PASS | PASS | PASS | PASS | PASS | Tinjau aduan |
| 6 | `user-riwayat` | `/user/riwayat` | PASS | PASS | PASS | PASS | PASS | Verifikasi riwayat |
| 7 | `user-bantuan` | `/user/bantuan` | PASS | PASS | PASS | PASS | PASS | Bantuan |
| 8 | `user-cara-melapor` | `/user/cara-melapor` | PASS | PASS | PASS | PASS | PASS | Panduan melapor |
| 9 | `user-sesi-berakhir` | `/user/sesi-berakhir` | PASS | PASS | PASS | PASS | PASS | Sesi berakhir (halaman langsung) |
| 10 | `user-informasi-umum` | `/user/informasi-umum` | PASS | PASS | PASS | PASS | PASS | Layar keluar netral |
| 11 | `redirect-root` | `/` | PASS | PASS | PASS | PASS | PASS | → /user |
| 12 | `redirect-diterima` | `/user/lapor/diterima` | PASS | PASS | PASS | PASS | PASS | Tanpa sesi → /user/riwayat |
| 13 | `redirect-aduan-nosession` | `/user/aduan/POLA-DEMO-2026` | PASS | PASS | PASS | PASS | PASS | Tanpa sesi → /user/riwayat |
| 14 | `redirect-lengkapi-nosession` | `/user/aduan/POLA-DEMO-2026/lengkapi` | PASS | PASS | PASS | PASS | PASS | Tanpa sesi → /user/riwayat |
| 15 | `redirect-petugas` | `/petugas/audit` | PASS | PASS | PASS | PASS | PASS | → /admin/audit (gate tanpa sesi) |
| 16 | `user-404` | `/tidak-ada` | PASS | PASS | PASS | PASS | PASS | 404 global |
| 17 | `user-aduan-authed` | `/user/aduan/POLA-DEMO-2026` | PASS | PASS | **FAIL** +89px | **FAIL** +25px | **FAIL** +95px | Detail aduan (sesi aktif) · bukti: `evidence/screens/user-aduan-authed-768.png`, `...-390.png`, `...-320.png` |
| 18 | `user-lengkapi-authed` | `/user/aduan/POLA-DEMO-2026/lengkapi` | PASS | PASS | **FAIL** +89px | **FAIL** +25px | **FAIL** +95px | Pelengkapan (sesi aktif) · bukti: `evidence/screens/user-lengkapi-authed-768.png`, `...-390.png`, `...-320.png` |
| 19 | `admin-gate` | `/admin/masuk` | PASS | PASS | PASS | PASS | PASS | Gate demo (belum masuk) |
| 20 | `admin-queue` | `/admin` | PASS | PASS | PASS | PASS | PASS | Antrean (petugas) |
| 21 | `admin-audit` | `/admin/audit` | PASS | PASS | PASS | PASS | PASS | Jejak aktivitas |
| 22 | `admin-sop` | `/admin/sop` | PASS | PASS | PASS | PASS | PASS | SOP |
| 23 | `admin-detail` | `/admin/aduan/POLA-DEMO-2026` | PASS | PASS | PASS | PASS | PASS | Detail kasus |
| 24 | `admin-analisis` | `/admin/aduan/POLA-DEMO-2026/analisis` | PASS | PASS | PASS | PASS | PASS | Analisis kasus |
| 25 | `admin-tindak-lanjut` | `/admin/aduan/POLA-DEMO-2026/tindak-lanjut` | PASS | PASS | PASS | PASS | PASS | Tindak lanjut |
| 26 | `admin-temuan-detail` | `/admin/aduan/POLA-DEMO-2026/temuan` | PASS | PASS | PASS | PASS | PASS | Bagian temuan (petugas → 403) |
| 27 | `admin-temuan-supervisor` | `/admin/aduan/POLA-DEMO-2026/temuan` | PASS | PASS | PASS | PASS | PASS | Bagian temuan (supervisor) |
| 28 | `admin-penugasan-supervisor` | `/admin/penugasan` | PASS | PASS | PASS | PASS | PASS | Penugasan (supervisor) |
| 29 | `admin-eskalasi` | `/admin/eskalasi` | PASS | PASS | PASS | PASS | PASS | Perlu perhatian (supervisor) |
| 30 | `admin-intelijen` | `/admin/intelijen` | PASS | PASS | PASS | PASS | PASS | Intelijen agregat (supervisor) |
| 31 | `admin-temuan` | `/admin/temuan` | PASS | PASS | PASS | PASS | PASS | Review temuan (supervisor) |
| 32 | `admin-pengguna` | `/admin/pengguna` | PASS | PASS | PASS | PASS | PASS | Pengguna (teknis) |
| 33 | `admin-pengaturan` | `/admin/pengaturan` | PASS | PASS | PASS | PASS | PASS | Pengaturan (teknis) |
| 34 | `admin-404` | `/admin/tidak-ada` | PASS | PASS | PASS | PASS | PASS | 404 admin |

## Catatan sel

- **user-aduan-authed & user-lengkapi-authed @768/390/320 — FAIL.** Hanya saat sesi aduan aktif (tombol “Kunci riwayat” muncul). Header melebar: `scrollWidth` 857/768 (+89), 415/390 (+25), 415/320 (+95). Elemen penyebab: `div.header-actions` dan `button.quick-exit` (“Keluar Cepat”); sisi kanan tombol berada di x=857 (768), x=415 (390 dan 320). Lihat FULL-01.
- **admin-temuan-detail** diuji dengan peran default `petugas`; halaman yang dirender adalah state 403 “Akses dibatasi untuk peran ini” (lihat uji S7). Konten temuan diuji terpisah sebagai **admin-temuan-supervisor**.
- **redirect-petugas** mendarat di `/admin/audit`, tetapi karena `staffEnabled` hanya hidup di memori, tanpa sesi yang tampil adalah gate demo. Redirect benar; tujuan memerlukan sesi.
- **admin-gate** = `/admin/masuk` dimuat langsung tanpa sesi; halaman gate demo, bukan login.
- **admin-404** = `/admin/tidak-ada`; dirender oleh rute `/admin/*` (halaman “Halaman admin tidak ditemukan”).
- **user-informasi-umum** sengaja tanpa header/footer dan tanpa label demo (layar keluar netral).
- **user-sesi-berakhir** hanya menguji halaman tujuannya; transisi kedaluwarsa 15 menit diuji terpisah di 1440 (FULL-02) dan **tidak diuji** pada lebar lain.

## Tidak diuji (NOT TESTED) — jangan dibaca sebagai lulus

| Area | Alasan |
|---|---|
| Pembaca layar nyata (NVDA/VoiceOver) | Tidak tersedia di lingkungan ini; hanya axe-core + uji keyboard. |
| Zoom 200% / reflow terpisah | Hanya simulasi lebar viewport 320 px, bukan zoom browser. |
| Transisi kedaluwarsa sesi pada 320/390/768/1024 | Uji jam virtual hanya dijalankan pada 1440. |
| Kegagalan unggah karena jaringan/abort | Yang diuji hanya tipe berkas salah dan ukuran >10 MB (S2). |
| Backend nyata, autentikasi, otorisasi server | Prototipe tidak memilikinya; gate admin adalah state klien. |
| Field data LCP/CLS (CrUX/RUM) | Tidak ada telemetri lapangan; angka perf adalah lab localhost. |
| Firefox/Safari | Hanya Chromium 1255. |
| Kombinasi peran admin lain (mis. audit sebagai supervisor/teknis) | Hanya kombinasi yang punya tautan UI yang diuji; sisanya deterministik dari kode tetapi tidak dieksekusi. |

