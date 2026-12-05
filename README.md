# POLA — Pelapor dan Petugas

Frontend React/TypeScript untuk membuat aduan, melacak status dan menangani kasus. [Panduan dua peran](docs/DUA-PERAN.md) adalah acuan untuk migrasi: lihat peta akses lama/baru, kriteria penerimaan dan lokasi bukti QA. Proposal serta laporan QA sebelumnya bukan bukti perilaku versi ini.

## Jalankan lokal

Gunakan Node 22.12+ pada jalur 22 LTS. Dari folder proyek:

```sh
npm ci
npm run dev
```

- Pelapor: `http://localhost:5187/user` — mulai lewat chat atau formulir, tinjau dan kirim; simpan referensi dan kode untuk melihat status tanpa akun.
- Petugas: `http://localhost:5187/petugas` — pintu masuk internal yang dituju migrasi. Penanggung jawab kasus adalah orang, bukan tingkat akses tambahan.

Gunakan data sintetis saja. Aplikasi ini tidak mengirim aduan ke layanan resmi. Untuk pengujian browser, siapkan Chromium dengan `npx playwright install chromium`, lalu ikuti [urutan verifikasi dan pemeriksaan build](docs/DUA-PERAN.md). Untuk tata visual, lihat [design system](docs/DESIGN-SYSTEM.md).
