# Status tema terpadu (pass kedua, 3 Des 2026)

Ringkasan singkat; rincian per berkas ada di `docs/THEME-PASS.md`.

- Token semantik (warna, permukaan, border, radius, bayangan) ada di `src/shared/styles/tokens.css`; lapisan kanvas + tipografi di `src/shared/styles/theme.css`.
- 244 warna hardcoded dimigrasikan ke token di 12 modul CSS; sisa hex hanya bayangan beralfa.
- Semua halaman user dan admin kini di kanvas `--paper`; putih hanya untuk kartu/panel.
- Satu sistem kontrol: field putih 44px radius 10, primer pil tinta, sekunder putih bergaris, satu cincin fokus `--info`.
- Chat: gelembung asisten putih, gelembung pengguna tinta, avatar plum, composer kartu sticky.
- Formulir: rel langkah di kertas, kartu 760px, field ≤72ch, luapan 375px (521 → 375) hilang.
- Admin: KPI, tabel, panel detail, dan pil status memakai bahasa kartu/garis yang sama; angka tabular.
- Verifikasi: typecheck 0, build 0, unit 12/12, e2e 29 lulus / 3 gagal (ketiganya kontrak tes lama, bukan regresi tema; tanpa kegagalan baru).
- Tanpa overflow horizontal di 320/375/390/768/1024/1440 untuk 8 rute user + admin.
