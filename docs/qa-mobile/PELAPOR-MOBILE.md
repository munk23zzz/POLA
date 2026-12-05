# Pelapor mobile-first — implementasi dan bukti

Ruang lingkup: portal Pelapor pada `pola-desain-awal` (Vite + React + CSS Modules). Tidak ada perubahan pada berkas Petugas, CSS bersama (`src/shared/styles`), penyimpanan, rute, atau aturan bisnis. Tidak ada commit, push, deploy, atau pembukaan jaringan; pratinjau build hanya di loopback `127.0.0.1:5188`.

## Tiga masalah utama sebelum perubahan

| # | Masalah | Bukti sebelum | Perbaikan |
|---|---|---|---|
| 1 | Shell portal mengunci `#main` setinggi viewport, sementara footer tetap di alur dokumen. Pada halaman panjang, footer dicat di tengah formulir/tinjauan dan menutupi field. | `comparisons/form-before-footer-overlap.png`: footer mulai di y=844 sementara isi formulir mencapai 1606 px. | Di ≤1023 px, `.portal-shell` menjadi flex kolom, `#main` kembali `height:auto`, sidebar menjadi bilah lengket, dan footer mengalir setelah isi. Setelah: `mainBottom = footerTop = 1331,64 px` (`comparisons/form-after-footer-flow.png`). |
| 2 | Kontrol ponsel di bawah 44 px: keluar chat 36 px, saran cepat 40 px, tautan nav 30–40 px, tombol formulir 38–40 px. | `metrics.json` sebelum perbaikan mencatat `Keluar Cepat` 119×36 dan saran 40 px. Di 320 px, label “Keluar Cepat” bahkan berubah menjadi ikon saja. | Semua kontrol utama menjadi 44–48 px pada 320–1023 px. Label “Keluar Cepat” tetap terbaca di 320 px (`comparisons/home-320-before-icon-exit.png` vs `widths/home-320x700.png`). |
| 3 | Di layar pendek 320×700, area pesan chat hanya 38,75 px karena rail, kepala, saran, dan aksi sekunder memakan tinggi. Pesan terakhir tidak terbaca. | `comparisons/chat-320-before-cramped.png`. | Mode ringkas berbasis `visualViewport`: sembunyikan pemberitahuan, aksi sekunder, dan catatan pada layar pendek; sembunyikan saran + nav saat keyboard virtual terbuka. Area pesan menjadi 194 px (`widths/chat-active-320x700.png`). |

Perbandingan chat yang diminta: `comparisons/chat-before.png` (390×844, data sintetis yang sama) dan `comparisons/chat-after.png`; desktop `comparisons/desktop-baseline-chat.png` dan `comparisons/desktop-after-chat.png`. Desktop tidak berubah selain hilangnya alat uji dari build produksi.

## Arah visual

Satu permukaan kertas, satu aksi utama per layar. Pelapor tidak diberi deretan kartu identik: judul halaman memimpin, formulir menjadi satu kartu baca, dan persetujuan tetap berada di akhir urutan baca sebelum “Kirim aduan”. Navigasi ponsel menjadi bilah lengket tunggal (logo, Keluar Cepat, lalu tiga tautan) agar jalan keluar selalu terjangkau tanpa menggandakan navigasi.

## Keputusan per skill

| Skill | Keputusan nyata | Bukti |
|---|---|---|
| `pola-frontend` | Mempertahankan rute, copy, token, dan larangan tautan Petugas di footer; kode pemulihan tetap tersamar; tidak menyentuh berkas staf/CSS bersama. | `form-step1.png`, `receipt.png`, `COVERAGE.md` |
| `frontend-design` | Di ponsel, judul halaman dan kepala kartu tidak lagi mengulang pesan yang sama; rail langkah menjadi tiga pil nomor 44 px dengan nama langkah ada di judul kartu; persetujuan tidak dibuat mengambang. | `form-step1.png`, `review-consent.png` |
| `responsive-design` | Shell mengalir normal di ponsel; tanpa `overflow-x:hidden`; 320/360/390/430/768/1440 tanpa luapan halaman. | `comparisons/form-before-footer-overlap.png` vs `form-after-footer-flow.png`; `COVERAGE.md` |
| `interaction-design` | Mode ringkas mengikuti tinggi `visualViewport`, bukan animasi; tidak ada animasi baru pada aksi keselamatan; `prefers-reduced-motion` tetap dilipat oleh aturan lama. | `chat-keyboard-390x520.png`; tes “reduced motion” lulus |
| `accessibility-engineering` | Target 44 px, fokus terlihat, checkbox 24 px di dalam label, satu `h1` per halaman, axe 0 pelanggaran pada 10 rute/state utama. | `COVERAGE.md`; `metrics.json` |
| `playwright` | Tangkapan, metrik, uji keyboard, tinggi keyboard virtual, dan alur sintetis dijalankan lewat Chromium headless pada build `/POLA/`. | `scripts/qa-mobile-pelapor.mjs`; 66 tes lulus |

## Cakupan

- 26 tangkapan halaman/keadaan di `docs/qa-mobile/pelapor/*.png` (390×844), termasuk formulir tiga langkah, galat, tinjauan, persetujuan, struk berkode tersamar, status “Diterima”, status “Perlu dilengkapi”, lengkapi aduan, bantuan, panduan, sesi berakhir, halaman netral, dan 404.
- Tangkapan tambahan: `chat-keyboard-390x520.png`, `widths/chat-active-320x700.png`, `widths/chat-active-768x1024.png`, `widths/form-320x700.png`, `widths/form-430x932.png`, `widths/form-768x1024.png`, `widths/home-320x700.png`, `widths/form-720x450-zoom200.png`.
- Lampiran A 2×3: `docs/qa-mobile/pelapor/LAMPIRAN-A-PELAPOR-2x3.png`.
- Tabel rute, metrik, dan status: `docs/qa-mobile/pelapor/COVERAGE.md`.

## Hasil verifikasi

```text
npm run typecheck                  lulus
npm test                           37/37 lulus
npx playwright test                66/66 lulus
VITE_BASE=/POLA/ npm run build     lulus (JS 419,09 kB / gzip 124,14 kB)
```

- Build lokal `/POLA/` dibuka lewat loopback `127.0.0.1:5188`; aset memakai `/POLA/assets/...`, rute dalam `/POLA/user/...` merespons 200.
- Axe dengan tag WCAG 2.0/2.1/2.2 AA: 0 pelanggaran pada beranda, gerbang chat, chat aktif, formulir, riwayat, bantuan, panduan, sesi berakhir, halaman netral, dan 404 di 390 px.
- Keyboard: Escape menutup menu dan mengembalikan fokus ke “Menu”; pada formulir, fokus berpindah ke judul langkah setelah “Lanjut”; dialog “Akhiri percakapan” mengembalikan fokus ke pemicunya; tab pelacakan memakai panah/Home/End.
- Keyboard virtual: pada 390×520, kolom tulis (44 px), lampiran (44 px), dan “Kirim pesan” tetap terlihat; saran/nav dilipat.
- Pembesaran teks 200%: tes Playwright 390 px dan 1440 px lulus; CTA membesar, tetap 44 px, dan dapat difokus. Zoom halaman 200% (720×450) juga tanpa luapan horizontal.
- Tidak ada error konsol atau `pageerror` pada 37 tangkapan/48 pengukuran.

## Belum diuji / batas

- Keyboard fisik iOS/Android dan pembaca layar nyata belum diuji; bukti keyboard berasal dari Chromium headless dan simulasi tinggi visual viewport.
- Tidak ada klaim sinkronisasi lintas perangkat; alur lintas peran diuji pada state browser yang sama oleh suite Playwright.
- Tangkapan status memakai fixture sintetis `POLA-2026`; struk memakai referensi sintetis yang dihasilkan alur dan kode selalu tersamar.
- Label timeline “Aduan demo diterima” berasal dari `src/entities/complaint/model/transitions.ts` dan fixture bersama, bukan berkas UI Pelapor. Teks itu belum diubah karena berada di luar kepemilikan berkas tugas ini; perlu pass copy lintas peran agar public copy bebas kata demo.
