# QA V4 — 3 Desember 2026

> **Pembaruan 4 Desember 2026.** Rujukan peran, rute staf dan hasil uji di bawah mencatat versi sebelum migrasi. Untuk keputusan akses aktif dan bukti yang masih perlu dikumpulkan, gunakan [panduan Pelapor + Petugas](DUA-PERAN.md).

## Pemeriksaan aktual
| Command / pemeriksaan | Hasil |
|---|---|
| `npm run build` | PASS: TypeScript + Vite, 1.654 module; JS 396,02 kB (gzip 118,59 kB), CSS 75,06 kB (gzip 15,37 kB) |
| `npm test` | PASS: 12 tests, 2 files |
| `npm run format:check` | PASS |
| `npm run test:e2e -- --list` | 32 tests ditemukan dalam 7 file; ini bukan hasil eksekusi browser |
| `npm run test:e2e -- tests/v4-workspace.spec.ts` | BLOCKED: webServer tidak dapat dimulai, exit 1 |
| `npm run dev` | BLOCKED: listen EPERM 0.0.0.0:5187 |
| Chromium membaca file preview | BLOCKED: sandbox_host_linux.cc Operation not permitted |
| `node scripts/pack-preview.mjs` | PASS: HTML mandiri, bundle dan 4 font inline |

Unit mencakup validasi narasi/foto, consent/transkrip, pelengkapan tidak menimpa cerita, status, penutupan, scope peran/tenant, penugasan, penahanan agregat termasuk complementary suppression, dukungan/versi sumber, request cancelled, dan 12 fixture unik.

## Batas bukti
Tidak ada browser test V4 yang dinyatakan pass. Tidak ada screenshot V4 yang berhasil diambil. Screenshot dan laporan performa lama yang ada dalam docs adalah artefak versi sebelumnya; bukan bukti V4. Preview HTML telah dikemas dan diperiksa secara statis, tetapi runtime file:// belum terverifikasi oleh browser pada lingkungan ini. Tidak ada sertifikasi WCAG atau pengukuran performa interaksi baru.

## Pemeriksaan yang perlu dijalankan di komputer pengguna
1. `npm run dev`, kemudian `npm run test:e2e` di terminal lain.
2. Coba persona, chat → review → submit → lock → recovery.
3. Dalam tab sama, buka ruang petugas; review B → minta kelengkapan → portal pelapor → jawab → petugas → tindak lanjut → tutup.
4. Supervisor → penugasan ke Raka → ganti petugas → pastikan kasus tidak lagi ada di antrean Nadia.
5. Review F-002 tertahan; tolak, susun ulang dari sumber, berikan alasan, terima internal. Versi baru mengharuskan review ulang.
6. Intelijen → kelompok kecil: tidak ada grafik/tabel rincian. Admin teknis → nonaktifkan P2, lalu supervisor → modul nonaktif.
7. Periksa 320/390/768/1280/1440/1920 px, keyboard, zoom 200%, reduced motion, modal dan quick exit.

Jangan menggunakan data nyata. Demo merupakan frontend in-memory; otorisasi server, model AI dan alur pengiriman ke lembaga belum tersedia.
