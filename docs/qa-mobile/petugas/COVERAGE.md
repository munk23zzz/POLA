# Cakupan rute Petugas — 390×844

Semua tangkapan memakai viewport 390×844 (kecuali kolom lebar), data sintetis, sesi staf baru. `overflow` adalah `documentElement.scrollWidth − innerWidth`; `Lulus` berarti tidak ada luapan, teks keputusan tidak terpotong, dan kontrol utama ≥44 px.

## Gerbang dan antrean

| # | Rute / keadaan | Berkas | Overflow | Hasil |
|---|---|---|---|---|
| 00 | `/petugas` — gerbang staf, satu tombol masuk, tanpa pemilih jabatan | `00-petugas-gate.png` | 0 | Lulus |
| 01 | `/petugas/masuk` — alias gerbang yang sama | `01-petugas-masuk-gate.png` | 0 | Lulus |
| 02 | `/petugas` — antrean, 6 kartu, status/pemilik/aksi di atas fold | `02-petugas-antrean.png` | 0 | Lulus |
| 03 | Antrean dengan saringan status **Diterima** | `03-petugas-antrean-filter-diterima.png` | 0 | Lulus |
| 04 | Antrean tanpa hasil pencarian + **Hapus filter** | `04-petugas-antrean-kosong.png` | 0 | Lulus |
| 05 | Drawer navigasi terbuka, fokus pada tautan pertama | `05-petugas-drawer.png` | 0 | Lulus |

## Detail aduan dan keadaan status

| # | Rute / keadaan | Berkas | Overflow | Hasil |
|---|---|---|---|---|
| 06 | `/petugas/aduan/POLA-2026` — Ringkasan | `06-petugas-detail-ringkasan.png` | 0 | Lulus |
| 07 | Tab **Lampiran** | `07-petugas-detail-lampiran.png` | 0 | Lulus |
| 08 | Tab **Pelengkapan** | `08-petugas-detail-pelengkapan.png` | 0 | Lulus |
| 09 | Tab **Riwayat** | `09-petugas-detail-riwayat.png` | 0 | Lulus |
| 10 | `/petugas/aduan/POLA-2026/bukti` — rute membuka tab Lampiran (bukan panel kosong) | `10-petugas-detail-route-bukti.png` | 0 | Lulus |
| 11 | `/petugas/aduan/POLA-2026/analisis` | `11-petugas-detail-analisis.png` | 0 | Lulus |
| 12 | `/petugas/aduan/POLA-2026/tindak-lanjut` | `12-petugas-detail-tindak-lanjut.png` | 0 | Lulus |
| 13 | `/petugas/aduan/POLA-2026/temuan` — modul temuan | `13-petugas-detail-temuan.png` | 0 | Lulus |
| 14 | `/petugas/aduan/POLA-SYN-011/temuan` — belum ada temuan + jalan kembali | `14-petugas-temuan-kosong.png` | 0 | Lulus |
| 15 | Status **Diterima** | `15-petugas-detail-diterima.png` | 0 | Lulus |
| 16 | Status **Dalam tindak lanjut** | `16-petugas-detail-dalam-tindak-lanjut.png` | 0 | Lulus |
| 17 | Status **Ditutup** | `17-petugas-detail-ditutup.png` | 0 | Lulus |
| 18 | Panel **Langkah berikutnya** di 390 | `18-petugas-detail-tindakan.png` | 0 | Lulus |
| 19 | Konfirmasi status tersimpan dekat tombol | `19-petugas-detail-status-tersimpan.png` | 0 | Lulus |
| 20 | Dialog **Tutup aduan ini?**; fokus di tombol tutup, Escape mengembalikan fokus | `20-petugas-dialog-tutup.png` | 0 | Lulus |

## Operasional, agregat, dan rute lain

| # | Rute / keadaan | Berkas | Overflow | Hasil |
|---|---|---|---|---|
| 21 | `/petugas/audit` — satu baris jejak setelah review | `21-petugas-audit.png` | 0 | Lulus |
| 22 | `/petugas/penugasan` | `22-petugas-penugasan.png` | 0 | Lulus |
| 23 | `/petugas/eskalasi` | `23-petugas-eskalasi.png` | 0 | Lulus |
| 24 | `/petugas/intelijen` — agregat semua | `24-petugas-intelijen.png` | 0 | Lulus |
| 25 | `/petugas/intelijen` — batch **Kelompok kecil**, rincian ditahan | `25-petugas-intelijen-kelompok-kecil.png` | 0 | Lulus |
| 26 | `/petugas/temuan` — review temuan | `26-petugas-temuan.png` | 0 | Lulus |
| 27 | `/petugas/sop` | `27-petugas-sop.png` | 0 | Lulus |
| 28 | `/petugas/pengguna` — ditolak, bukan halaman teknis | `28-petugas-pengguna.png` | 0 | Lulus |
| 29 | `/petugas/pengaturan` — ditolak, bukan halaman teknis | `29-petugas-pengaturan.png` | 0 | Lulus |
| 30 | `/admin/aduan/POLA-2026?source=legacy#narasi` → `/petugas/aduan/POLA-2026?source=legacy#narasi` | `30-petugas-alias-admin.png` | 0 | Lulus |
| 31 | `/petugas/tidak-ada` — halaman tidak ditemukan + kembali | `31-petugas-tidak-ditemukan.png` | 0 | Lulus |
| 32 | Build `/POLA/petugas` (preview lokal) | `32-petugas-build-POLA-390.png` | 0 | Lulus |
| 33 | Build `/POLA/petugas/aduan/POLA-2026` (deep link) | `33-petugas-build-POLA-detail-390.png` | 0 | Lulus |

## Matriks lebar

| Berkas | Viewport | Tabel/kartu | Baris pertama | Aksi bawah | Hasil |
|---|---|---|---|---|---|
| `width-320-queue.png` | 320×568 | kartu | y 415–565 | 552 | Lulus |
| `width-360-queue.png` | 360×800 | kartu | y 413–563 | 550 | Lulus |
| `width-390-queue.png` | 390×844 | kartu | y 413–563 | 550 | Lulus |
| `width-430-queue.png` | 430×932 | kartu | y 413–563 | 550 | Lulus |
| `width-844-landscape-queue.png` | 844×390 (landscape) | kartu | y 217–336 | 326 | Lulus |
| `width-768-tablet-queue.png` | 768×900 | kartu | y 706–856 | 843 | Lulus |
| `width-768-detail.png` | 768×900 | detail; tab rute & bagian 44 px, tanpa geser | — | — | Lulus |
| `width-1440-desktop-queue.png` | 1440×900 | tabel 6 baris | — | — | Lulus |
| `width-720-desktop-zoom-200.png` | 720×450 (padanan 1440 @200%) | kartu | y 217–336 | 326 | Lulus |

## Keadaan yang diuji lewat suite, bukan screenshot baru

`tests/dua-peran.spec.ts` (15 lulus bersama `staff.spec.ts` dan `v4-workspace.spec.ts`) mencakup nilai sesi lama/rusak (`supervisor`, `teknis`, `unknown`, JSON rusak, versi salah) yang harus kembali ke gerbang tanpa membocorkan kasus dan tanpa menghapus penyimpanan pelapor. Ini bukan bukti visual terpisah; hasilnya ada di `METRICS.md`.
