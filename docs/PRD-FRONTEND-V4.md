# POLA frontend V4 — implementasi demo

> **Pembaruan 4 Desember 2026.** Rujukan peran, rute staf dan hasil uji di bawah mencatat versi sebelum migrasi. Untuk keputusan akses aktif dan bukti yang masih perlu dikumpulkan, gunakan [panduan Pelapor + Petugas](DUA-PERAN.md).

Acuan utama: `resources/POLA_Proposal_Hackvidia_11_V4.docx`, terutama bagian 4.2–4.3, tahapan P0–P2 dan Lampiran A/B. Empat diagram sumber telah diperiksa, termasuk wireframe portal pelapor dan workspace petugas. Master 2 Desember tetap sumber pendukung. Tidak ada wawancara atau validasi layanan nyata pada pekerjaan ini.

## Masalah dan tujuan
Pelapor memerlukan ruang bercerita tanpa harus menyusun berkas sempurna. Petugas memerlukan konteks, sumber dan tindakan yang dapat ditelusuri. Supervisor memerlukan penugasan dan agregat tanpa menyamakan dugaan dengan fakta. Tujuan demo: memperlihatkan hubungan cerita → tinjauan → aduan → review → kelengkapan → tindak lanjut, serta review klaim berbasis sumber.

## Segmen dan nilai
| Who | Why | Before | How | After | Alternatives |
|---|---|---|---|---|---|
| Pelapor | Menyampaikan cerita sesuai kesiapan | Informasi terpisah dan sulit disusun | Chat/form, edit, consent, tracking | Narasi dan langkah selanjutnya jelas | Form konvensional, pendamping manusia |
| Petugas | Menentukan langkah beralasan | Catatan dan lampiran tersebar | Antrean, detail, sumber, permintaan kelengkapan | Tindakan terhubung ke kasus | Pencatatan manual |
| Supervisor | Mengatur penanganan dan review | Sulit melihat kepemilikan tugas | Penugasan, eskalasi, temuan dan audit | Jejak keputusan dan antrean terukur | Rapat dan spreadsheet |
| Admin teknis | Mengatur konfigurasi | Pengelolaan akun bercampur akses kasus | Menu khusus akun dan konfigurasi | Batas peran terlihat | Konsol administrasi terpisah |

## Scope implementasi
P0/P1: portal, chat/form bersama, consent pengiriman dan transkrip, receipt, recovery, pelengkapan, antrean, review, status, penugasan, follow-up, audit. P2: fixture analisis, review temuan SYN-001, versi sumber simulasi, agregat dengan suppression. Akun, pengaturan, SOP dan pemilih peran merupakan rancangan implementasi tambahan, bukan detail layanan resmi dari proposal.

Dua shell independen: `/user` dan `/admin`. Store sesi berada di atas router agar berpindah portal tidak memutus data demo. Default tidak memakai penyimpanan browser. Reload mereset data. Preview mandiri memakai hash routing untuk file lokal; server Vite memakai URL biasa.

## Kebutuhan dan penerimaan
- Pengiriman chat tidak mendaftarkan laporan. Pengguna meninjau dan memberikan consent sebelum submit. Transkrip bersifat opt-in.
- Riwayat memerlukan referensi dan kode; detail internal tidak dirender pada portal pelapor. Keluar cepat menghapus sesi aplikasi, bukan riwayat perangkat.
- Petugas Nadia hanya melihat penugasannya; supervisor hanya tenant demo; admin teknis tidak melihat isi kasus. Ini guard frontend demonstrasi, bukan keamanan server.
- Penugasan memerlukan alasan dan dicatat pada audit. Petugas lain diwakili Raka; sesi interaktif petugas demo memakai Nadia.
- Pertanyaan berjumlah 1–3. Jawaban tidak menimpa narasi awal. Request yang dihentikan oleh perubahan status ditandai cancelled, bukan answered.
- Status ditentukan petugas, bukan AI. Penutupan memakai alasan publik dan dialog konfirmasi.
- Temuan tanpa dukungan atau berbasis versi lama tidak dapat diterima. Revisi fixture kembali ke status menunggu review, tidak diterima otomatis.
- Batch kecil ditahan; nilai kelompok kecil disembunyikan. Complementary suppression menghindari satu nilai tersembunyi yang mudah dihitung dari total. Ambang 5 hanya asumsi demo, bukan jaminan privasi produksi.
- Loading, gagal chat/submit, retry, kosong, tidak ditemukan, peran terlarang, dan modul P2 nonaktif memiliki tampilan yang dapat dicoba.

## State dan interaksi
| Objek | State | Pemicu |
|---|---|---|
| Draft | kosong / terisi / ditinjau | Chat, form, edit |
| Submit | siap / mengirim / gagal / diterima | Consent, simulasi timeout, retry |
| Aduan | Diterima / Sedang diperiksa / Perlu dilengkapi / Dalam tindak lanjut / Ditutup | Tindakan petugas |
| Permintaan | open / answered / cancelled | Minta, jawab, hentikan melalui status |
| Temuan | Menunggu review / Diterima internal / Ditolak / Perlu revisi | Review beralasan |
| Sumber | v1 / versi aktif baru | Simulasi perubahan; draft lama perlu ditinjau |
| Follow-up | belum selesai / selesai | Catat tugas, tandai selesai |

## Nonfungsional dan rilis
Target: desktop 1440×900, ukuran 320–1920 px, keyboard, reduced motion, font lokal, tidak ada koneksi AI/layanan eksternal. Build dan unit test menjadi pemeriksaan minimum. Browser E2E serta review visual adalah gerbang yang belum lulus karena lingkungan tidak mengizinkan server dan Chromium; jangan menganggap breakpoint telah diverifikasi secara visual.

## Keputusan terbuka / batas versi ini
Demo belum mengimplementasikan autentikasi nyata, API async versioned dan idempotency lintas klien, persistensi, notifikasi, consent pemrosesan AI produksi, verifikasi berkas, atau RBAC backend. Formulir pengiriman meminta consent, tetapi asisten lokal masih menggunakan skrip deterministik. P2 adalah fixture demonstrasi, bukan analisis sungguhan. Pengelolaan SOP masih katalog baca; akun aktif/nonaktif hanya demonstrasi UI. Batch “tanpa pola” mengubah penjelasan fixture, bukan menjalankan pengujian statistik. Belum seluruh kontrak produksi di master prompt diwujudkan; status rinci terdapat dalam matriks dan QA.
