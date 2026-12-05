# QA mobile-first — ruang Petugas

Bukti implementasi UI mobile-first untuk peran **Petugas** pada `pola-desain-awal`, viewport utama 390×844. Semua data sintetis; tidak ada commit, push, deploy, atau ekspos jaringan. Dev server yang dipakai adalah loopback `http://127.0.0.1:5187`.

## Hasil singkat

| Sebelum | Sesudah |
|---|---|
| Baris pertama antrean mulai di **y = 861 px**, di bawah viewport 844 px. Tidak ada aduan yang bisa ditindak tanpa menggulir. | Kartu pertama **y = 413–563 px**; status, penanggung jawab, dan tombol **Tinjau** semuanya di atas fold. |
| Tabel selebar **757 px** di dalam wadah **356 px**; wajib geser ke samping. | Di bawah 960 px tabel diganti kartu; **tidak ada geser horizontal** (`scrollWidth = 390`). |
| Empat kartu KPI besar (240 px) mendorong antrean ke bawah. | Empat saringan status ringkas 44 px; antrean menjadi fokus. |
| Navigasi petugas berupa blok gelap 175 px, tanpa drawer. | Bilah kerja 56 px + drawer dengan focus trap, scrim, Escape, dan fokus kembali ke tombol menu. |

Bandingkan langsung:

- `../comparisons/queue-before.png` — 390×844, sebelum.
- `../comparisons/queue-after.png` — 390×844, keadaan sama sesudah.
- `../comparisons/queue-before-desktop.png` dan `queue-after-desktop.png` — baseline desktop 1440×900; tabel tetap dipakai.

## Arah visual

**Meja triage, bukan dasbor statistik.** Petugas membuka layar untuk memutuskan aduan mana yang disentuh berikutnya. Karena itu di ponsel: judul fungsional tetap ada, tetapi kartu KPI besar diganti saringan status ringkas; setiap aduan menjadi satu kartu dengan urutan baca **referensi → status → cerita → pemilik → tindakan**. Ungu solid tetap menjadi aksi utama, rose hanya untuk status yang menuntut perhatian. Tidak ada gradasi pada tombol.

## Keputusan desain per skill (dengan bukti)

| Skill | Keputusan nyata | Bukti |
|---|---|---|
| `pola-frontend` | Batas proyek dijaga: hanya sumber staf (`features/case-management`, `AdminWorkspace.module.css`) yang diubah; tabel desktop dipertahankan agar tidak menjadi desain kedua. | `../comparisons/queue-after-desktop.png`; `git diff --stat` hanya menyentuh berkas staf. |
| `frontend-design` | Statistik besar diturunkan menjadi saringan status; kartu aduan memprioritaskan keputusan (status/pemilik/aksi) di atas fold, bukan slogan. | `../comparisons/queue-before.png` vs `queue-after.png`; `02-petugas-antrean.png`. |
| `responsive-design` | Satu mekanisme: kartu untuk ≤960 px, tabel untuk >960 px; drawer ≤650 px; query tinggi ≤500 px untuk ponsel landscape. | `width-320-queue.png`, `width-360-queue.png`, `width-430-queue.png`, `width-844-landscape-queue.png`, `width-768-tablet-queue.png`. |
| `interaction-design` | Tidak ada animasi dekoratif pada antrean; drawer membuka dengan fokus langsung ke tautan pertama, Escape menutup, dan `prefers-reduced-motion` mematikan transisi. | `05-petugas-drawer.png`; hasil ukur `transition-duration: 0s` di `METRICS.md`. |
| `accessibility-engineering` | Target sentuh ≥44 px, drawer memerangkap Tab dan mengembalikan fokus, dialog mengembalikan fokus ke tombol pemicu; axe 0 pelanggaran. | `METRICS.md` (axe, target, urutan Tab); `20-petugas-dialog-tutup.png`. |
| `playwright` | Semua rute/keadaan penting diambil otomatis pada 390×844, termasuk gate, drawer, tab, status, dialog, alias, 404, dan build `/POLA/`. | `COVERAGE.md`; 44 PNG di folder ini. |

## Perubahan sumber

- `src/features/case-management/components/CaseTable.tsx` — tabel desktop + daftar kartu mobile (referensi, status, pemilik, tindakan).
- `src/features/case-management/components/StaffSidebar.tsx` — drawer mobile, scrim, focus trap, Escape, pemulihan fokus, kunci scroll.
- `src/features/case-management/components/QueueFilters.tsx` — placeholder pencarian dipendekkan agar tidak terpotong di 320 px.
- `src/features/case-management/components/CaseHeader.tsx` — kelas `staff-route-tabs` agar tab rute 44 px di ponsel.
- `src/features/case-management/pages/CaseQueuePage.tsx` — reset scroll saat masuk, empty findings punya jalan kembali.
- `src/features/case-management/pages/CaseDetailPage.tsx` — rute `/bukti` membuka tab **Lampiran** (sebelumnya tab “Bukti” tidak ada dan panel kosong).
- `src/features/case-management/styles/AdminWorkspace.module.css` — kartu antrean, bilah kerja, drawer, kompresi 390/320, landscape pendek, target 44 px.
- `AdminLayout.tsx` ditinjau; tidak perlu diubah karena header sudah 58 px di ponsel.

## Isi folder

- `00`–`33` — tangkapan 390×844 per rute/keadaan.
- `width-*` — matriks lebar 320/360/390/430/844 landscape/768/1440, plus padanan zoom 200%.
- `LAMPIRAN-B-PETUGAS.png` — enam layar, 2 kolom × 3 baris.
- `COVERAGE.md` — peta rute → berkas → hasil.
- `METRICS.md` — angka sebelum/sesudah, target, axe, tes, build.

## Batas pengujian

- Keyboard fisik iOS/Android, safe-area nyata, dan pembaca layar belum diuji; yang diuji adalah emulasi Chromium, termasuk focus trap dan urutan Tab.
- Pembesaran teks 200% diuji sebagai padanan viewport 720×450 untuk desktop 1440×900; pembesaran teks murni pada ponsel belum diuji.
- Tidak ada klaim sinkronisasi lintas perangkat; penyimpanan tetap penyimpanan browser.
