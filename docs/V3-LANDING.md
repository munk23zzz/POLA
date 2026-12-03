# Landing v3 — hero editorial, proses bergaris, bukti jujur, footer penutup

Pass ini hanya menyentuh beranda dan footer situs. Token, tema, Primitives, dan
Motion tidak diubah; tidak ada warna atau gradasi baru di luar token.

## 1. Sebelum → sesudah

| Aspek | Sebelum (`git show HEAD`) | Sesudah |
|---|---|---|
| Komposisi hero | `grid-template-columns: 42% 58%` — ilustrasi tumpukan kertas di kiri, teks di kanan (`HomePage.module.css:38`) | `grid-template-columns: minmax(0,5fr) minmax(0,7fr)` — teks 5 kolom di kiri, panggung composer 7 kolom di kanan (`HomePage.module.css:95`) |
| Judul | `clamp(44px, 4.9vw, 76px)`, line-height 0.99 (`:74`) | `clamp(44px, 5vw, 80px)`, line-height 1.02, tracking −0.02em (`:114`); satu frasa italic bergradasi tetap "ceritamu." |
| Subjudul | 16.5px (`:93`) | 17.5px / 1.62, maks 46ch (`:130`) |
| Ornamen | tumpukan 3 kartu kertas, orbit, blob lavender; kartu tumpukan berbayang | garis kolom 1px dengan finial tiga bar (wordmark) di ujung atas dan satu titik di ujung bawah; tidak ada kartu dekoratif (`HomePage.module.css:155-177, 732-775`; `HomePage.tsx:46-51`) |
| Permukaan mengambang | 3 kartu kertas + tag pil putih + kartu composer | hanya kartu composer (putih, `--hairline`, `--shadow-3`) — `HomePage.module.css:179-188` |
| CTA | pil tinta di dalam kartu; tidak ada tautan tenang di kolom teks | pil tinta "Mulai bercerita" tetap di kartu + tautan tenang bergaris "Baca cara melapor" (`HomePage.tsx:40-43`, `HomePage.module.css:138-153`) |
| Proses | baris 4 kolom (`1.15fr 1fr 1fr 1.1fr`), tanpa garis penghubung, nomor 19px (`:380-413`) | rail 3 kolom dengan garis 1px yang menembus nomor (nomor diberi latar `--paper` agar garis putus rapi), nomor italic serif 28px `--accent` (`HomePage.module.css:344-448`) |
| Bukti/kepercayaan | tidak ada | seksi baru `--paper-deep`: batas layanan, kendali pengguna, manusia yang memutuskan; tanpa angka dampak (`HomePage.tsx:174-214`, `HomePage.module.css:451-492`) |
| Footer | satu baris flex 11px, dua tautan, maks 1200px (`UserFooter.module.css` lama 1-13) | pita `--paper-deep` penuh: wordmark tiga bar, tiga kolom nav, baris meta prototipe/data sintetis (`UserLayout.tsx:76-119`, `UserFooter.module.css:4-145`) |
| Gerak masuk | `pola-rise` 520ms/420ms, stagger 60ms, opacity 0→1 (`HomePage.module.css:439-457`) | satu koreografi `landing-rise` 480ms, stagger 70ms, hanya `transform` (`:500-529`) |
| Desktop | `body:has(.home){overflow:hidden}` + footer disembunyikan; seksi baru akan terpotong | beranda boleh menggulir (`body:has(.home.home-v3){overflow-y:auto}`), footer ditampilkan kembali khusus beranda (`HomePage.module.css:776-780`, `UserFooter.module.css:147-152`) |

## 2. Struktur baru

`src/features/reporting/pages/HomePage.tsx`

- `:12` `<section class="landing-hero">` — strip meta (3 bar + "Portal pelapor perempuan & anak"), grid 5/7, kaki hero.
- `:27` `hero-split`; `:29` kolom teks; `:34` H1 dengan satu `<em>`; `:40` tautan tenang; `:45` panggung composer.
- `:46` `rule-mark` — tiga bar kecil yang duduk di atas garis kolom.
- `:54` form composer: id `initial-story`, label sr-only, placeholder, hint "Asisten AI · Simulasi demo", pil "Mulai bercerita" — teks, `aria`, dan `role` tidak berubah.
- `:80-108` catatan sesi + tiga aksi tenang ("Coba cerita demo", "Isi formulir aduan", "Buka aduan sebelumnya").
- `:112` kaki hero: "Setiap cerita layak mendapat ruang." + "Kendali tetap di tangan Anda".
- `:128` seksi proses; `:146` `<ol class="process-rail">` dengan nomor `aria-hidden`.
- `:174` seksi bukti; `:186` `<dl>` tiga istilah: Batas layanan, Kendali ada di Anda, Manusia yang memutuskan. Satu paragraf aside menyatakan halaman ini sengaja tidak memuat angka dampak.

Tidak ada teks lama yang dihapus. Kalimat baru: tautan "Baca cara melapor",
aside proses ("Setiap langkah bisa Anda ulangi atau hentikan…"), seluruh isi
seksi bukti, dan catatan footer.

## 3. Detail yang menentukan

**Garis kolom hero.** Di ≥1024 kolom kanan diberi `border-left: 1px solid
var(--hairline)`; finial tiga bar menutup ujung atas garis (`rule-mark`,
`HomePage.module.css:162-177, 746-775`) dan titik 5px menutup ujung bawah
(`hero-stage::after`, `:166-177`). Garis ini menggantikan ilustrasi; ia
memisahkan teks dan composer tanpa menambah permukaan.

**Nomor proses.** Nomor italic serif 28px berlatarkan `--paper` sehingga garis
1px tampak masuk-keluar di balik angka (`HomePage.module.css:420-433`). Di ≤820
rail berubah vertikal: garis di kiri, titik 9px per langkah, nomor 21px
(`:596-660`).

**Bukti, bukan pemasaran.** Tiga kolom dipisah garis 1px dan satu garis atas;
tidak ada kartu, bayangan, atau angka. Isinya menyebut prototipe, layanan
darurat 112, batas AI, dan bahwa petugas manusia yang memutuskan.

**Footer.** Grid `1.7fr + 3×1fr`, wordmark Inter 800 dengan tiga bar seperti
header, tiga nav berlabel unik (Mulai / Pelajari / Peninjau), lalu baris meta
"Prototipe. Data sintetis. Bukan layanan darurat." + "Demo kompetisi, 2026."
(`UserFooter.module.css:4-145`). Di ≤900 wordmark menjadi baris penuh; di ≤560
dua kolom tautan dengan target 42px.

## 4. Gerak

- Satu koreografi: `landing-rise` 480ms `--ease-enter`, stagger 70ms untuk
  eyebrow → H1 → subjudul → tautan → panggung → kaki hero (`HomePage.module.css:500-529`).
- **Hanya `transform`.** Opasitas tidak pernah diturunkan; ini menyimpang dari
  catatan riset (`opacity 0→1`) dengan alasan terukur: axe `wcag143` membaca
  teks yang sedang memudar sebagai kontras 1.29:1. Referensi Family juga
  memperingatkan konten yang sempat pudar. Tidak ada konten yang hilang.
- Hover kartu: `translateY(-2px)` 160ms, hanya `(hover:hover) and (pointer:fine)`,
  dimatikan saat `:focus-within` (`:531-546`).
- `prefers-reduced-motion: reduce` mematikan animasi dan transform hover
  (`:548-561`); `html[data-reduce-motion="true"]` sudah mematikan semuanya di
  `tokens.css`. Diverifikasi: `document.getAnimations().length === 0`.
- Tidak ada parallax, autoplay, shimmer, atau animasi scroll.

## 5. Verifikasi

| Perintah | Hasil |
|---|---|
| `npm run typecheck` | exit 0 |
| `npm run build` | exit 0 — CSS 100.42 kB (18.93 kB gzip), JS 399.42 kB (119.44 kB gzip), diukur di salinan terisolasi (§6) |
| `npm test` | 12/12 lulus (2 berkas) |
| `npm run test:e2e` | **29 lulus / 3 gagal** di salinan terisolasi — identik dengan baseline (§6) |

Pemeriksaan langsung (Playwright, dev server 5196, `scripts/v3-landing-shots.mjs`):

- `scrollWidth == clientWidth` di 320, 360, 375, 390, 768, 1024, 1280, 1440,
  1920. Tidak ada overflow horizontal.
- `document.getAnimations().length == 0` saat `prefers-reduced-motion: reduce`;
  opasitas H1 tetap 1.
- Hanya satu elemen bergradasi di halaman: `.hero-em` (frasa hero).
- Hover composer terukur `matrix(1, 0, 0, 1, 0, -2)`.
- axe (`wcag2a`, `wcag2aa`, `wcag21aa`, `wcag22aa`) di beranda 1440 dan 390:
  0 violation.
- Footer beranda terlihat di semua lebar (display `block`), termasuk 1440/1024
  yang sebelumnya disembunyikan shell desktop.

## 6. e2e: 29/3, sama dengan baseline

Baseline diukur sebelum pass ini: **29 lulus / 3 gagal** (`pola.spec:145` dialog
keluar, `staff.spec:105` nav admin mobile, `v4-workspace.spec:7` label "Aduan").

Selama pass ini berkas di luar kepemilikan landing diubah paralel
(`AdminWorkspace.module.css`, `Workspace.module.css`, `ChatPage.*`,
`ReportFormPage.tsx`, `Reporting.module.css`), sehingga run di working tree
bersama tidak bisa dipakai membandingkan. Untuk mengukur ulang dengan adil:

1. Salin working tree ke `/tmp/pola-landing-check` tanpa `node_modules`, lalu tautkan `node_modules` dari repo asal.
2. Kembalikan delapan berkas di luar kepemilikan itu ke `HEAD`, sisakan
   perubahan landing + token/theme/Primitives dari parent.
3. Jalankan e2e di port 5197 (`playwright.config.ts` salinan).

Hasil: **29 lulus / 3 gagal**, dengan tiga kegagalan yang sama seperti baseline —
tidak ada tes yang berubah dari lulus menjadi gagal. Tes yang menyentuh landing:
`desktop-layout` 1280/1440/1920 lulus, `proposal.spec` (termasuk cek overflow
390/768/1366/1920) lulus, `motion.spec` lulus, `staff.spec:135` lulus.

Di working tree bersama, run terakhir sebelum pass selesai hanya 6 lulus / 26
gagal karena halaman masuk admin, formulir, dan chat sedang setengah diubah
(mis. `getByLabel("Pilih peran demo")` tidak lagi berlabel, ringkasan galat
formulir merender teks yang sama dua kali). Itu bukan efek landing dan akan
hilang saat pekerjaan paralel selesai.

Satu regresi landing yang sempat muncul dan sudah diperbaiki: tautan footer
"Ruang petugas demo" cocok dengan pencarian `getByRole("link", { name:
"Petugas demo" })` di `staff.spec:135`; tautan dikembalikan ke "Coba ruang
petugas". Kelas `.step-rail` juga sempat bertabrakan dengan rail formulir
(`ReportFormPage` memakai nama yang sama) dan diganti menjadi `.process-rail`.

## 7. Tangkapan layar

`docs/refs/v3/landing/` — diambil dengan `scripts/v3-landing-shots.mjs`
(`POLA_URL=http://127.0.0.1:5196 PREFIX=after`), reduced-motion aktif agar tidak
menangkap animasi di tengah jalan.

- `before-1440.png`, `before-1024.png`, `before-390.png`, `before-320.png`
  (viewport, kode sebelum pass) + `-full` (dengan batas gulir dilepas).
- `after-1440.png`, `after-1024.png`, `after-390.png`, `after-320.png`
  (viewport) dan `after-*-full.png` (halaman penuh).
- `section-hero.png`, `section-process.png`, `section-trust.png`,
  `section-footer.png`, `section-mobile320.png` — potongan elemen untuk
  pemeriksaan detail.

## 8. Batas yang diketahui

- Di ≥1024 beranda kini menggulir (satu-satunya halaman user yang begitu).
  Header ikut tergulir; tombol Keluar Cepat tetap ada di atas halaman, tetapi
  tidak lagi menempel saat menggulir. Membuat header sticky berarti menyentuh
  `UserHeader.module.css` di luar lingkup pass ini.
- `desktop-layout.spec` memeriksa `scrollHeight <= innerHeight` tepat setelah
  `goto("/")`, saat React belum merender beranda; asersi itu kosong untuk
  beranda. Kalau tes diperketat nanti, kontrak "tanpa gulir" harus diganti
  menjadi "tanpa gulir horizontal" untuk beranda.
- Proses dan bukti tidak dianimasikan saat masuk viewport — sengaja, agar hanya
  ada satu koreografi per halaman.
