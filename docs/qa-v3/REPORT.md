# Audit UI v3 — laporan temuan

**Proyek:** POLA (`/home/munk/Downloads/POLA-FRONTEND-V4/pola`)
**Tanggal:** 3 Desember 2026
**Metode:** jalankan build produksi + dev server sendiri (`127.0.0.1:5198`), telusuri alur pelapor dan petugas sebagai pengguna baru, ukur `getComputedStyle`/rect di browser, uji keyboard nyata (Tab/Shift+Tab/Escape), axe-core 4.14 lewat `@axe-core/playwright` pada 11 halaman × 1440/390.
**Bukti:** `docs/qa-v3/evidence/` (76 berkas: tangkapan layar, `axe.json`, `axe-admin.json`, `overflow.json`).
**Skrip audit (dapat dijalankan ulang):** `docs/qa-v3/axe-run.mjs`, `axe-admin.mjs`, `overflow.mjs`, `console-check.mjs`.
**Keadaan kode yang diaudit:** HEAD `b28e5f7` + working tree pass v3 (40 berkas berubah, belum di-commit). Berkas `src` terakhir berubah 19:46; semua tangkapan/axe diambil setelah itu (19:47–20:10), build & test diulang pada 20:08. Tidak ada berkas aplikasi yang saya ubah.

---

## 1. Ringkasan eksekutif

| | |
|---|---|
| Build | `npm run build` **hijau** dua kali (tsc -b + vite, 1654 modul, CSS 118.99 kB, JS 402.47 kB) |
| Unit test | `npm test` **hijau** — 2 berkas, **12/12 lulus** (~262 ms) |
| Console | **0 error** di 10 rute portal × 2 lebar; 0 request gagal |
| axe (11 halaman × 2 lebar) | **16 pelanggaran** pada 22 render (11 halaman unik): `label-content-name-mismatch` (serious, 8×@1440), `page-has-heading-one` (moderate, chat 2×), `landmark-unique` (moderate, 3 rute detail × 2 lebar); `color-contrast` 0 pelanggaran (4 incomplete di beranda karena teks bergradasi) |
| Overflow dokumen | **tidak ada** di 320/375/390/768/1024/1440 untuk 10 rute portal dan detail admin (`overflow.json`) |
| Temuan | **23** — 0 blocker, **5 high**, 8 medium, 10 low |

Tidak ada temuan blocker: semua alur utama (chat → formulir → tinjau → kirim → penerimaan → pelacakan; login petugas → antrean → detail) dapat diselesaikan. Yang paling merugikan adalah **navigasi tab detail kasus yang ganda dan hilang di dua sub-tab** (V3-QA-01), **tombol keselamatan di header mobile yang menyusut jadi 10 px** (V3-QA-02), **tabel antrean admin yang memotong status dan aksi "Tinjau" di ≤768** (V3-QA-04), dan **label "Riwayat" yang hilang di menu mobile** (V3-QA-03).

---

## 2. Batasan pengujian (baca sebelum mempercayai "lulus")

- **Screen reader tidak diuji.** Tidak ada NVDA/VoiceOver di lingkungan ini. Klaim aksesibilitas di bawah berasal dari axe + DOM + keyboard, bukan dari pendengaran AT.
- **Zoom 200% browser tidak diuji langsung.** Reflow diuji sebagai 320 CSS px (ekuivalen 400% pada 1280).
- **Perangkat sentuh nyata tidak diuji**; target sentuh diukur dari rect CSS pada viewport 390/320.
- **Hanya Chromium** (Playwright). Safari/Firefox tidak diuji.
- **`npm run test:e2e` tidak dijalankan** pada audit ini (di luar kontrak tugas); status rujukan 29 lulus/3 gagal dari `DESIGN-UPGRADE-V3.md` tidak diverifikasi ulang.
- Halaman **Penerimaan** hanya diuji pada 390 dan **Pelacakan** pada 390+1440 (butuh alur kirim); lebar lain `TIDAK DIUJI`.
- Halaman peran **supervisor** (Penugasan, Intelijen, Temuan) hanya dilihat pada 1440.
- Tidak ada halaman bernama **"Laporan"** di navigasi admin. Yang diaudit sebagai laporan: tab **Analisis kasus**, **Tindak lanjut**, **Bukti**, dan **Jejak aktivitas**.

---

## 3. Tabel temuan

Tingkat: **blocker** (alur utama mustahil) · **high** (menghalangi/menyesatkan banyak pengguna) · **medium** (cacat nyata, ada jalan pintas) · **low** (polish/inkonsistensi).

### V3-QA-01 · high · Detail kasus: dua bar tab bersaing, dan bar tab hilang di "Analisis kasus" & "Tindak lanjut"
**Halaman:** `/admin/aduan/:ref` (`Ringkasan & review`, `Bukti`), `/admin/aduan/:ref/analisis`, `/admin/aduan/:ref/tindak-lanjut`
**Bukti:**
- `docs/qa-v3/evidence/admin-detail-1440.png` — dua baris tab: "Ringkasan & review / Bukti / Analisis kasus / Tindak lanjut" lalu di dalam kartu "Ringkasan / Bukti / Pelengkapan / Riwayat". Label **"Bukti" muncul dua kali** dengan dua perilaku berbeda.
- `docs/qa-v3/evidence/admin-detail-bukti-1440.png` — keduanya aktif bersamaan.
- `docs/qa-v3/evidence/admin-tindak-lanjut-1440.png`, `admin-detail-390-tabs.png` — di sub-rute ini header kasus, badge status, dan bar tab luar **hilang total**; hanya tersisa "Kembali ke …".
- Kode: `src/features/case-management/pages/CaseDetailPage.tsx:48-60` (nav `caseTabs`) + `:71-80` (`div.staff-tabs` + `aria-pressed`); `src/features/case-management/pages/CaseAnalysisPage.tsx:11-15` merender `PageHeading` sendiri, bukan header kasus.
**Dampak:** reviewer kehilangan konteks kasus dan tidak bisa pindah tab tanpa mundur; state tab dalam (`useState`) tidak masuk URL sehingga Back/Forward dan tautan dalam tidak bekerja.
**Saran:**
1. Hapus bar tab dalam (`.staff-tabs`) dan pindahkan isi Ringkasan/Bukti/Pelengkapan/Riwayat ke tab URL, atau jadikan sub-nav yang juga menulis URL.
2. Ekstrak `<CaseHeader>` + tab ke layout rute (`/admin/aduan/:ref/*`) agar selalu tampil, termasuk di `analisis` dan `tindak-lanjut`.
3. Beri `role="tablist"`/`tab`/`tabpanel` atau tetap `<a>` + `aria-current="page"` (lebih baik untuk deep-link).

### V3-QA-02 · high · Header mobile: "Kunci riwayat" & "Keluar Cepat" menyusut ke 10 px dan pecah dua baris
**Halaman:** semua halaman pelapor saat ada akses (penerimaan, pelacakan, riwayat) · ≤767 px; juga 768 px untuk navigasi atas
**Bukti:** `docs/qa-v3/evidence/receipt-390-header.png` (tangkapan header 390) — terukur `font-size: 10px`, kotak 93×44 dan 96×44, teks dua baris; di 320 tombol yang sama masih 12 px (`landing-320.png`). Pada **768** `Cara melapor` menjadi 54×54 dan `Keluar Cepat` 106×56 (dua baris) di header setinggi 72 px (`landing-768-header.png`).
CSS: `src/app/layouts/AccessibilityLayout.module.css:130-139` (`.header .header-actions .quiet { font-size: 10px }`, `.header .quick-exit { font-size: 10px }`); `src/app/layouts/ResponsiveLayout.module.css:174-178` (12 px di ≤767) dan `src/app/layouts/UserHeader.module.css:68-70` (tautan nav tanpa `white-space: nowrap`, sehingga membungkus).
**Dampak:** "Keluar Cepat" adalah aksi keselamatan (keluar dari perangkat bersama). 10 px dua baris hampir tidak terbaca dan mudah salah tekan; kotaknya 44 px tetapi labelnya jauh di bawah skala label 12,5 px, sehingga target besar tidak menolong keterbacaan.
**Saran:** naikkan minimum ke 12 px dan satu baris; jika ruang tidak cukup pada ≤420, pindahkan "Kunci riwayat" ke dalam menu dan sisakan ikon 44×44 untuk Keluar Cepat dengan `aria-label` yang sama.

### V3-QA-03 · high · Menu mobile: label "Riwayat" dihapus (`font-size: 0`), menyisakan ikon 17 px
**Halaman:** menu navigasi pelapor ≤767 px
**Bukti:** `docs/qa-v3/evidence/landing-390.png` + pengukuran DOM saat menu terbuka: tombol `.nav-history` = **17×44 px**, `font-size: 0px`; tetap ada di DOM dengan nama aksesibel "Riwayat" tetapi tak terlihat.
CSS: `src/app/layouts/ResponsiveLayout.module.css:169-173`.
**Dampak:** aksi utama "buka aduan saya" tidak punya label visual dan target lebarnya 17 px (jauh di bawah 44 px); pengguna baru tidak akan menemukannya.
**Saran:** hapus `font-size: 0` di dalam menu terbuka (buat ikon + teks), dan beri kotak minimal 44×44. Jika tetap ikon-saja, tambahkan `aria-label` eksplisit + tooltip.

### V3-QA-04 · high · Tabel antrean admin memotong status dan aksi "Tinjau" di ≤768
**Halaman:** `/admin` (Antrean) · 320/375/390/768
**Bukti:** `docs/qa-v3/evidence/admin-queue-table-390.png` — hanya kolom "Aduan" dan "Status" terlihat; badge terpotong di tepi ("Perlu dilengkapi", "Dalam tindak lanj…"); kolom "Penanggung jawab" dan tautan "Tinjau" di luar layar. Terukur tabel **744 px** di dalam wadah **286 px (320), 341 (375), 356 (390), 490 (768)** — `evidence/overflow.json`. Scroll horizontal ada (`.staff-table-wrap { overflow:auto }`, `AdminWorkspace.module.css:424-427`) tetapi tanpa indikator apa pun.
**Dampak:** di ponsel, petugas tidak bisa melihat status penuh atau membuka kasus tanpa menebak bahwa tabel bisa digeser.
**Saran:** di ≤900 ubah baris menjadi kartu (seperti pola mobile lain) atau bekukan kolom "Aduan" + aksi "Tinjau" di kanan dan tambahkan bayangan tepi/teks "Geser untuk melihat kolom lain". Minimal: jangan biarkan badge terpotong di tengah kata.

### V3-QA-05 · high · Nama aksesibel logo tidak memuat teks terlihat ("Demo") — axe serious di 8 halaman
**Halaman:** seluruh portal ≥768 (beranda, chat, formulir, tinjau, riwayat, bantuan, panduan, personalisasi)
**Bukti:** `evidence/axe.json` — `label-content-name-mismatch` (serious), target `.logo`, 8 halaman @1440. Di 390 lencana "Demo" disembunyikan sehingga lolos. Kode: `src/app/layouts/UserLayout.tsx:22` `aria-label="POLA Beranda"` sementara teks terlihat "pola. Demo".
**Dampak:** melanggar WCAG 2.5.3 *Label in Name*; pengguna kontrol suara yang mengucapkan "pola demo" tidak mengenai tautan.
**Saran:** `aria-label="POLA Demo — beranda"` atau buang `aria-label` dan tambahkan `<span class="sr-only">Beranda</span>`.

### V3-QA-06 · medium · Skala H1 berbeda-beda antarhalaman (27–50 px) meski ada token `--type-h1`
**Halaman:** formulir & tinjau (30), **pelacakan (32 di 390 tetapi 30 di 1440)**, personalisasi (34,56), bantuan & panduan (42), riwayat (50)
**Bukti:** pengukuran `getComputedStyle` (lihat `evidence/form-1440.png`, `review-1440.png`, `riwayat-1440.png`, `bantuan-1440.png`, `personalisasi-1440.png`).
CSS: `src/app/layouts/DesktopWorkspace.module.css:110-116` (`font-size: 30px; letter-spacing: -1px`) menimpa token; `src/features/reporting/styles/Reporting.module.css:902-906` (`clamp(36px, 3.8vw, 50px)`); `--type-h1: clamp(32px, 3.2vw, 42px)` di `tokens.css:74`.
**Dampak:** berpindah formulir → tinjau → riwayat membuat judul melompat 30 → 30 → 50 px; ritme "satu sistem" yang dinyatakan di `DESIGN-UPGRADE-V3.md` tidak tercapai, dan `letter-spacing: -1px` adalah nilai mentah di luar token.
**Saran:** satu aturan `.page-title h1 { font-size: var(--type-h1); letter-spacing: -0.02em }`; hapus override 30 px dan 50 px (atau jadikan token `--type-h1-lg` bila riwayat memang disengaja).

### V3-QA-07 · medium · Halaman chat tidak punya H1 (axe `page-has-heading-one`)
**Halaman:** `/user/chat` (1440 & 390)
**Bukti:** `evidence/axe.json` — `page-has-heading-one` (moderate) target `html`; `console-check.mjs` melaporkan `h1="(none)"`. Judul "Asisten AI POLA · Standar" adalah `<strong>` (`ChatPage.tsx:171`), tidak ada `h1–h6` sama sekali.
**Dampak:** navigasi heading screen reader kosong; tab browser tidak punya jangkar konten.
**Saran:** jadikan judul percakapan `<h1>` (gaya dipertahankan) atau tambahkan `<h1 class="sr-only">Percakapan dengan asisten AI POLA</h1>`.

### V3-QA-08 · medium · Detail kasus: dua landmark `<aside>` tanpa nama + `aria-label` pada `<div>` biasa
**Halaman:** `/admin/aduan/:ref` dan sub-tab-nya (1440 & 390)
**Bukti:** `evidence/axe-admin.json` — `landmark-unique` (moderate) target `.staff-sidebar`; `aria-prohibited-attr` (incomplete) target `.staff-tabs`. DOM: `<aside class="staff-sidebar">` dan `<aside class="staff-action-panel">` tanpa `aria-label`; `<div class="staff-tabs" aria-label="Bagian detail aduan">` tanpa role.
**Dampak:** daftar landmark screen reader menampilkan dua "complementary" identik; label tab diabaikan AT.
**Saran:** `aria-label="Navigasi ruang kerja"` dan `aria-label="Panel tindakan kasus"` pada kedua aside; ganti `div` tab menjadi `role="group"` (dengan label) atau `role="tablist"`.

### V3-QA-09 · low · Teks nonaktif 3,45–3,53:1 (di bawah ambang yang proyek tetapkan sendiri)
**Halaman:** step rail formulir ("2 Hubungan & identitas", "3 Foto pendukung"), tombol "Buka aduan" nonaktif di riwayat
**Bukti:** terukur `rgb(119,133,155)` di atas `#faf8f3` = **3,53:1**, dan di atas `#f3f6fa` = **3,45:1** (`evidence/riwayat-320.png`, `formulir-320.png`).
**Catatan:** WCAG 1.4.3 mengecualikan komponen nonaktif, jadi ini bukan pelanggaran axe — tetapi `DESIGN-UPGRADE-V3.md` menulis "semua teks ≥4,5:1", dan step rail adalah teks orientasi yang harus terbaca.
**Saran:** pakai `--ink-soft` (#52667f, ±5,2:1 di atas `--surface-3`) untuk label nonaktif; simpan `--ink-mute` hanya untuk ikon/dekorasi.

### V3-QA-10 · medium · Navigasi admin mobile: item 34 px, grid dua kolom, Escape tidak menutup
**Halaman:** `/admin` ≤767 (menu "Menu ruang kerja")
**Bukti:** `docs/qa-v3/evidence/admin-menu-390.png`; terukur tiap tautan **212×34 px**; `aria-expanded` tetap `"true"` setelah Escape ditekan (pengukuran DOM). Bandingkan menu pelapor yang punya handler Escape (`UserLayout.tsx:43-48`).
**Dampak:** target di bawah 44 px, dan pengguna keyboard tidak punya jalan keluar cepat dari menu.
**Saran:** `min-height: 44px` per item, satu kolom (atau 2×2 dengan kotak 44 px), tambahkan `onKeyDown` Escape → tutup + kembalikan fokus ke tombol menu.

### V3-QA-11 · medium · Kartu formulir 523 px di dalam area 718 px pada 768 (ruang mati 195 px)
**Halaman:** `/user/lapor/formulir` · 768
**Bukti:** `evidence/form-768.png` — kartu berhenti di x=543, area konten sampai 738; terukur `.form-card` = 522,5 px, `.form-layout` = 718 px (`display:flex; flex-direction:column`).
CSS: `src/features/reporting/styles/Reporting.module.css:294-299` (grid 220px + 760px) dan override ≤1023 di modul yang sama.
**Dampak:** komposisi miring; judul dan kartu tidak lagi satu garis baca yang rapi, berbeda dari 1440.
**Saran:** pada ≤1023 set `.form-card { width: 100%; max-width: 760px }` (atau `align-self: stretch`), dan pastikan step rail horizontal benar-benar keluar dari grid.

### V3-QA-12 · medium · Rail percakapan tetap 186 px pada 768, menyisakan 578 px untuk pesan
**Halaman:** `/user/chat` · 768
**Bukti:** `evidence/chat-768.png`; terukur `.chat-rail` tetap `display:flex` (186 px) dan `.messages` = 578 px. Di 1024 rail masih ada dan pesan hanya 784 px. Rail baru dilipat di ponsel (<768), bukan di tablet.
**Dampak:** di tablet, ruang cerita (konten utama) lebih sempit daripada rail sekunder yang hanya berisi dua tautan.
**Saran:** sembunyikan atau lipat rail di <1024 (jadikan tombol "Info percakapan") agar pesan memakai lebar penuh.

### V3-QA-13 · medium · Breadcrumb selalu "Operasional / Antrean aduan" di semua sub-halaman admin
**Halaman:** `/admin/audit`, `/admin/sop`, `/admin/penugasan`, `/admin/intelijen`, `/admin/temuan`
**Bukti:** `evidence/admin-audit-1440.png` dan `admin-sop-1440.png` — judul halaman "Jejak keputusan…"/"Pedoman di setiap langkah." tetapi breadcrumb tetap "Antrean aduan". Kode: `src/features/case-management/pages/CaseQueuePage.tsx:84` hanya membedakan ada/tidaknya `reference`.
**Dampak:** orientasi salah di 5 halaman; pengguna mengira masih di antrean.
**Saran:** turunkan breadcrumb dari segmen rute (`location.pathname.split("/")[2]`) dan beri label per halaman.

### V3-QA-14 · low · Alasan nonaktif tidak tersedia untuk AT; toast live region dibuat bersama isinya
**Halaman:** chat (tombol kirim & "Tinjau aduan"), seluruh halaman (toast)
**Bukti:** tombol kirim: `disabled`, `aria-describedby=null`, alasan hanya `::before` CSS (`ChatPage.module.css:380-385`). "Tinjau aduan" nonaktif tanpa alasan sama sekali. Toast: `App.tsx:66-71` merender `{toast && <div role="status">…</div>}` — region baru muncul bersama teksnya.
**Dampak:** pengguna screen reader hanya mendengar "tombol, tidak tersedia" tanpa sebab; toast sering tidak diumumkan karena live region tidak ada sebelum perubahan.
**Saran:** tambahkan `<span id="send-hint" class="sr-only">Tulis pesan dulu untuk mengirim</span>` + `aria-describedby`, dan render satu `<div role="status" aria-live="polite">` permanen di root yang isinya diperbarui.

### V3-QA-15 · low · Pil 999 px pecah jadi dua baris pada 320 ("Tinjau aduan", badge sumber tinjauan)
**Halaman:** chat & tinjau · 320 (satu-satunya lebar yang terbukti membungkus)
**Bukti:** `evidence/chat-320.png` (tombol "Tinjau aduan" jadi kapsul dua baris setinggi ±63 px), `tinjau-320.png` (pil "Disusun dari cerita Anda · Simulasi AI" dua baris).
**Dampak:** bentuk pil kehilangan makna; header terasa sesak.
**Saran:** `white-space: nowrap` + turunkan padding/font di ≤375, atau ubah radius ke `--r-field` saat teks boleh membungkus.

### V3-QA-16 · low · `theme-color` #244AD8 bukan warna palet; `<title>` statis untuk hampir semua rute
**Bukti:** `index.html:1` (`<meta name="theme-color" content="#244AD8"/>`), sementara kanvas `#faf8f3`. `AppProviders.tsx:47-51` hanya menetapkan dua judul ("POLA Admin…" / "POLA — Portal Pelapor") sehingga bantuan, panduan, riwayat, pelacakan, personalisasi berbagi judul yang sama.
**Dampak:** bilah browser mobile berwarna biru terang yang tidak ada di UI; tab dan riwayat browser tidak bisa dibedakan.
**Saran:** `theme-color` = `#faf8f3` (atau per-tema), tambah `<meta name="description">`, dan set `document.title` per rute.

### V3-QA-17 · low · Format tanggal tidak konsisten / berorientasi AS
**Halaman:** `/admin/aduan/:ref/tindak-lanjut` (input `mm/dd/yyyy`), `/user/aduan/:ref` (timeline "3/12/2026, 20.08.56")
**Bukti:** `evidence/admin-tindak-lanjut-1440.png` — placeholder "mm/dd/yyyy" di aplikasi berbahasa Indonesia. `evidence/tracking-1440.png` — tanggal memakai garis miring tetapi waktu memakai titik dan menampilkan detik ("3/12/2026, 20.08.56").
**Dampak:** pengguna Indonesia bisa salah menukar hari/bulan; dua gaya pemisah dalam satu baris terlihat seperti bug.
**Saran:** input tanggal pakai teks + `inputmode="numeric"` dengan hint "hh/bb/tttt", dan format waktu pakai `Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short" })` → "3 Des 2026, 20.08".

### V3-QA-18 · low · H1 penerimaan "Aduan Anda telah diterima." berisiko dibaca sebagai diterima institusi
**Halaman:** `/user/lapor/diterima` · 390
**Bukti:** `evidence/receipt-390.png` — H1 tersebut, meski eyebrow "Pengiriman demo berhasil" dan catatan "Data fiktif…" sudah ada.
**Saran:** "Aduan demo Anda tercatat di perangkat ini." — lebih tepat untuk prototipe yang tidak mengirim apa pun.

### V3-QA-19 · low · Angka antrean tidak konsisten: chip "8 aduan", KPI berjumlah 7, tabel 6 baris
**Halaman:** `/admin` · 1440
**Bukti:** `evidence/admin-dashboard-1440.png` — chip "8 aduan" (kanan atas tabel), empat KPI 01+03+01+02 = **7**, sidebar badge 7, tabel 6 baris/halaman.
**Dampak:** pengguna mengira ada data hilang. KPI memang mengecualikan "Ditutup", tetapi tidak ada label yang menjelaskannya.
**Saran:** beri keterangan "7 aktif · 1 ditutup" pada chip, atau tambahkan kartu "Ditutup".

### V3-QA-20 · low · Gaya inline dan kebijakan fokus judul yang tidak seragam
**Bukti:** `PersonalizationPage.tsx:13` (`style={{maxWidth:1100,paddingTop:64}}`), `:40` (`style={{display:"flex"}}`), `StaffDemoEntryPage.tsx:31-34` (`padding:12, borderRadius:8`) — angka mentah di luar token. `Reporting.module.css:1660-1662` menghapus cincin fokus H1 **hanya** di personalisasi, sementara halaman lain menampilkan kotak 3 px di sekitar H1 saat navigasi keyboard (`admin-tindak-lanjut-1440.png`).
**Saran:** pindahkan ke kelas modul; putuskan satu kebijakan (`h1:focus-visible` tanpa outline di semua rute, atau dengan outline) dan terapkan global.

### V3-QA-21 · low · H1 detail kasus adalah kode referensi, tanpa judul manusia
**Halaman:** `/admin/aduan/:ref` · semua lebar
**Bukti:** `evidence/admin-detail-1440.png` — H1 "POLA-DEMO-2026-B" 28 px; tidak ada ringkasan kasus di heading.
**Dampak:** riwayat/tab tidak informatif; pembaca layar mendengar deretan kode sebagai judul halaman.
**Saran:** H1 "Aduan POLA-DEMO-2026-B" + subjudul mono untuk referensi, atau H1 berupa ringkasan satu baris ("Saksi — ejekan berulang di grup kelas") dengan referensi sebagai meta.

### V3-QA-22 · low · Target sentuh di bawah 44 px di beberapa titik
**Bukti terukur:** tautan "Tinjau" di tabel & "Kembali ke antrean" = **tinggi 16 px** (1440 dan 390); "Baca cara melapor" di beranda = **149×22** (390); item nav admin mobile 34 px; tautan footer 42 px; logo 31 px; tombol "Menu" 40 px.
**Catatan:** SC 2.5.8 (24 px) kemungkinan lolos lewat pengecualian jarak untuk sebagian kasus, tetapi kriteria proyek 44 px tidak terpenuhi.
**Saran:** beri padding vertikal pada tautan teks (min 44 px tinggi klik) dan naikkan item nav mobile ke 44 px.

### V3-QA-23 · medium · Galat respons chat berada di luar area terlihat pada ponsel (tanpa auto-scroll)
**Halaman:** `/user/chat` · 390 (tinggi viewport 844)
**Bukti:** `evidence/chat-390-galat.png` dan pengukuran DOM: kotak pesan `[191–540]`, panel galat `[592–682]` → **tidak terlihat**, `scrollTop = 0` padahal `scrollHeight 523 > clientHeight 349`; setelah digulir manual panel muncul (`chat-390-galat-bawah.png`). Panel punya `role="alert"` dan tombol "Coba lagi" 36 px. Di 1440 teks galat dan tombol menempel tanpa jarak (`text` berakhir ±825 px, tombol mulai 827 px).
**Dampak:** di ponsel, pengguna melihat pesannya terpotong dan tidak tahu bahwa respons gagal atau ada tombol coba lagi; pengguna layar sentuh harus menebak untuk menggulir.
**Saran:** saat `fail` berubah menjadi true, panggil `scrollRef.current.scrollTo({ top: scrollHeight, behavior: "smooth" })`; beri `margin-left: 12px` pada tombol (atau `display:flex; gap:12px; flex-wrap:wrap`) dan naikkan tinggi tombol ke 44 px.

---

---

## 4. Hasil axe terperinci

Dijalankan dengan `@axe-core/playwright` 4.14, tag `wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa, best-practice`; berkas mentah: `evidence/axe.json`, `evidence/axe-admin.json`.

| Halaman | 1440 | 390 | Pelanggaran (id · impact · target) |
|---|---|---|---|
| `/user` | 1 | 0 | `label-content-name-mismatch` · serious · `.logo` |
| `/user/chat` | 2 | 1 | `label-content-name-mismatch` · serious · `.logo`; `page-has-heading-one` · moderate · `html` |
| `/user/lapor/formulir` | 1 | 0 | `label-content-name-mismatch` · serious · `.logo` |
| `/user/lapor/tinjau` | 1 | 0 | `label-content-name-mismatch` · serious · `.logo` |
| `/user/riwayat` | 1 | 0 | `label-content-name-mismatch` · serious · `.logo` |
| `/user/bantuan` | 1 | 0 | `label-content-name-mismatch` · serious · `.logo` |
| `/user/cara-melapor` | 1 | 0 | `label-content-name-mismatch` · serious · `.logo` |
| `/user/personalisasi` | 1 | 0 | `label-content-name-mismatch` · serious · `.logo` |
| `/admin` (antrean) | 0 | 0 | — |
| `/admin/audit` | 0 | 0 | — |
| `/admin/aduan/:ref` | 1 | 1 | `landmark-unique` · moderate · `.staff-sidebar`; (incomplete) `aria-prohibited-attr` · `.staff-tabs` |
| `/admin/aduan/:ref/bukti` | 1 | 1 | `landmark-unique` · moderate · `.staff-sidebar` |
| `/admin/aduan/:ref/analisis` | 1 | 1 | `landmark-unique` · moderate · `.staff-sidebar` |

Catatan:
- `color-contrast`: **0 pelanggaran** di semua 22 render. Beranda menghasilkan **4 incomplete** karena teks judul memakai `background-clip:text` (gradasi `--ink`→`--accent`, keduanya ≥7,5:1 terhadap `#faf8f3`); diperiksa visual, lolos.
- `label-content-name-mismatch` hilang di 390 karena lencana "Demo" disembunyikan (`display:none`), bukan karena diperbaiki.
- Audit admin awal sempat mengenai layar login karena `/admin/aduan/...` yang dimuat ulang mengembalikan gerbang demo; `axe-admin.mjs` diperbaiki memakai navigasi SPA dan memverifikasi `h1` tiap render ("Antrean aduan", "POLA-DEMO-2026", dst.).

---

## 5. Yang sudah bagus (dengan bukti)

1. **Sistem token benar-benar dipakai.** Radius seluruh kontrol/kartu yang terukur hanya `8/10/16/999 px` (plus 4 px sudut gelembung dan 2–3 px pada elemen `<i>` logo) — tidak ada radius baru liar. (`radii` pada `audit.js` di 1440/390.)
2. **Kejujuran label prototipe konsisten.** "Data demo" (header admin), "Lingkungan demo", "Semua aduan di antrean ini adalah data sintetis", "Prototipe. Data sintetis. Bukan layanan darurat." (footer), "Data fiktif. Belum diteruskan…" (penerimaan), dan FAQ menolak mengarang nomor layanan: *"Kontak wilayah belum diverifikasi dalam demo, sehingga tidak ditampilkan sebagai nomor layanan."* (`help-content.ts:30-33`) — ini praktik terbaik untuk domain sensitif.
3. **Manajemen fokus dan dialog solid.** Perpindahan rute memfokuskan H1 (`tabindex="-1"`, `AppProviders.tsx:44-46`); dialog "Akhiri percakapan" memakai `role=dialog` + `aria-modal`, fokus terperangkap (Tab berputar 3 kontrol, tidak pernah keluar), Escape menutup dan mengembalikan fokus ke tombol pembuka; skip link muncul di 10 px saat difokuskan. (`chat-dialog-1440.png`, `focus-skip-link-1440.png`.)
4. **Semantik percakapan lengkap dan diverifikasi langsung.** `role="log"` + `aria-live="polite"` + `aria-relevant="additions"` pada daftar pesan; saat mengirim muncul `role="status"` "Menyiapkan respons demo…" (`chat-1440-memuat.png`); saat respons gagal muncul `role="alert"` + tombol "Coba lagi" (`chat-1440-galat.png`); hitungan antrean memakai `role="status" aria-live="polite"` (`CaseQueuePage.tsx:147-149`).
5. **Alur galat formulir benar.** Submit kosong → ringkasan `role="alert"` di atas isian, field `aria-invalid="true"` + `aria-describedby` ke pesan di bawah field, fokus pindah ke field pertama; ringkasan hilang begitu isian diubah (`form-390-galat.png`).
6. **Bangunan bersih dan tidak berisik.** Build & 12 unit test hijau; 0 console error / 0 request gagal di 20 render; 0 overflow horizontal tingkat dokumen di 320–1440 untuk 10 rute portal + 2 rute admin (`overflow.json`).
7. **Tipografi baca yang matang.** H1 serif + UI Inter, angka tabular di tabel/KPI/waktu (`theme.css:33-38`), kolom baca 68ch pada tinjau/bantuan, dan hierarki landing 72→42→17 px yang konsisten.

---

## 6. Urutan perbaikan yang disarankan

1. **V3-QA-01** — satu sistem tab di detail kasus (memperbaiki juga V3-QA-08).
2. **V3-QA-02, 03, 10, 22** — header & navigasi mobile: 44 px, label terlihat, Escape.
3. **V3-QA-04** — tabel antrean jadi kartu di ≤900 (atau kolom aksi sticky).
4. **V3-QA-05, 07** — perbaikan satu baris masing-masing (aria-label logo, H1 chat) dengan dampak axe terbesar.
5. **V3-QA-06, 11, 12, 23** — konsistensi skala judul, reflow tablet, dan galat chat yang tak terlihat.
6. **V3-QA-08, 13** — label landmark dan breadcrumb per halaman.
7. **V3-QA-09, 14–22** (low) — keadaan nonaktif, teks yang membungkus, meta halaman, format tanggal, dan target sentuh; satu pass polish bersama `docs/qa-v3/MATRIX.md`.
