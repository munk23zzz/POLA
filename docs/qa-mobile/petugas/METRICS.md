# Metrik QA — Petugas mobile-first

Diukur pada Chromium headless melalui loopback `http://127.0.0.1:5187`, viewport 390×844 kecuali disebut lain. Angka diambil dari `getBoundingClientRect()` dan `documentElement.scrollWidth/scrollHeight`.

## Antrean: sebelum vs sesudah

| Metrik | Sebelum | Sesudah |
|---|---|---|
| `scrollWidth` dokumen @390 | 390 | 390 |
| `scrollHeight` dokumen @390 | 1652 | 1525 |
| Awal panel antrean | y 571 | y 285 (ringkasan status) |
| Baris/kartu pertama | y 861–957 | y 413–563 |
| Status pertama terlihat | Tidak (di bawah 844) | y 426–451 |
| Penanggung jawab terlihat | Tidak | y 508–532 |
| Tombol **Tinjau** | y 887 (tidak terlihat) | y 506–550, tinggi 44 |
| Tabel | `clientWidth 356`, `scrollWidth 757` | Disembunyikan; kartu `display:block` |
| Gulir horizontal halaman | 0, tetapi tabel bergeser 401 px | 0; tidak ada wadah bergeser |
| Desktop 1440×900 | Tabel 6 baris; `scrollHeight 1308` | Tabel 6 baris; `scrollHeight 1308` (tidak berubah) |

Kesimpulan: satu aduan lengkap dengan status, pemilik, dan tindakan kini berada **di atas fold** pada 390×844, tanpa menggeser tabel ke samping.

## Matriks lebar — kartu pertama

| Viewport | Jenis | Kartu atas–bawah | Aksi atas–bawah | Overflow X | Hasil |
|---|---|---|---|---|---|
| 320×568 | ponsel kecil | 415–565 | 508–552 | 0 | Lulus; aksi 16 px di atas batas bawah |
| 360×800 | ponsel | 413–563 | 506–550 | 0 | Lulus |
| 390×844 | acuan | 413–563 | 506–550 | 0 | Lulus |
| 430×932 | ponsel besar | 413–563 | 506–550 | 0 | Lulus |
| 844×390 | landscape | 217–336 | 282–326 | 0 | Lulus; ringkasan status & judul dipadatkan |
| 768×900 | tablet | 706–856 | 799–843 | 0 | Lulus; kartu, bukan tabel |
| 1440×900 | desktop | — | — | 0 | Lulus; tabel 6 baris |
| 720×450 | padanan 1440 @200% | 217–336 | 282–326 | 0 | Lulus |

## Target sentuh

| Kontrol | Ukuran |
|---|---|
| Tombol menu / Akhiri sesi | 44 px tinggi |
| Tautan drawer | 48 px tinggi |
| Tombol **Tinjau** (kartu) | 88×44 px |
| Tab rute detail (5 tautan) | 44 px tinggi |
| Tab bagian (Ringkasan/Lampiran/Pelengkapan/Riwayat) | 44 px tinggi |
| Saringan status | 44 px tinggi |
| Logo Petugas (tautan) | 44 px tinggi |
| Input cari | 44 px |

Tidak ada kontrol interaktif di bawah 44×44 pada antrean 390 setelah perbaikan logo; sebelumnya logo 28 px.

## Fokus dan keyboard

- Drawer: Enter pada **Menu ruang kerja** membuka drawer, fokus berpindah ke **Antrean aduan**; urutan Tab: Antrean → Penugasan → Perlu perhatian → Intelijen → Review temuan → Jejak aktivitas → Pedoman & SOP → Buka portal pelapor → kembali ke Antrean. Escape menutup drawer, fokus kembali ke tombol menu, `aria-expanded=false`, `body.style.overflow` kosong.
- Outline fokus terukur `3px solid rgb(123, 63, 160)` pada tautan drawer.
- Detail: urutan Tab mencapai `Review aduan → Verifikasi bukti → Analisis kasus → Temuan SYN-001 → Tindak lanjut → Ringkasan → Lampiran → Pelengkapan → Riwayat` sebelum panel tindakan. Semua tab 44 px.
- Dialog tutup: fokus awal pada tombol **Tutup dialog**; Escape menutup dialog dan mengembalikan fokus ke tombol **Simpan status** (`role=dialog` menjadi 0).
- `prefers-reduced-motion: reduce`: `transition-duration` tombol saringan, tombol Tinjau, dan header = `0s`.

## Aksesibilitas otomatis

`@axe-core/playwright` dengan tag `wcag2a`, `wcag2aa`, `wcag21aa`, `wcag22aa`:

- 390×844: antrean, detail, bukti, analisis, penugasan, intelijen, temuan, audit, SOP — **0 pelanggaran**.
- 1440×900: sembilan rute yang sama — **0 pelanggaran**.
- Drawer terbuka, keadaan temuan kosong, dan 404 Petugas — **0 pelanggaran**.

## Perintah verifikasi

| Perintah | Hasil |
|---|---|
| `npm run typecheck` | Lulus |
| `npm test` | 37/37 lulus |
| `POLA_TEST_PORT=15289 npx playwright test tests/staff.spec.ts tests/dua-peran.spec.ts tests/v4-workspace.spec.ts` | 15/15 lulus |
| `POLA_TEST_PORT=15289 npx playwright test tests/desain-awal.spec.ts tests/ux-audit.spec.ts` | 15/16 lulus; 1 gagal di alur publik “Aduan Anda telah diterima” (di luar perubahan Petugas, berbarengan dengan pekerjaan Pelapor) |
| `npx playwright test` penuh | Tidak dapat dimuat: `tests/pola.spec.ts:193` berisi string quotes tidak tertutup dari perubahan lokal berjalan; bukan berkas yang diubah dalam pekerjaan ini |
| `VITE_BASE=/POLA/ npm run build` | Lulus; JS 419,01 kB (gzip 124,07 kB), CSS 172,36 kB (gzip 29,78 kB) |
| Preview build `/POLA/petugas` | HTTP 200, gate 1 tombol, 6 kartu, overflow 0 |
| Deep link `/POLA/petugas/aduan/POLA-2026` | HTTP 200, `h1 = POLA-2026`, overflow 0 |

## Belum diuji / batas

- Keyboard fisik iOS/Android dan safe-area perangkat nyata belum diuji; semua pengujian memakai emulasi Chromium.
- Pembaca layar (VoiceOver/TalkBack/NVDA) belum diuji; axe dan urutan Tab bukan pengganti uji AT.
- Pembesaran teks murni 200% pada ponsel belum diuji. Yang diuji adalah padanan zoom desktop 1440×900 → 720×450.
- Tidak ada klaim sinkronisasi lintas perangkat atau autentikasi produksi.
- Tidak ada commit, push, deploy, atau ekspos LAN.
