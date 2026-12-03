# Audit UI/UX POLA

Tanggal: 3 Desember 2026. Cakupan: frontend demo portal `/user` dan workspace `/admin`, dibandingkan PRD versi 2.0 serta proposal utama revisi 2 Desember 2026. Penilaian ini bukan sertifikasi aksesibilitas, keamanan backend, ataupun validasi layanan nyata.

## Hasil review dan perbaikan

| Before | After | Why |
|---|---|---|
| CSS lama menyembunyikan link mobile meski menu terbuka | Link Bantuan/Cara melapor/Riwayat dapat diakses; Escape mengembalikan fokus ke Menu | Navigasi harus tersedia pada perangkat kecil |
| Fokus judul dipindahkan pada frame berikutnya | Fokus dipasang saat commit layout halaman | Menghindari fokus mengambil alih setelah pengguna menekan panah/tab |
| Tidak ada motion contract yang terpisah | Token 160 ms untuk press, 200 ms feedback, 250 ms dialog | Konsisten dan mudah diedit tanpa animasi dekoratif |
| Dialog muncul tanpa feedback pointer | Opacity + scale 0,96→1, kurva ease-out, cancellable | Membantu pengguna mengenali dialog tanpa menunda tindakan |
| Motion tidak membedakan cara input | Keyboard dan reduced motion langsung; keluar cepat selalu langsung | Cocok untuk tugas sensitif dan penggunaan berulang |
| Kode komponen panjang dalam satu baris | Source diformat, formatter terkunci dan format-on-save tersedia | Memudahkan review serta editing di IDE |
| Proyek belum memiliki workspace/task IDE | Workspace, tasks, launch configs, editorconfig dan Node version tersedia | Proyek dapat dijalankan tanpa menebak perintah/lokasi |

## Kesesuaian fitur dengan UI

| Kelompok PRD | UI yang tersedia | Verifikasi / batas |
|---|---|---|
| FR-01–05: masuk, cerita, safety, klarifikasi, form | Beranda, chat, pertanyaan bisa dilewati, form alternatif, menu mobile | E2E narasi singkat/parsial, perpindahan form, exit; safety masih respons skrip, bukan deteksi AI tervalidasi |
| FR-06–09: review, consent, registrasi, bukti | Tinjauan editable, identitas opsional demo, izin transkrip terpisah, lampiran opsional | Test consent, timeout, upload/remove; registrasi memori, bukan transaksi server |
| FR-10–13: tracking, tambahan, safe exit | Referensi + kode, timeline, pertanyaan spesifik, tambahan terpisah, kunci sesi | Uji kode salah, akses langsung, keyboard tab, supplement, exit/back; bukan otorisasi produksi |
| FR-14/16: antrean dan tindak lanjut | Filter/pencarian, detail, review, permintaan tambahan, status, penutupan terkonfirmasi | Seluruh kasus ditugaskan ke persona demo; assignment lintas petugas belum tersedia |
| FR-15/17/18: analisis dan intelligence | Narasi dengan penanda sumber dan ketidakpastian; bukti lokal belum diverifikasi | Agen, RCA, Findings, Verification belum diimplementasikan; UI tidak mengklaim hasil analisis nyata |
| FR-19/20: akses dan audit | Shell terpisah, masuk demo, catatan internal terpisah dari timeline publik | Jejak tindakan frontend; belum RBAC/tenant isolation atau audit server |
| FR-21/22: notifikasi dan persona | Feedback lokal atas tindakan, satu persona petugas fiktif | Notifikasi eksternal serta kustomisasi persona AI belum tersedia |

Fitur yang tidak tersedia tidak diberikan CTA yang seolah dapat dijalankan. Informasi yang belum diketahui tetap ditandai. Perubahan status dari Diterima dibatasi sampai review; kasus tertutup tidak dapat diedit lewat tindakan demo. Permintaan yang masih menunggu jawaban memiliki penjelasan, bukan tombol aktif yang selalu gagal.

## Motion contract

- **Tujuan:** feedback dan pengenalan perubahan state, frekuensi sesekali untuk dialog. Tidak ada animasi cerita, daftar kasus, angka status, atau keyboard navigation.
- **Implementasi:** `src/interaction.css` dan entry dialog di `src/ui.tsx`. Press 160 ms, feedback 200 ms, modal 250 ms; kurva `cubic-bezier(.23,1,.32,1)`.
- **Aksesibilitas:** reduced motion dan input keyboard meniadakan gerak. Focus ring tetap terlihat; feedback tidak bergantung pada gerak saja.
- **Interupsi:** animasi dialog dibatalkan saat unmount. Tutup/Escape/keluar cepat langsung tanpa menunggu exit animation, untuk menjaga kendali pengguna.
- **Performa:** opacity/transform, tanpa animasi ukuran layout, library runtime tambahan, atau animasi berulang.

## Bukti pengujian

Suite mencakup alur pelapor dan petugas, isolasi shell, upload, gagal respons, consent, status, keyboard/fokus, mobile menu, pengiriman parsial dan reduced motion. Viewport: desktop 1280×720, 1440×900, 1920×1080; mobile/tablet 375×812, 390×844, 768×900. Ukuran 720×450 digunakan untuk reflow sempit; tidak diklaim sebagai pengujian browser zoom 200% yang sebenarnya.

Axe dijalankan pada halaman utama dan detail admin dengan rule yang dipilih; tidak menggantikan pengujian screen reader manual. Pengujian motion memeriksa reduced-motion/keyboard, batas durasi yang tersedia dan penutupan langsung; bukan benchmark FPS pada semua perangkat.

## Yang masih perlu untuk produksi

Backend, autentikasi, penyimpanan privat, sinkronisasi lintas tab, kebijakan retensi, tujuh agen, protokol keselamatan, SOP mitra, integrasi layanan serta evaluasi pengguna nyata belum ada. Jangan memakai demo sebagai kanal pengaduan nyata. Data kembali ke fixture awal saat reload atau tab baru.


## Hasil final audit 3 Desember 2026

Format check, build TypeScript/Vite dan 7 unit tests lulus. Seluruh 23 tes browser lulus dalam 39,9 detik setelah perbaikan menu mobile dan race fokus. Screenshot admin dan mobile diperiksa visual. Dua tes motion memeriksa keyboard/reduced motion dan penutupan dialog. Vitest diperbarui ke 5.1.2; npm melaporkan 0 kerentanan pada instalasi dependency terakhir. Ini hasil pemindaian saat itu, bukan jaminan keamanan menyeluruh.

Skill desain/motion MIT terpasang project-local dengan revision pin; lihat SKILLS.md. Source diformat dan workspace IDE disertakan.

## Update V4 — 3 Desember 2026

Penambahan: persona + motion preference, scope peran/tenant demo, penugasan, follow-up, audit, katalog SOP, akun/config, temuan dan intelijen sintetis. Diagram proposal V4 telah dilihat. Lihat FEATURE-MATRIX-V4.md untuk batas implementasi.

Build dan unit akan dicatat pada QA-V4.md. Server lokal ditolak EPERM; Chromium headless ditolak sandbox_host_linux Operation not permitted. Tidak ada screenshot baru yang terverifikasi, dan tidak ada klaim regresi browser/aksesibilitas lulus. Preview mandiri disiapkan agar pengguna dapat membuka HTML tanpa server.
