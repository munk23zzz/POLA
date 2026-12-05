# Verifikasi migrasi dua peran — 4 Desember 2026

Pada worktree gabungan: typecheck lulus, 37/37 unit dan 49/49 tes Playwright lulus. Build `VITE_BASE=/POLA/ npm run build` dan `git diff --check` lulus. Chromium membuka langsung `/POLA/petugas/aduan/POLA-2026-B?cek=1#narasi` pada dist yang disajikan lokal dengan fallback SPA. Setelah masuk, judul kasus sesuai dan URL tetap utuh.

Handoff teruji dengan referensi aduan sintetis yang sama, dalam satu tab: permintaan kelengkapan, jawaban, pembaruan publik, dan catatan internal yang tidak terlihat oleh Pelapor. Tab baru teruji sebagai gerbang sesi terpisah. Tidak membuktikan sinkronisasi antarperangkat, autentikasi server, keamanan produksi, atau hasil uji pengguna nyata. Bukti viewport desktop dan mobile: `screens/petugas-gate-{1440,390}.png` dan `screens/petugas-kasus-{1440,390}.png`. Lampiran eksternal terdahulu tidak ditimpa. Tidak ada commit, push, atau deploy.
