# Laporan Audit Menyeluruh — POLA Frontend V4

**Tanggal audit:** 3 Desember 2026
**Objek:** `/home/munk/Downloads/POLA-FRONTEND-V4/pola` (Vite 6 + React 19 + CSS Modules)
**Metode:** build produksi (`vite build`) dari commit `44901fd` (3 Des 2026 22:48 WIB) disajikan lewat `vite preview` pada `127.0.0.1:5199`; diuji dengan Chromium 1255 / Playwright 1.50, axe-core 4.14.1.
**Sifat pengukuran:** lab (localhost, tanpa throttling jaringan), bukan field data/RUM.

> **Pernyataan cakupan.** Audit ini menguji **seluruh 29 pola rute** di `src/app/router.tsx` sebagai **34 keadaan rute konkret** (termasuk varian sesi aktif, 403, gate, dan 404), pada **5 lebar** (1440, 1024, 768, 390, 320) = **170 sel**. Setiap sel diukur `scrollWidth` vs `clientWidth`, error konsol, request gagal, dan screenshot bila gagal. axe dijalankan pada **68 pemuatan** (33 keadaan × 1440 & 390, ditambah 2 pemuatan varian temuan supervisor). Uji keyboard (8 skenario) dan uji keadaan (10 skenario) dijalankan terpisah. **Yang tidak diuji dinyatakan tidak diuji** — lihat bagian Batasan.

---

## 1. Ringkasan eksekutif

| Metrik | Hasil |
|---|---|
| Sel rute × lebar diuji | 170 (34 keadaan rute × 5 lebar) |
| PASS / FAIL / NOT TESTED (matriks) | 164 / **6** / 0 |
| Error konsol (165 muatan matriks) | **0** |
| Request gagal (4xx/5xx/abort) | **0** |
| axe-core (wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa) | **0 violation / 68 run**; 4 node `incomplete` (teks gradien hero, diperiksa manual) |
| Uji keyboard | 6 lulus, **2 gagal** (K1, K6) |
| Uji keadaan | 9 lulus, **1 gagal** (kedaluwarsa sesi) |
| Kontras teks terukur | Tidak ada pasangan teks aktif <4,5:1; 3 pasangan <4,5:1 semuanya kontrol **disabled** (dikecualikan 1.4.3) |
| Target sentuh 44×44 (AAA) | Tidak terpenuhi di seluruh 66 pemindaian rute/lebar (503 instans <44 px, termasuk checkbox 13 px & tautan inline yang dikecualikan); **17 instans <24 px** pada 390 (risiko 2.5.8 AA, sebagian dapat dikecualikan karena jarak) |
| Bundel build | JS 402,86 kB (gzip 120,30) · CSS 122,44 kB (gzip 22,37) — **satu chunk** |
| Request beranda | 9 (dokumen 1, JS 1, CSS 1, font 6); transfer 1,49 MB |
| LCP / CLS (lab, 1440) | **148 ms / 0,0400** (CLS "good" <0,1) |

**Kesimpulan:** fondasi semantik dan penanganan keadaan jauh di atas rata-rata prototipe (axe bersih, fokus dialog benar, pesan galat terhubung ke field). Namun ada **satu cacat tata letak serius pada kontrol keselamatan** (tombol "Keluar Cepat" terpotong di 768/390/320 saat sesi aduan aktif), **satu cacat alur kedaluwarsa sesi**, dan **dua cacat keyboard** (fokus awal merusak urutan Tab; menu mobile tidak tertutup dengan Escape). Aplikasi **tidak dapat dinyatakan lulus penuh**.

---

## 2. Temuan bernomor

### FULL-01 — "Keluar Cepat" terpotong dan halaman bergeser horizontal saat sesi aduan aktif (768/390/320)
- **Tingkat:** Tinggi
- **Kategori:** Layout / keselamatan pengguna
- **Bukti:**
  - Matriks: `user-aduan-authed` dan `user-lengkapi-authed` FAIL di 768, 390, 320.
    - 768: `scrollWidth 857` vs `clientWidth 768` (**+89 px**)
    - 390: `scrollWidth 415` vs `390` (**+25 px**)
    - 320: `scrollWidth 415` vs `320` (**+95 px**)
  - Pelaku overflow: `div.header-actions` (lebar 214 px @768; 235 px @390/320) dan `button.quick-exit`; tepi kanan tombol berada di **x=857** (768) dan **x=415** (390 & 320).
  - Screenshot: `evidence/screens/header-overflow-768.png`, `header-overflow-390.png`, `header-overflow-320.png`, `user-aduan-authed-768.png`, `user-aduan-authed-390.png`, `user-aduan-authed-320.png`.
  - Data mentah: `evidence/json/matrix.json` (entri `user-aduan-authed`, `overflow.offenders`).
- **Penyebab (kode):** `src/app/layouts/UserHeader.module.css:83-87` menetapkan `.header-actions` tanpa `flex-shrink`/reserve width; aturan ≤1023 px hanya menyembunyikan **teks** tombol "Kunci riwayat" (`ResponsiveLayout.module.css:72-86`), menyisakan ikon 95 px; aturan ≤420 px (`UserHeader.module.css:100-129`) mengecilkan padding tetapi tidak mengubah susunan. Navigasi tetap inline di 768 sehingga total melebihi viewport.
- **Dampak:** Pada tablet 768 px hanya ~18 px tepi kiri tombol darurat yang terlihat (x=750–857) sehingga label **"Keluar Cepat" tidak terbaca**; pada 390/320 label terpotong 25/95 px dan pengguna harus menggeser halaman ke samping. Ini kontrol yang ditawarkan sebagai jalan keluar cepat — kegagalan visibilitasnya bertentangan dengan janji "Keluar Cepat selalu ada" di beranda (`HomePage.tsx` bagian trust).
- **Saran:** Di ≤1023 px pindahkan navigasi ke menu (bukan hanya mengecilkan), beri `.header-actions { flex-shrink:0 }` dan reservasi lebar, sembunyikan teks "Kunci riwayat" sepenuhnya (icon-only dengan `aria-label`), dan uji 320–1023 px dengan sesi aktif. Tambahkan `overflow-x: clip` pada header **setelah** susunan benar agar tidak ada konten yang tak terjangkau.

---

### FULL-02 — Kedaluwarsa sesi 15 menit mendarat di halaman pemulihan, bukan "Sesi Anda telah berakhir"
- **Tingkat:** Sedang
- **Kategori:** Alur / kepercayaan
- **Bukti:**
  - Uji jam virtual (Playwright `clock.fastForward(15m 2s)`) setelah membuka detail: urutan navigasi tercatat
    `["/user/riwayat","/user/riwayat","/user/aduan/POLA-DEMO-2026","/user/sesi-berakhir","/user/riwayat"]`
    — halaman `sesi-berakhir` sempat dituju lalu **langsung diganti** `/user/riwayat`.
  - Path akhir `/user/riwayat`, h1 "Lanjutkan langkah yang sudah dimulai.", referensi aduan tidak lagi terlihat (akses memang dicabut).
  - Screenshot: `evidence/screens/session-expiry-landing-1440.png`; data: `evidence/json/extra.json` → `expiry`.
  - Kode: `src/app/providers/SessionProvider.tsx:28-33` (`setAccess(null)` lalu `nav("/user/sesi-berakhir")`) berbenturan dengan guard `src/app/router.tsx:147-155` (`<Navigate to="/user/riwayat" replace />` ketika `access` sudah null).
- **Dampak:** Pengguna kehilangan penjelasan mengapa isi aduan hilang; halaman yang dirancang menjelaskan ("Isi aduan telah disembunyikan. Verifikasi kembali…") tidak pernah terbaca. Ini menurunkan kepercayaan pada mekanisme privasi — padahal pencabutan aksesnya sendiri bekerja.
- **Saran:** Simpan flag `expired` di state sesi; guard `/user/aduan/*` mengarah ke `/user/sesi-berakhir` bila flag aktif; atau pindahkan `nav()` sebelum `setAccess(null)` dan pastikan guard tidak menang. Tambahkan uji regresi dengan fake timer 15 menit.

---

### FULL-03 — Fokus otomatis ke `h1` pada muat pertama memindahkan titik mulai Tab; skip link bukan tab stop pertama
- **Tingkat:** Sedang
- **Kategori:** Keyboard / WCAG 2.4.1 & 2.4.3
- **Bukti:**
  - `evidence/json/keyboard.json` K1: saat halaman selesai dimuat `document.activeElement` = `H1 "Ada ruang untuk ceritamu."`; Tab pertama jatuh ke `A "Baca cara melapor"` — **bukan** "Lewati ke konten".
  - K2: skip link **berfungsi bila difokuskan** (terlihat, outline 3 px, Enter → `#main`, lalu Tab → konten utama), tetapi untuk mencapainya dengan keyboard dari `h1` perlu **7× Shift+Tab** (probe: Keluar Cepat → Riwayat → Personalisasi → Bantuan → Cara melapor → logo → Lewati ke konten).
  - Screenshot: `evidence/screens/skip-link-focused-1440.png`; data: `evidence/json/skip-probe.json` (initial focus `H1`, first Tab `A:Baca cara melapor`, rantai Shift+Tab 7 langkah ke skip link, outline 3 px, Enter → `#main`).
  - Kode: `src/app/providers/AppProviders.tsx:41-46` — `useLayoutEffect` yang memfokuskan `h1` berjalan juga pada mount pertama.
- **Dampak:** Pengguna keyboard tidak dapat mencapai header/nav dengan Tab maju pada pemuatan pertama; skip link (satu-satunya jalur pintas) tidak ditemukan pada Tab pertama. Urutan fokus tidak mengikuti urutan visual/DOM.
- **Saran:** Jalankan pemfokusan judul hanya pada **perubahan rute** (lewati render pertama). Saat skip link diaktifkan, fokuskan `<main id="main" tabindex="-1">` secara eksplisit. Jangan memindahkan fokus sebelum interaksi pengguna pada muat awal.

---

### FULL-04 — Menu publik mobile tidak tertutup dengan Escape
- **Tingkat:** Sedang
- **Kategori:** Keyboard / dialog-menu
- **Bukti:**
  - `evidence/json/keyboard.json` K6: `aria-expanded` `false → true → true` setelah Escape; fokus tetap di tombol `Menu`; nav tetap `display:flex`.
  - Screenshot: `evidence/screens/mobile-menu-open-390.png`.
  - Kode: handler Escape dipasang pada `<nav>` (`src/app/layouts/UserLayout.tsx:40-48`), sedangkan setelah membuka menu fokus berada pada **tombol toggle di luar nav**, sehingga handler tidak pernah menerima event. (Menu admin lolos — K7 — karena handler berada di `<aside>` yang memuat tombol.)
- **Dampak:** Pengguna keyboard/screen reader tidak dapat menutup menu sesuai konvensi; menu menutupi konten dan satu-satunya jalan adalah mengaktifkan toggle lagi.
- **Saran:** Pasang handler Escape pada `<header>`/`document` selama menu terbuka, pindahkan fokus ke tautan pertama saat dibuka, kembalikan ke toggle saat ditutup, dan tutup saat klik di luar.

---

### FULL-05 — Angka kartu KPI tidak menjumlah ke jumlah aduan yang ditampilkan
- **Tingkat:** Rendah
- **Kategori:** Konsistensi data / klaim
- **Bukti:**
  - `evidence/json/claims.json` → `kpi`: kartu **01 + 03 + 01 + 02 = 7**; label status "**8 aduan**"; badge sidebar "**7**"; tally tabel 2 halaman = 8 (termasuk **1 "Ditutup"**).
  - Kode: `src/features/case-management/components/QueueSummary.tsx:9-30` hanya menghitung empat status aktif; `CaseQueuePage.tsx:145-148` menghitung `visible.length` (termasuk Ditutup); badge sidebar menghitung non-Ditutup.
- **Dampak:** Angka yang tampak sebagai ringkasan tidak konsisten dengan daftar; pengguna harus menebak bahwa satu aduan ditutup dan tidak masuk kartu.
- **Saran:** Tambahkan kartu "Ditutup" atau ubah label menjadi "7 aktif dari 8 aduan", dan pastikan badge, KPI, serta `role="status"` memakai definisi yang sama.

---

### FULL-06 — Target sentuh 44×44 (AAA) tidak terpenuhi; 17 instans <24 px pada 390
- **Tingkat:** Rendah
- **Kategori:** Target sentuh (WCAG 2.5.5 AAA; risiko 2.5.8 AA)
- **Bukti (metrics.json; 503 instans <44 px pada 66 pemindaian, termasuk checkbox dan tautan inline yang dikecualikan; 17 instans <24 px pada 390):**
  - `a.staff-open "Tinjau"` — **81,5×16** (1440) dan **58×16** (390); berulang 6× per halaman.
  - `a.staff-back "Kembali ke antrean"` — **135×16**.
  - `summary "Kontrol demo"` 15 px; `summary "Coba dengan aduan fiktif"` 15 px; `summary "Data pelapor"` 17 px; `summary "Lihat tabel data yang diizinkan"` 20 px.
  - `a.hero-quiet "Baca cara melapor"` 150×22; `button.mobile-menu-toggle` 50×40; `select` peran 215×40.
  - CSS: `.staff-open` `src/features/case-management/styles/AdminWorkspace.module.css:586-600` (tanpa padding vertikal); `.staff-back` `:746-753`.
  - **Catatan keadilan:** 2.5.8 AA (24 px) memberi pengecualian jarak; baris tabel berjarak ~58 px sehingga "Tinjau" kemungkinan lolos lewat pengecualian jarak, dan `<summary>` selebar kontainer juga berjarak. Yang jelas tidak terpenuhi adalah target **44 px (2.5.5 AAA)** yang diminta dalam audit ini.
- **Dampak:** Di layar sentuh, area ketuk kecil meningkatkan salah tekan — terutama untuk aksi baris tabel dan kontrol demo.
- **Saran:** Beri `min-height:44px` pada aksi baris/summary dan padding blok; perbesar toggle menu menjadi 44×44; pertahankan jarak antar target.

---

### FULL-07 — Bundel monolitik dan font TTF berat
- **Tingkat:** Rendah
- **Kategori:** Performa
- **Bukti:**
  - Build: `index-B_jRqYFz.js` **402,86 kB (gzip 120,30 kB)**, `index-aoXRqLv2.css` **122,44 kB (gzip 22,37 kB)**, total 525,30 kB — **satu chunk JS**, tanpa pemecahan rute.
  - Beranda: 9 request; **6 font**; empat `inter-*.ttf` masing-masing ~325 kB (total ~1,30 MB); transfer 1.490.860 B (~1,49 MB), decoded 1.871.102 B (~1,87 MB) (`evidence/json/perf.json`, `evidence/build.log`).
  - LCP 148 ms, FCP 148 ms, CLS 0,0400, TTFB 1,9 ms, 1 long task 91 ms (lab localhost).
- **Dampak:** Muat pertama di jaringan seluler akan didominasi font (87% byte transfer) dan seluruh kode admin ikut terunduh untuk pelapor.
- **Saran:** Subset Inter ke `woff2` (hanya bobot terpakai) + `font-display:swap`; `React.lazy` untuk rute `/admin/*` dan halaman intelijen; pisahkan vendor chunk; ukur ulang dengan throttling 4G.

---

### FULL-08 — Judul dokumen identik untuk semua rute
- **Tingkat:** Rendah
- **Kategori:** WCAG 2.4.2 (Level A)
- **Bukti:** `evidence/json/structure.json` — semua rute pelapor berjudul `POLA — Portal Pelapor` (kecuali `/user/informasi-umum` = "Informasi umum"); semua rute admin `POLA Admin — Workspace Petugas`. Kode: `src/app/providers/AppProviders.tsx:47-52` hanya membedakan admin/non-admin.
- **Dampak:** Tab, riwayat, dan bookmark tidak dapat dibedakan; pengguna screen reader yang mendengar judul tidak tahu halaman mana yang terbuka.
- **Saran:** Turunkan judul dari peta rute ("Tinjau aduan · POLA", "Antrean aduan · POLA Admin"), bukan hanya prefiks.

---

### FULL-09 — Label "Asisten AI POLA" di gelembung percakapan tanpa penanda simulasi
- **Tingkat:** Rendah
- **Kategori:** Klaim / label demo
- **Bukti:** `src/features/reporting/pages/ChatPage.tsx:214-218` menampilkan metadata "Asisten AI POLA" pada setiap balasan; balasan berasal dari skrip statis `src/demo/conversation-script.ts` (bukan model). Penanda demo ada di level halaman (logo "Demo", "Cerita sementara", composer beranda "Asisten AI · Simulasi demo"), dan menu "Simulasikan respons gagal" tersedia — sehingga risikonya kecil, bukan pelanggaran.
- **Dampak:** Pengguna yang hanya melihat gelembung percakapan dapat mengira ada AI sungguhan yang menganalisis cerita.
- **Saran:** Ubah metadata menjadi "Asisten AI · simulasi" atau tambahkan banner tetap "Balasan contoh, bukan model AI".

---

### FULL-10 — Dua landmark bernama sama "Navigasi ruang kerja"
- **Tingkat:** Rendah
- **Kategori:** Struktur screen reader
- **Bukti:** `src/features/case-management/components/StaffSidebar.tsx:24` (`<aside aria-label="Navigasi ruang kerja">`) dan `:55` (`<nav aria-label="Navigasi ruang kerja">`); `structure.json` mencatat `ASIDE[Navigasi ruang kerja]` + `NAV[Navigasi ruang kerja]` pada setiap rute admin. axe tidak menandai karena peran landmark berbeda.
- **Dampak:** Daftar landmark screen reader menampilkan dua entri dengan nama identik; pengguna tidak tahu mana yang berisi tautan.
- **Saran:** Ganti label aside menjadi "Ruang kerja petugas" atau hapus `aria-label` pada aside.

---

## 3. Lima kekuatan utama

1. **Kebersihan aksesibilitas otomatis.** axe-core 4.14.1 dengan tag `wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa`: **0 violation pada 66 pemuatan** (33 keadaan × 2 lebar) **+ 0 violation** pada 2 pemuatan varian temuan supervisor (axe-extra.json). Setiap rute memiliki tepat **satu `h1`**, `lang="id"`, tidak ada `id` duplikat, dan seluruh kontrol memiliki nama aksesibel. Satu-satunya `incomplete` (4 node `color-contrast` pada teks gradien "ceritamu.") diperiksa manual: gradien `#173b65 → #8b3046` di atas `#faf8f3` = **10,7:1 → 7,58:1**, ukuran 72 px (ambang teks besar 3:1) → lulus.
2. **Manajemen fokus dialog yang benar.** `role="dialog"`, `aria-modal="true"`, fokus awal ke tombol tutup, 6× Tab tetap di dalam dialog, Escape menutup, dan fokus kembali persis ke tombol pemicu ("Akhiri sesi") — terverifikasi di K5. Ini pola yang sering gagal di SPA.
3. **Penanganan keadaan dan galat yang lengkap.** Formulir kosong: `role="alert"` + `aria-invalid="true"` + fokus otomatis ke field; unggah salah tipe/oversize: pesan spesifik dan tidak memasang foto; filter/pencarian admin kosong: empty state + tombol "Hapus filter"; 403 dan 404 punya halaman jelas; timeout pengiriman dapat dipulihkan; chat gagal menampilkan `role="alert"` + "Coba lagi". Sembilan dari sepuluh skenario uji keadaan lulus.
4. **Stabilitas runtime dan tata letak.** **0 error konsol** dan **0 request gagal** pada 165 pemuatan rute×lebar; 31 dari 33 rute bersih di kelima lebar; tabel admin di mobile memakai scroll internal dengan petunjuk "Geser untuk melihat kolom lain" alih-alih merusak halaman.
5. **Klaim demo yang jujur.** Label "Demo"/"data sintetis"/"fiktif" muncul di seluruh layar aplikasi; beranda menolak menampilkan angka dampak; ada disclaimer 112 dan "bukan layanan darurat"; halaman penerimaan menyatakan "Reload menghapus aduan baru pada demo ini"; tanggal fixture (1–3 Desember 2026) konsisten dengan tanggal audit; tidak ditemukan klaim "terenkripsi", "dijamin", "100%", atau janji "24 jam".

---

## 4. Hasil uji keyboard

| ID | Skenario | Hasil | Bukti ringkas |
|---|---|---|---|
| K1 | Tab pertama dari awal (beranda 1440) | **FAIL** | Fokus awal `h1`; Tab pertama "Baca cara melapor", skip link terlewat |
| K2 | Aktivasi skip link | **PASS** (mekanisme) | Saat difokuskan: terlihat, outline 3 px, Enter → `#main` (fokus tetap `BODY`, bukan `main`), Tab berikutnya ke konten utama |
| K3 | Fokus terlihat pada 15 tab stop | **PASS** | Semua memiliki outline 3 px atau ring; tidak ada yang tanpa indikator |
| K4 | Urutan fokus | **PASS** dengan catatan | Urutan DOM konsisten setelah `h1`; header hanya terjangkau Shift+Tab (lihat FULL-03) |
| K5 | Dialog: fokus awal, trap, Escape, kembalikan fokus | **PASS** | `aria-modal`, 6 Tab di dalam, Escape menutup, fokus kembali ke pemicu |
| K6 | Menu publik mobile: Escape | **FAIL** | `aria-expanded` tetap `true`; fokus tetap di toggle |
| K7 | Menu admin mobile: Escape | **PASS** | `true → false`; fokus kembali ke `staff-navigation-toggle` |
| K8 | Tidak ada keyboard trap (60 Tab) | **PASS** | 22 elemen unik, siklus normal |

Data mentah: `evidence/json/keyboard.json`.

---

## 5. Hasil uji keadaan

| ID | Keadaan | Hasil | Bukti ringkas |
|---|---|---|---|
| S1 | Formulir kosong + submit | **PASS** | Alert "Periksa isian berikut / Cerita kejadian belum diisi", `aria-invalid=true`, fokus ke textarea |
| S2 | Unggah gagal (tipe salah, >10 MB) | **PASS** | "Gunakan foto JPEG, PNG, atau WebP." dan "Ukuran foto maksimal 10 MB."; 0 foto terpasang |
| S3 | Chat kirim | **PASS** | Pesan 2→3, balasan asisten muncul, `role="log" aria-live="polite"`, tombol kirim nonaktif saat kosong |
| S3b | Chat respons gagal | **PASS** | `role="alert"` "Respons belum tersedia…" + tombol "Coba lagi" |
| S4 | Filter/pencarian admin kosong | **PASS** | 6→0 baris, "0 aduan", empty state, "Hapus filter" memulihkan 6 baris |
| S5 | Pencarian audit kosong | **PASS** | "Belum ada aktivitas yang cocok" |
| S6 | 404 | **PASS** | H1 "Halaman tidak ditemukan"; tautan "Ke beranda" → `/user` |
| S7 | 403 | **PASS** | Tab "Temuan SYN-001" oleh peran petugas → "Akses dibatasi untuk peran ini" |
| S8 | Sesi berakhir (15 menit) | **FAIL** | Path akhir `/user/riwayat`, bukan `/user/sesi-berakhir` (FULL-02) |
| S9 | Kirim penuh → penerimaan | **PASS** | `/user/lapor/diterima`, referensi `POLA-DEMO-49890072` |
| S10 | Simulasi timeout pengiriman | **PASS** | Tetap di `/user/lapor/tinjau`, alert "Penerimaan belum dapat dikonfirmasi", data tidak hilang |

Data mentah: `evidence/json/states.json`.

---

## 6. Kontras dan target sentuh (terukur pada render nyata)

**Kontras.** 66 rute/lebar dipindai dengan perhitungan rasio dari `getComputedStyle` dan latar efektif (alpha dikomposit). Hasil:
- Tidak ada teks **aktif** di bawah ambang (4,5:1 normal; 3:1 teks besar).
- Tiga pasangan di bawah ambang, semuanya **kontrol nonaktif** yang dikecualikan WCAG 1.4.3:
  - `#77859b` pada `#f3f6fa` = **3,45:1** — tombol primer `disabled` ("Buka aduan" saat field kosong; "Kirim aduan" sebelum persetujuan), 14 px/600. Aturan: `src/shared/styles/Primitives.module.css:69-77`.
  - `#77859b` pada latar terang = **3,53:1** — tombol langkah nonaktif pada formulir.
- Teks gradien hero diperiksa manual: **10,7:1 / 7,58:1** (lulus 3:1 teks besar).
- Tidak ada pasangan teks-di-atas-gambar lain (hanya hero yang memakai `background-clip:text`).

**Target sentuh.** Lihat FULL-06. Ringkas: 44 px (AAA) tidak terpenuhi pada aksi tabel ("Tinjau" 16 px tinggi), "Kembali ke antrean" (16 px), `<summary>` (15–20 px), "Baca cara melapor" (22 px), toggle menu (40 px). Ambang AA 24 px berisiko pada 17 instans (390 px), dengan catatan pengecualian jarak untuk baris tabel.

---

## 7. Klaim, label demo, dan konsistensi angka

| Pemeriksaan | Hasil |
|---|---|
| Label demo/sintetis/fiktif | Ada di seluruh layar aplikasi (21/22 permukaan yang dipindai); pengecualian `/user/informasi-umum` adalah layar keluar netral yang disengaja |
| Angka KPI vs isi tabel | **Tidak konsisten**: 4 kartu berjumlah 7, label "8 aduan", badge 7, tally tabel 8 (1 Ditutup tidak masuk kartu) — FULL-05 |
| Tanggal | Fixture 1–3 Desember 2026; "Draft v1 · 3 Des 2026"; tanggal audit 3 Desember 2026 → konsisten, tidak ada tanggal masa depan |
| Klaim berlebihan | Tidak ditemukan "terenkripsi", "dijamin", "100%", "24 jam", "selalu aman", "petugas akan menghubungi" |
| Disclaimer | Beranda: prototipe, data sintetis, bukan layanan darurat, hubungi 112; penerimaan: reload menghapus aduan; admin: "bukan autentikasi produksi" |
| Label AI | Nuansa "Asisten AI POLA" di gelembung percakapan — FULL-09 |

---

## 8. Performa dan bundel (lab)

| Item | Nilai |
|---|---|
| JS | 402,86 kB (gzip 120,30 kB), 1 chunk |
| CSS | 122,44 kB (gzip 22,37 kB), 1 file |
| Font | 6 request; 4× Inter TTF @ ~325 kB = ~1,30 MB; 2× Instrument Serif woff2 ~44 kB |
| Request beranda | **9** (dokumen, JS, CSS, 6 font) |
| Transfer / decoded beranda | 1.490.860 B / 1.871.102 B (~1,49 MB / ~1,87 MB) |
| LCP | **148 ms** (elemen `h1`, ukuran 73.280 px²) |
| FCP | 148 ms |
| CLS | **0,0400** (2 shift, terbesar 0,0400 pada t=156 ms) |
| TTFB | ~1,9 ms (localhost) |
| Long task | 1 × 91 ms |
| DOMContentLoaded | 41,1 ms |

**Ini lab, bukan field data.** Tidak ada CrUX/RUM, tanpa throttling, satu mesin. Angka ini hanya menunjukkan batas bawah lokal dan tidak boleh dikutip sebagai pengalaman pengguna nyata. Detail: `evidence/json/perf.json`.

---

## 9. Batasan (tidak diuji — bukan lulus)

1. **Screen reader nyata** (NVDA/VoiceOver) tidak tersedia; hanya axe + keyboard.
2. **Zoom 200% / reflow** tidak diuji terpisah; 320 px adalah simulasi lebar, bukan zoom.
3. **Transisi kedaluwarsa** hanya diuji pada 1440 (jam virtual); lebar lain tidak.
4. **Kegagalan unggah jaringan/abort** tidak diuji; hanya validasi tipe dan ukuran.
5. **Backend, autentikasi, otorisasi server** tidak ada di prototipe; gate admin adalah state klien.
6. **Firefox/Safari** tidak diuji; seluruh angka dari Chromium 1255.
7. **Kombinasi peran admin** yang tidak punya tautan UI (mis. audit sebagai supervisor) tidak dieksekusi; perilakunya hanya dibaca dari kode.
8. **KPI vs tabel** hanya diukur pada 1440 sebagai petugas.
9. **LCP/CLS** hanya beranda 1440, lab, tanpa throttling.

---

## 10. Artefak bukti

| Path | Isi |
|---|---|
| `MATRIX.md` | Tabel 34 keadaan rute × 5 lebar (170 sel) + alasan |
| `evidence/json/matrix.json` | 165 pengukuran: scrollWidth/clientWidth, offenders, error konsol, request gagal, screenshot |
| `evidence/json/extra.json` | Transisi kedaluwarsa + rute temuan supervisor 5 lebar |
| `evidence/json/axe.json` | 66 run axe: id/impact/help/target/html/failureSummary |
| `evidence/json/axe-extra.json` | 2 run axe varian temuan supervisor (1440 & 390) |
| `evidence/json/keyboard.json` | 8 skenario keyboard + urutan fokus |
| `evidence/json/states.json` | 10 skenario keadaan |
| `evidence/json/metrics.json` | Kontras per pasangan + target sentuh per rute/lebar |
| `evidence/json/perf.json` | LCP/CLS/FCP/request/bundle lab |
| `evidence/json/claims.json` | KPI vs tabel, tanggal, klaim |
| `evidence/json/structure.json` | h1, landmark, id duplikat, judul dokumen |
| `evidence/json/skip-probe.json` | Fokus awal, Tab pertama, rantai Shift+Tab, gaya skip link |
| `evidence/build.log` | Keluaran build produksi (ukuran chunk JS/CSS + gzip) |
| `evidence/screens/*.png` | Screenshot kegagalan dan keadaan (daftar di laporan) |

**Reproduksi:** `node node_modules/vite/bin/vite.js build --outDir docs/qa-v3/audit-full/build` lalu `vite preview --outDir ... --port 5199`; jalankan skrip di `harness/` (`matrix.mjs`, `axe.mjs`, `keyboard.mjs`, `states.mjs`, `metrics.mjs`, `perf.mjs`, `claims.mjs`, `structure.mjs`, `extra.mjs`, `axe-extra.mjs`, `skip-evidence.mjs`, `headerprobe.mjs`).
