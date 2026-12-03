# POLA — Portal Pelapor Desktop

Implementasi mengikuti PRD Portal Pelapor Desktop, menggantikan seluruh konsep manajemen proyek sebelumnya.

## Arah visual

Portal layanan publik yang tenang, hangat, dan berorientasi tindakan. Beranda 1440px menggunakan komposisi asimetris: ilustrasi lembar cerita di kiri, judul dan composer di kanan. Teks panjang, form, dan kronologi tetap rata kiri. Tidak ada sidebar workspace, KPI fiktif, foto korban, atau logo lembaga.

- Inter lokal untuk tipografi; font fallback tersedia.
- Biru utama #173B65, teks #202638, lavender #F0EBF8, permukaan #F3F6FA.
- Marun #8B3046 untuk Keluar Cepat, kuning pucat untuk kelengkapan, hijau lembut untuk konfirmasi.
- Composer beraksen garis biru, radius 16px, shadow ringan.
- Header sticky menjaga Keluar Cepat tetap tersedia, termasuk ketika dialog Akhiri sesi terbuka.
- Container utama 1200px; desain diperiksa pada 1280, 1440, dan 1536px.

## Struktur

Beranda → chat sementara atau formulir → tinjauan → persetujuan → konfirmasi → verifikasi → detail → kelengkapan. Bantuan, Cara melapor, sesi berakhir, dan halaman netral tersedia.

## Aset

Ilustrasi lokal dibangun dengan CSS. Ikon Lucide. Font Inter dan lisensi OFL tersedia pada public/fonts. Tidak ada request font eksternal saat runtime.

## Batas demo

AI adalah simulasi bertahap. Ringkasan mempertahankan cerita yang disampaikan, bukan hasil analisis model eksternal. Data hanya ada dalam memori aplikasi; Quick Exit berpindah dokumen dan menghapus sesi demo yang aktif. Tidak ada klaim autentikasi atau perlindungan produksi.

## Pembaruan sesuai arahan pengguna

Halaman chat memakai pola AI chat umum: shell selebar dan setinggi viewport, sidebar percakapan sementara, teks asisten tanpa bubble besar, bubble pelapor di kanan, dan composer terpusat di bawah. Lebar teks dibatasi agar nyaman dibaca. Halaman non-chat mempertahankan layout portal. Header dan Keluar Cepat tetap tersedia.


## Revisi proposal 2 Desember 2026

Arah desain: navy #173B65, teks #202638, putih #FFFFFF, lavender #F0EBF8, permukaan #F3F6FA, maroon #8B3046 untuk keluar cepat. Inter lokal menjaga konsistensi dan keterbacaan. Motif kertas berlapis menjadi titik visual beranda; workspace chat, formulir dan tracking tetap tenang.

Komposisi desktop: header penuh, hero ilustrasi kiri dan cerita kanan; workspace menggunakan sidebar 240 px dan konten dengan panjang baris terbatas. Komponen demo tidak mengklaim adanya petugas nyata. CTA cerita sintetis membantu pengunjung mencoba alur tanpa mengarang kejadian pribadi.

Review brief: hindari dashboard statistik untuk pelapor; gunakan satu motif merek dan tiga langkah pelaporan yang bermakna. Transkrip opsional, identitas minimum tidak dipaksakan, dan status mengikuti tindakan demo. Full-screen tetap memberi akses ke konten pada viewport pendek dan sempit.

## Workspace petugas — 3 Desember 2026

Sidebar navy membedakan ruang operasional dari portal pelapor, dengan logo, Inter, lavender dan komponen input yang sama. Antrean memakai tabel narasi, empat hitungan status nyata dari state demo, pencarian, filter dan empty state. Tidak ada grafik atau angka dampak rekaan.

Detail menggunakan komposisi dokumen di kiri dan tindakan di kanan. Status dan Case ID terlihat di header. Tab Ringkasan/Bukti/Pelengkapan/Riwayat memisahkan narasi, lampiran lokal, tambahan berversi dan jejak tindakan. Label sumber narasi tidak mengklaim verifikasi bukti. Panel tindakan menjelaskan apakah input bersifat internal atau publik sebelum disimpan.

Pada layar sempit panel tindakan turun ke bawah. Tabel boleh digeser di dalam kontainernya tanpa menggeser seluruh halaman. Tombol submit dapat dijangkau pada viewport desktop pendek. Persona petugas fiktif Nadia digunakan hanya sebagai simulasi peran.


## Shell user dan admin terpisah

Portal `/user` mempertahankan navigasi publik. Workspace `/admin` memakai header POLA Admin khusus dengan identitas lingkungan demo; tidak mewarisi header/footer pelapor. Shortcut lintas peran di kedua tampilan dihapus. Kontrol perubahan status hanya tersedia di admin. Palet dan font tetap konsisten sebagai satu merek.
