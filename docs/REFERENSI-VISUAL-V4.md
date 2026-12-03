# Referensi visual & arah upgrade POLA V4

Riset tanggal 3 Desember 2026. Semua situs di bawah saya buka sendiri di browser dan tangkap layarnya; bukti ada di `docs/refs/`. Yang tidak bisa saya buka saya sebut jujur, bukan dikutip dari ingatan.

## 1. Diagnosis baseline (`docs/refs/baseline-home-1440.png`)

Lima kelemahan konkret, bukan selera:

1. **Satu suara tipografi.** Seluruh halaman Inter, H1 54px dengan tracking −2.2px. Tidak ada kontras display-vs-UI, jadi hero terasa seperti judul dashboard, bukan pembuka editorial.
2. **Ilustrasi tenggelam.** Kertas lavender `#f0ebf8` di atas putih; rasio kontras ornamen ~1.1:1 sehingga terbaca sebagai area kosong, bukan cerita visual.
3. **Tidak ada warna aksen yang bekerja.** Navy `#173b65` dipakai untuk semua hal; maroon `#8b3046` hanya di tombol keluar. Akibatnya CTA dan peringatan tidak punya bahasa warna yang berbeda.
4. **Permukaan datar.** Kartu memakai border 1px + satu shadow tipis; tidak ada lapisan (paper, hairline, grain) sehingga halaman terasa "wireframe yang diwarnai".
5. **Motion hanya feedback.** Token 160/200/250ms ada, tapi tidak ada reveal, tidak ada transisi komposisi, tidak ada ritme scroll. Halaman terasa diam bukan karena tenang, tapi karena belum dirancang.

Kekuatan yang harus dipertahankan: bahasa Indonesia yang manusiawi, safe exit selalu terlihat, label prototipe/data sintetis, dan whitespace yang tidak panik.

## 2. Referensi yang saya verifikasi

| # | Sumber | Yang dipelajari | Dipakai untuk POLA | Batas |
|---|---|---|---|---|
| 1 | [motion.dev](https://motion.dev/) · `motion.png` | Dokumentasi Motion: spring, `AnimatePresence`, `useReducedMotion`, transisi layout | Resep reveal hero, dialog/drawer, dan jalur reduced-motion | Library besar; POLA cukup CSS + satu paket `motion` bila perlu |
| 2 | [godly.website](https://godly.website/) · `godly.png` | Galeri: tipografi besar, monokrom + satu aksen, grid kartu asimetris | Komposisi hero asimetris 5/7 dan kartu bertingkat | Estetika galeri gelap tidak cocok untuk layanan sensitif |
| 3 | [ui.aceternity.com](https://ui.aceternity.com/) · `aceternity.png` | Katalog teknik: spotlight, aurora, text-generate, bento | Hanya *satu* teknik halus (spotlight sangat rendah opasitas) | Neon/gelap, animasi berlebih → tolak |
| 4 | [magicui.design](https://magicui.design/) · `magicui.png` | Komponen animasi siap pakai, marquee, shimmer | Ide border-beam untuk kartu status aktif (dibatasi 1 elemen) | Shimmer terus-menerus dilarang di portal |
| 5 | [stripe.com](https://stripe.com/) · `stripe.png` | H1 besar dengan satu frasa bergradasi, hairline grid, tombol tenang | Gradasi halus pada satu kata kunci hero; garis rambut 1px | Gradasi pelangi terlalu ramai → turunkan ke navy→maroon |
| 6 | [headspace.com](https://www.headspace.com/) · `headspace.png` | Bentuk 2D sederhana, gradasi hangat, tanpa foto, tipografi tebal | Bahasa bentuk "kertas & lingkaran" untuk portal pelapor | Warna jenuh tinggi; POLA perlu versi desaturasi |
| 7 | [nhs.uk](https://www.nhs.uk/) · `nhs.png` | Layanan kesehatan: tenang, teks besar, navigasi jelas | Skala teks portal dan nada microcopy | Tidak ada motion; POLA menambah feedback halus |
| 8 | [design-system.service.gov.uk](https://design-system.service.gov.uk/) · `govuk.png` | Disiplin form, error summary, exit this page | Struktur form izin/klarifikasi dan error ringkas | Bukan referensi visual "cantik"; dipakai untuk kejelasan |
| 9 | [fonts.google.com/specimen/Instrument+Serif](https://fonts.google.com/specimen/Instrument+Serif) · `instrument.png` | Display serif kontras tinggi + italic, lisensi OFL | Font display hero/landing (satu keluarga, satu italic) | Hanya untuk display ≥32px, bukan UI |
| 10 | [fontshare.com/fonts/satoshi](https://www.fontshare.com/fonts/satoshi) · `satoshi.png` | Alternatif sans geometris, 10 style, variabel | Kandidat bila Inter ingin diganti | Halaman menyebut **Closed Source** (gratis pakai, bukan open source) → tidak dipakai |
| 11 | [awwwards.com/websites/typography](https://www.awwwards.com/websites/typography/) · `awwwards-type.png` | Contoh tipografi web award-winning: skala ekstrem, tracking rapat | Kalibrasi skala hero 64–88px desktop | Banyak yang mengorbankan keterbacaan |

Tidak bisa diverifikasi: **land-book.com** menampilkan dinding verifikasi Cloudflare, jadi tidak saya jadikan rujukan. `linear.app` memuat kanvas WebGL yang kosong di tangkapan headless — pelajarannya (border tipis, teks rapat, satu aksen) saya pakai dari pengetahuan produk, bukan dari bukti tangkapan layar, jadi tidak saya masukkan tabel.

## 3. Arah: “Quiet Confidence v2”

Tiga ekspresi, satu sistem. Landing editorial, portal hangat, workspace presisi.

**Tipografi.** Dua keluarga, tidak lebih:
- Display: **Instrument Serif** (OFL, self-host `woff2`) — hanya H1/H2 landing + angka besar. Italic untuk satu frasa penekanan.
- UI: **Inter** yang sudah ada — semua portal, form, tabel, tombol. Angka tabular di tabel dan KPI.

Skala: hero `clamp(44px, 5.6vw, 84px)` line-height 1.02 tracking −0.02em; H2 `clamp(26px, 2.6vw, 40px)`; body portal 16–17px / 1.65; workspace 14–15px / 1.5; label 12–13px uppercase tracking 0.08em.

**Warna.** Pertahankan navy sebagai tinta; tambah kertas hangat dan satu aksen. Rasio kontras diukur sendiri terhadap `#FAF8F3`:

| Token | Nilai | Kontras | Pemakaian |
|---|---|---|---|
| `--ink` | `#173B65` | 10.7:1 | teks utama, hero |
| `--ink-soft` | `#52667F` | 5.55:1 | teks sekunder (lolos AA) |
| `--maroon` | `#8B3046` | 7.58:1 | aksen CTA kedua, underline, penanda risiko |
| `--teal` | `#0F5F5A` | 7.05:1 | status aman/berhasil alternatif |
| `--gold` | `#C9A227` | 2.28:1 | **dekoratif saja**, tidak untuk teks |
| `--paper` | `#FAF8F3` | — | kanvas landing/portal |
| `--paper-deep` | `#F1EDE3` | — | section selang-seling, kartu |
| `--hairline` | `#E2DDD2` | — | garis 1px |

**Bentuk & tekstur.** Radius: field 10px, kartu 16px, panel 22px, pil penuh. Bayangan berlapis dua (0 1px 2px rgba(23,59,101,.06), 0 18px 44px rgba(23,59,101,.07)). Motif: titik 1px grid 22px pada opasitas 5% + garis pola turunan wordmark (tiga bar) sebagai ornamen sudut. Tidak ada blob acak.

**Ikon.** Lucide, stroke 1.75, ukuran 16/20/24, selalu berlabel.

## 4. Motion spec

| Peran | Durasi | Easing | Perubahan |
|---|---|---|---|
| tekan | 120ms | `cubic-bezier(.2,.8,.2,1)` | scale .985 |
| hover | 160ms | sama | translateY(−2px), border→`--ink-soft` |
| reveal masuk | 420ms | `cubic-bezier(.22,.61,.36,1)` | opacity 0→1, translateY 14px, stagger 70ms, maks 6 item |
| dialog | 220ms | ease-out | opacity + scale .98→1 |
| status berubah | 200ms | ease-out | warna + `aria-live="polite"` |
| garis pola hero | 900ms sekali | ease-in-out | `stroke-dashoffset` 1→0 |

Aturan: `prefers-reduced-motion` dan `html[data-reduce-motion="true"]` mematikan semua di atas (sudah ada di `tokens.css`). Tidak ada parallax, scroll-hijack, autoplay, confetti, atau shimmer berulang. Safe exit tidak pernah dianimasikan.

## 5. Rencana perubahan per file

| File | Perubahan |
|---|---|
| `src/shared/styles/tokens.css` | token warna/radius/motion baru; `--paper`, `--hairline`, `--maroon`, `--gold`, skala spasi |
| `src/shared/styles/typography.css` | `@font-face` Instrument Serif (2 file: regular + italic), `text-wrap: balance` untuk H1/H2 |
| `src/shared/styles/Motion.module.css` | kelas `reveal`, `reveal-ready`, `lift`, `press`; media query reduced-motion |
| `src/features/reporting/pages/HomePage.module.css` | hero 5/7, kertas hangat, motif titik, gradasi satu frasa, kartu composer berlapis, baris 01–03 jadi rail vertikal |
| `src/features/reporting/pages/HomePage.tsx` | bungkus hero dengan `data-reveal` (tanpa mengubah teks/atribut a11y), tambah ornamen SVG inline |
| `src/features/reporting/pages/ChatPage.module.css` | bubble asisten di atas kertas, bubble pengguna navy, avatar lingkaran, composer sticky dengan hairline |
| `src/features/reporting/styles/Reporting.module.css` | form: label 13px uppercase, helper 14px, error ringkas, tombol setinggi 44px |
| `src/features/case-management/styles/AdminWorkspace.module.css` | tabel 14px tabular, header sticky, badge risiko dengan teks+ikon (bukan warna saja) |
| `docs/DESIGN-POLA.md`, `docs/DESIGN-SYSTEM.md` | catat keputusan ini + rasio kontras |

## 6. Anti-pattern yang dilarang

Parallax berat, scroll snapping paksa, custom cursor, video autoplay, teks gradasi di paragraf, lebih dari satu animasi bersamaan di layar, shimmer berulang di portal, illustrasi 3D acak, dark mode paksa, animasi pada tombol keluar aman, dan angka "statistik dampak" yang tidak punya sumber.

## 7. Verifikasi setelah implementasi

`npm run typecheck`, `npm run build`, `npm test`, `npm run test:e2e` (Playwright + axe sudah terpasang), lalu tangkapan 1440/1024/390 untuk landing, chat, form, workspace; cek `prefers-reduced-motion` dan keyboard-only. Klaim "lebih cantik" tidak sah tanpa tangkapan sebelum/sesudah di folder yang sama.

## 8. Status implementasi (3 Des 2026, pass pertama)

Sudah diterapkan dan diverifikasi di browser:

- `tokens.css`: token `--paper`, `--paper-deep`, `--hairline`, `--accent`, `--safe`, `--gold`, `--display`, radius, dan `--shadow-card`.
- `typography.css`: Instrument Serif self-host 4 berkas woff2 (56 KB total) + lisensi OFL di `public/fonts/`.
- `HomePage.module.css`: hero serif `clamp(44px,4.9vw,76px)`, frasa "ceritamu." italic bergradasi navy→maroon, kanvas kertas `#faf8f3`, kartu composer berlapis, angka proses jadi italic serif maroon, motif titik 7%.
- `HomePage.tsx`: satu `<em>` untuk frasa bergradasi; tidak ada teks atau atribut a11y yang berubah.
- Motion: reveal 420–520ms dengan stagger 60ms; `prefers-reduced-motion` dan `html[data-reduce-motion="true"]` mematikan animasi (diverifikasi: `animationName: none`).
- **Perbaikan reflow yang ditemukan saat kerja ini** (bukan bagian dari riset): halaman beranda melebar 650 px pada viewport 390 px dan header 325 px pada 320 px. Sekarang `scrollWidth == clientWidth` di 320/360/390/1024/1440.

Belum dikerjakan: chat, form, workspace, dan halaman admin masih memakai warna/tipe lama. Reflow `/user/lapor/formulir` **masih bocor** di 375 px (`.form-navigation` flex `nowrap` di dalam grid tiga-modul, melebar ke 522 px) — perlu perbaikan layout, bukan sekadar warna.

Status tes setelah perubahan: `typecheck` 0, `build` 0, unit 12/12 lulus. `test:e2e` **gagal 9 dari 32** — dan ini sudah gagal sebelum perubahan: dengan kode asli (backup `pola-src-backup-20261203-1728.tgz`) hasilnya 10 gagal, termasuk `desktop-layout` (kontrak "tanpa scroll" di 720p yang tidak lagi cocok dengan dua seksi beranda), `ux-audit` (overflow formulir 375 px), `staff`, dan `v4-workspace` (selector "Penanggung jawab" → "Raka"). Jangan menyebut e2e hijau sampai tes itu diperbaiki.
