# MATRIX — Status Alur per Halaman

Legenda: **PASS** semua langkah utama tercapai · **PARTIAL** alur utama jalan tetapi ada kontrol rusak · **FAIL** langkah utama tidak dapat diselesaikan.

| Halaman | Alur utama yang diuji | Status | Bukti |
|---|---|---|---|
| Beranda (1440/390) | Pilih cara mulai: cerita, demo, formulir, riwayat; seluruh tautan header/footer | PASS | 19/19 kontrol OK; 390 menu membuka nav; scrollWidth 390 |
| Personalisasi | Pilih persona, kurangi gerakan, lanjut/lewati ke chat | PASS | aria-pressed & label ‘Dipilih’ berpindah; Lanjut/Lewati ke /user/chat |
| Cara melapor | Baca 4 langkah lalu mulai bercerita / isi formulir | PASS | Kedua CTA mendarat di rute yang benar |
| Bantuan | Buka 7 FAQ | PASS | Semua details membuka jawaban |
| Chat | Kirim pesan, saran cepat, tinjau, akhiri sesi | FAIL | Alur berjalan bila sudah ada pesan, tetapi fresh `/user/chat` = 0 chips + Tinjau disabled (buntu). ‘Tinjau aduan’ BLOCKED saat kosong (alasan tak terlihat) |
| Formulir aduan | Step 1→2→3, validasi, Kembali, tinjau | PASS | Validasi cerita muncul; navigasi maju/mundur konsisten; step 3 → tinjau |
| Tinjau aduan | Ubah informasi, consent, kirim, timeout, kembali | PASS | Consent mengaktifkan Kirim; error timeout + ‘Kembali ke tinjauan’ berfungsi; kirim → penerimaan |
| Penerimaan | Lihat kode, salin, buka status | FAIL | Dalam sesi PASS (kode tampil, CTA ke status), tetapi reload menghapus aduan dan kredensial ditolak |
| Riwayat | Buka aduan dgn kredensial, kode hilang, demo | FAIL | Kredensial demo & fixture PASS; kredensial aduan yang baru dikirim gagal setelah reload |
| Pelacakan aduan | Tab ringkasan/lampiran/percakapan, lengkapi, kunci | PASS | 3 tab berganti; Lengkapi aduan → form; Kunci riwayat → riwayat |
| Lengkapi aduan | Validasi, tinjau, kirim, kembali | PASS | Error saat kosong; kirim → detail + toast; status Diterima |
| Sesi berakhir | Verifikasi ulang | PASS | → /user/riwayat |
| 404 pelapor | Ke beranda | PASS | → /user |
| Informasi umum | Keluar Cepat berakhir di sini | FAIL | Tanpa header/footer/tautan balik; tautan eksternal di tab yang sama |
| Admin: masuk | Pilih peran & masuk | PASS | Petugas → antrean; Admin teknis → /admin/pengguna |
| Admin: antrean | Filter, cari, urut, paginasi, buka detail | PASS | Filter 1/3/1/2; cari SYN-002 → 1 baris; Berikutnya → 2 baris; Sebelumnya disabled |
| Admin: detail aduan | Tab, sub-nav, aksi status, modal tutup | PARTIAL | Semua aksi PASS; tautan ‘Temuan SYN-001’ → 403 untuk Petugas (DEAD) |
| Admin: ruang bukti | Metadata sumber | PASS | Details terbuka |
| Admin: analisis kasus | Susun analisis, simulasi gagal, kembali | PASS | Status ‘Perlu review manusia’ / pesan gagal; kembali ke detail |
| Admin: tindak lanjut | Tambah langkah, tandai selesai, kembali | PASS | Baris tercatat; tombol jadi ‘Selesai’; kembali ke detail |
| Admin: penugasan (supervisor) | Simpan penugasan + alasan | PASS | Validasi required; sukses ‘Penugasan tersimpan…’ |
| Admin: perlu perhatian | Tinjau aduan | PASS | → detail POLA-DEMO-2026 |
| Admin: intelijen | Batch, buka meja temuan | PASS | Batch kecil → rincian ditahan; link → /admin/temuan |
| Admin: review temuan | Pilih klaim, terima/revisi/tolak, versi sumber, konteks | PARTIAL | Semua aksi PASS; ‘Susun ulang draft’ NO-OP saat versi sumber = v1 |
| Admin: jejak aktivitas | Cari aktivitas | PASS | Log terisi dalam sesi (1 baris); pencarian ‘zzz’ → empty state |
| Admin: SOP | Buka & cari pedoman | PASS | Details membuka; cari ‘bukti’ → 1 dokumen |
| Admin: pengguna (teknis) | Toggle status akun | PASS | Label berubah ‘Simulasikan nonaktif’ ↔ ‘Aktifkan demo’ |
| Admin: pengaturan (teknis) | Simpan konfigurasi | PASS | Status ‘Konfigurasi tersimpan untuk sesi ini.’ |
| Admin: 404 | Ke dashboard admin | PASS | → /admin; namun document.title tetap ‘Antrean aduan · POLA Admin’ (MISLEAD) |

**Ringkasan:** 23 PASS · 2 PARTIAL · 4 FAIL dari 29 halaman/alur.

Catatan: status FAIL untuk Penerimaan & Riwayat berasal dari akar yang sama (store demo in-memory), bukan dua bug terpisah.
