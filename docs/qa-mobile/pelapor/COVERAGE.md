# Cakupan rute dan metrik — Pelapor (390×844)

Build yang diuji: `http://127.0.0.1:5188/POLA` (production `VITE_BASE=/POLA/`). Diambil 2026-12-04T15:12:03.985Z.

Semua state memakai data sintetis. Kode pemulihan pada struk tampil tersamar (••••).

## Halaman dan keadaan

| # | Halaman / keadaan | URL | PNG | H1 | Luapan-x | Target <44 px | Status |
|---|---|---|---|---:|---|---|---|
| 1 | Beranda | `/POLA/user` | `home.png` | 1 | Tidak | OK | Lulus |
| 2 | Beranda — menu terbuka | `/POLA/user` | `home-menu-open.png` | 1 | Tidak | OK | Lulus |
| 3 | Gerbang chat | `/POLA/user/chat` | `chat-gate.png` | 1 | Tidak | OK | Lulus |
| 4 | Chat aktif tanpa pesan | `/POLA/user/chat` | `chat-empty.png` | 1 | Tidak | OK | Lulus |
| 5 | Chat aktif dengan cerita | `/POLA/user/chat` | `chat-active.png` | 1 | Tidak | OK | Lulus |
| 6 | Chat aktif — fokus composer | `/POLA/user/chat` | `chat-active-focus.png` | 1 | Tidak | OK | Lulus |
| 7 | Formulir langkah 1 | `/POLA/user/lapor/formulir` | `form-step1.png` | 1 | Tidak | OK | Lulus |
| 8 | Formulir — galat validasi | `/POLA/user/lapor/formulir` | `form-error.png` | 1 | Tidak | OK | Lulus |
| 9 | Formulir langkah 2 | `/POLA/user/lapor/formulir?langkah=2` | `form-step2.png` | 1 | Tidak | OK | Lulus |
| 10 | Formulir langkah 3 | `/POLA/user/lapor/formulir?langkah=3` | `form-step3.png` | 1 | Tidak | OK | Lulus |
| 11 | Tinjauan atas | `/POLA/user/lapor/tinjau` | `review.png` | 1 | Tidak | OK | Lulus |
| 12 | Tinjauan — persetujuan | `/POLA/user/lapor/tinjau` | `review-consent.png` | 1 | Tidak | OK | Lulus |
| 13 | Tinjauan — persetujuan dicentang | `/POLA/user/lapor/tinjau` | `review-consent-checked.png` | 1 | Tidak | OK | Lulus |
| 14 | Struk atas | `/POLA/user/lapor/diterima` | `receipt.png` | 1 | Tidak | OK | Lulus |
| 15 | Struk — kredensial | `/POLA/user/lapor/diterima` | `receipt-credentials.png` | 1 | Tidak | OK | Lulus |
| 16 | Status “Diterima” | `/POLA/user/aduan/POLA-C16D37B9` | `status-diterima.png` | 1 | Tidak | OK | Lulus |
| 17 | Riwayat kosong | `/POLA/user/riwayat` | `riwayat.png` | 1 | Tidak | OK | Lulus |
| 18 | Riwayat — galat validasi | `/POLA/user/riwayat` | `riwayat-error.png` | 1 | Tidak | OK | Lulus |
| 19 | Status “Perlu dilengkapi” | `/POLA/user/aduan/POLA-2026` | `status-perlu-dilengkapi.png` | 1 | Tidak | OK | Lulus |
| 20 | Lengkapi aduan | `/POLA/user/aduan/POLA-2026/lengkapi` | `supplement-form.png` | 1 | Tidak | OK | Lulus |
| 21 | Lengkapi — tinjau | `/POLA/user/aduan/POLA-2026/lengkapi` | `supplement-review.png` | 1 | Tidak | OK | Lulus |
| 22 | Bantuan | `/POLA/user/bantuan` | `bantuan.png` | 1 | Tidak | OK | Lulus |
| 23 | Cara melapor | `/POLA/user/cara-melapor` | `cara-melapor.png` | 1 | Tidak | OK | Lulus |
| 24 | Sesi berakhir | `/POLA/user/sesi-berakhir` | `sesi-berakhir.png` | 1 | Tidak | OK | Lulus |
| 25 | Informasi umum | `/POLA/user/informasi-umum` | `informasi-umum.png` | 1 | Tidak | OK | Lulus |
| 26 | Halaman tidak ditemukan | `/POLA/user/tidak-ada` | `halaman-tidak-ditemukan.png` | 1 | Tidak | OK | Lulus |

Catatan target sentuh: input file tersembunyi (`Pilih foto bukti`, 1×1 px) tidak dihitung; kotak centang 24×24 px berada di dalam label 44 px dan dapat diketuk lewat label. Semua kontrol lain ≥44 px.

## Matriks lebar

| Lebar | Beranda | Chat | Formulir | Riwayat | Luapan horizontal |
|---:|---|---|---|---|---|
| 320 px | Lulus | Lulus | Lulus | Lulus | Tidak |
| 360 px | Lulus | Lulus | Lulus | Lulus | Tidak |
| 390 px | Lulus | Lulus | Lulus | Lulus | Tidak |
| 430 px | Lulus | Lulus | Lulus | Lulus | Tidak |
| 768 px | Lulus | Lulus | Lulus | Lulus | Tidak |
| 1440 px | Lulus | Lulus | Lulus | Lulus | Tidak |

Chat aktif juga diperiksa pada 320×700 dan 768×1024. Keduanya tanpa luapan; tinggi area pesan masing-masing 194 px dan 547 px.

## Keadaan tambahan

| Uji | Hasil | Bukti |
|---|---|---|
| Keyboard virtual 390×520 | Kolom tulis, lampiran, Kirim pesan tetap terlihat; saran dan aksi sekunder dilipat | `chat-keyboard-390x520.png`; `metrics.json` → `taps` |
| Chat aktif 320×700 | Mode ringkas: nav tetap ada, pesan terakhir dan composer terlihat | `widths/chat-active-320x700.png` |
| Chat aktif 768×1024 | Rail tablet, pesan dan composer utuh | `widths/chat-active-768x1024.png` |
| Escape menu beranda | Menu tertutup, fokus kembali ke tombol Menu | `metrics.json` → `taps` |
| 200% teks (tes Playwright) | 390 dan 1440 lulus; CTA tetap 44 px dan dapat difokus | `tests/mobile-first.spec.ts` |
| Zoom halaman 200% (720×450) | Tidak ada luapan horizontal pada beranda, chat, formulir, riwayat | `widths/form-720x450-zoom200.png`; `metrics.json` → `widths` |
| Axe WCAG 2.2 AA | 0 pelanggaran pada 10 rute/state utama di 390 px | `PELAPOR-MOBILE.md` |

## Kegagalan atau belum diuji

- Keyboard fisik iOS/Android tidak diuji pada perangkat nyata; pengujian memakai Chromium headless dan simulasi tinggi visual viewport.
- Sinkronisasi lintas perangkat bukan cakupan frontend ini; status lintas peran diuji pada state browser yang sama oleh suite Playwright.
- Petugas/antrean tidak termasuk tangkapan dan metrik ini (milik alur Petugas).
