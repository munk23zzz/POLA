# Pelapor dan Petugas: panduan migrasi POLA

## Peta fitur dan kriteria penerimaan

Kolom lama merujuk pada model sebelum migrasi (`workspace.ts`, `SessionProvider.tsx`, router, `OperationsPages.tsx` dan `IntelligencePages.tsx`). Kolom baru adalah keputusan produk; kolom uji menyatakan perilaku yang harus dibuktikan, bukan hasil tes.

| Fitur | Akses lama | Keputusan baru | Uji penerimaan |
|---|---|---|---|
| Chat/formulir, tinjauan, struk dan pelacakan | Pelapor tanpa akun | Tetap `user`; verifikasi dengan referensi dan kode | Kirim dengan persetujuan, buka status dengan kode yang benar; kode salah tidak membuka aduan. Footer dan struk tidak memberi pintasan staf. |
| Antrean, detail, narasi, bukti dan analisis kasus | Petugas lama hanya kasus yang ditugaskan kepadanya; supervisor dalam lingkup tenant | Petugas mewarisi lingkup supervisor, bukan akses lintas tenant | Buka aduan milik rekan; kasus beda tenant tidak muncul dan tidak bisa dibaca lewat URL langsung. Bedakan bukti dari klaim yang belum didukung. |
| Kelengkapan, tindak lanjut dan status | Staf operasional sesuai lingkup kasus | Satu Petugas dapat menangani kasus sampai ditutup | Minta informasi, baca jawaban pada referensi yang sama; narasi awal tetap utuh. Catat tindak lanjut, ubah status dengan pesan publik dan konfirmasi penutupan. |
| Penugasan dan prioritas | Supervisor mengubah penanggung jawab; eskalasi menyebut jabatan | Tugaskan ke orang dengan alasan. Untuk prioritas pilih **Tandai untuk ditinjau**; untuk pemeriksaan independen **Minta tinjauan petugas lain** | Ubah penanggung jawab tanpa berganti peran. Alasan kosong ditolak; bila aturan melarang tinjauan sendiri, pertahankan penolakannya. Penandaan bukan persetujuan atau notifikasi. |
| Review temuan | Supervisor | Petugas menilai sumber, versi dan alasan | Tolak penerimaan klaim tanpa dukungan atau sumber kedaluwarsa; simpan alasan keputusan. |
| Analisis agregat | Supervisor | Petugas, dengan perlindungan kelompok kecil | Bandingkan filter kelompok <5 dan ≥5; periksa juga penyembunyian pelengkap agar nilai tersembunyi tidak dapat dihitung balik. |
| Audit dan katalog SOP | Audit sesuai lingkup, SOP operasional | Pertahankan jejak tindakan dan katalog baca; jangan ubah nama pelaku lama | Cari tindakan dengan aktor dan alasan aslinya; catatan internal tidak tampil pada status Pelapor. Buka SOP tanpa akses konfigurasi. |
| Pengguna dan pengaturan sistem | Khusus admin teknis | Hapus halaman dan kemampuan, bukan hanya tautan menu | Coba jalur `pengguna` dan `pengaturan` pada awalan `/admin` dan `/petugas`; isi teknis tidak dimuat, termasuk sesudah masuk. |
| Masuk dan keluar | Pemilih tiga peran, sesi lama `pola-staff`/`pola-staff-role` | Satu sesi staf berversi dengan aksi **Masuk ke ruang petugas** dan keluar | Uji `petugas`, `supervisor`, `teknis` lama serta nilai rusak/tidak dikenal: semuanya kembali ke pintu masuk, tanpa menghapus aduan, draf atau preferensi Pelapor. |

## Cara memeriksa perjalanan yang sama

1. Dari `http://localhost:5187/user`, gunakan data sintetis. Periksa gerbang **Sebelum bercerita** tanpa sidebar, lanjutkan lewat chat atau formulir, tinjau isi dan pilihan transkrip, lalu kirim. Simpan referensi dan kode dari struk.
2. Buka `http://localhost:5187/petugas` secara eksplisit. Sebelum masuk, isi kasus tidak boleh tampil sekilas. Masuk tanpa memilih jabatan, temukan referensi tadi, periksa bukti dan minta kelengkapan.
3. Sebagai Pelapor, buka status dan jawab. Sebagai Petugas, baca jawabannya, catat tindak lanjut internal dan perbarui status. Buka kembali status Pelapor: pesan publik terlihat, catatan internal tidak. Ulangi dengan sesi terpisah dan catat apakah perlu memakai browser/profil yang sama. Penyimpanan browser bukan sinkronisasi antarpengguna, pembatas frontend bukan autentikasi produksi, dan tidak ada pengiriman ke petugas nyata.
4. Buka tautan lama `/admin/aduan/<referensi>/bukti?asal=antrean#lampiran`. Tujuan operasional `/petugas/...` harus mempertahankan referensi, bagian, query dan hash tanpa berputar. Periksa akses langsung, refresh, tab baru, logout lalu Back. Tidak ada isi kasus tanpa sesi berlaku.
5. Periksa desktop dan ponsel: sidebar, fokus keyboard, nama tombol dan dialog. Jalankan `npm run typecheck`, `npm test`, `npx playwright test`, lalu `VITE_BASE=/POLA/ npm run build`. Sajikan hasil build di bawah `/POLA/` dan buka langsung `/POLA/petugas/aduan/<referensi>`; tes dev server tidak menggantikan tes subpath ini.

## Bukti dan batas dokumen

Simpan screenshot baru dari tes desktop dan ponsel di `docs/qa-dua-peran/screens/`. Catat skenario, ukuran viewport, hasil aktual (lulus/gagal/belum diuji) dan nama berkas setelah tes berjalan. Angka QA lama dan gambar di `docs/qa-desain-awal/screens/` atau `docs/qa-v3/` bukan bukti migrasi. Pemeriksaan aplikasi di atas **belum dijalankan dalam pekerjaan dokumentasi ini**.

Panduan ini menggantikan keputusan peran/rute pada PRD, matriks dan laporan V3/V4 sebelumnya. Istilah lama masih sah untuk alias URL, migrasi sesi, uji regresi, atribusi audit dan arsip. Jangan menyunting proposal asli atau arsip. Untuk lampiran eksternal, pemilik publikasi perlu mengganti screenshot/wireframe pemilih tiga peran, navigasi admin teknis dan eskalasi supervisor dengan hasil QA baru sebelum menerbitkan ulang, terutama pada lampiran portal dan ruang petugas. Jangan menyalin screenshot lama sebagai hasil baru.
