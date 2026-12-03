# QA frontend POLA — 3 Desember 2026

Sumber produk: PRD versi 2.0 dan proposal utama revisi 2 Desember 2026 dalam docs/resources.

## Hasil aktual

- Build TypeScript/Vite berhasil.
- 5 unit tests lulus: minimum narasi, consent/transkrip opsional, kredensial, lampiran, pelengkapan tanpa menimpa data awal.
- 12 Playwright tests lulus (26,9 detik): chat–review–kirim–kunci–verifikasi–pelengkapan; form; timeout; akses salah; quick exit/back; upload/hapus; AI failure; editing; aksesibilitas otomatis; fullscreen desktop; pengiriman parsial tanpa identitas/transkrip; status berdasarkan tindakan simulasi; reflow.
- Layout diuji pada 1280×720, 1440×900, 1920×1080; overflow juga diperiksa pada 390×844, 768×720, 1366×768.
- Screenshot desktop beranda/tracking dan mobile chat diperiksa visual. Label dekoratif ilustrasi yang bertumpuk dibuang setelah review visual; tidak memengaruhi alur.
- Pemeriksaan axe pada layar yang tercakup tidak menemukan pelanggaran rule yang diuji. Bukan sertifikasi WCAG atau audit screen reader menyeluruh; zoom 200% belum diuji khusus.

## Penyesuaian terhadap proposal

- Portal fokus kekerasan/perundungan/pelecehan, bukan creative workspace.
- Cerita demo SYN-001 dapat dimulai dari beranda.
- Identitas tidak dipaksa pada demo; minimum narasi + consent.
- Persetujuan transkrip terpisah dan opsional; tanpa izin, messages tidak dimasukkan ke record aduan.
- Status awal Diterima, tidak mengklaim petugas sudah memeriksa. Mulai review melalui tindakan simulasi eksplisit.
- Pelengkapan menjadi record tambahan dan timeline baru. Narasi/waktu/lokasi awal tidak ditimpa; menunggu review demo.
- Tidak ada API eksternal, penyimpanan permanen, AI sesungguhnya atau petugas nyata.

## Cakupan yang belum diimplementasikan

Frontend ini mencakup portal pelapor serta workspace petugas demo untuk review, permintaan kelengkapan, perubahan status dan jejak tindakan. Assignment/supervisi dan otorisasi workspace produksi, tujuh agen backend, Privacy Gateway, otorisasi produksi, evidence verification, RCA, n8n, dan integrasi institusi tidak diimplementasikan dalam demo ini. Kontrol akses di memory frontend hanya demonstrasi UX, bukan keamanan layanan produksi.

Reload menghapus aduan baru. Fixture publik tersedia kembali. Gunakan data fiktif saja.


## Penambahan dashboard petugas

Workspace `/petugas` dan detail `/petugas/aduan/:reference` kini tersedia. Kasus bawaan bertambah menjadi tiga dengan status berbeda. Semua kasus dianggap ditugaskan kepada satu petugas demo.

Tiga tes browser tambahan memeriksa:

- Review → permintaan pertanyaan khusus → beralih ke pelapor → mengirim jawaban → membaca pelengkapan → tindak lanjut → penutupan terkonfirmasi; catatan internal tidak bocor ke timeline pelapor.
- Pencarian, filter kosong, validasi alasan, keluar sesi petugas dan axe pada detail.
- Layout antrean/detail pada 1280×720, 1440×900, 1920×1080, 390×844; tombol tindakan tetap terjangkau.

Unit tests tambahan mencakup transisi yang ditolak, pemisahan catatan internal, pertanyaan kosong, jawaban ulang, narasi awal yang tetap utuh, dan penutupan dengan alasan. Diagram proses dan batas pemrosesan dalam PRD tetap berlaku; ini tidak mengimplementasikan backend, autentikasi, agen, notifikasi eksternal atau tenant isolation.

Screenshot: `petugas-dashboard.png` dan `petugas-detail.png`. Review visual menemukan kontras sidebar yang perlu diperbaiki; axe kemudian lulus. Posisi label tersembunyi header tabel diperbaiki agar tidak menyebabkan overflow dokumen di mobile.

Hasil akhir setelah integrasi dashboard: build berhasil, **7 unit tests dan 15 Playwright tests lulus** (29,7 detik untuk browser). Pemeriksaan terakhir memakai source yang sudah mencakup perbaikan label kontrol, kontras dan overflow.

## Verifikasi pemisahan user/admin

Portal kini berada di `/user` dan workspace di `/admin`. Header, navigasi, judul dokumen, dan akses masuk demo berbeda. URL `/petugas/*` dialihkan ke admin; `/` dialihkan ke user. Tombol/menu admin dan tindakan petugas di portal dihapus. Shortcut menyeberang peran di dashboard juga dihapus.

Build lulus; 7 unit tests dan 16 Playwright tests lulus (30,0 detik). Tes khusus memeriksa URL, judul dokumen, tidak adanya header publik pada admin, tidak adanya menu admin pada user, serta redirect URL lama. Tes lintas peran memakai navigasi SPA dari harness agar mempertahankan state memori tanpa menambahkan menu lintas peran ke UI. Ini bukan pengujian autentikasi backend atau sinkronisasi antar-tab.


## Hasil final audit 3 Desember 2026

Format check, build TypeScript/Vite dan 7 unit tests lulus. Seluruh 23 tes browser lulus dalam 39,9 detik setelah perbaikan menu mobile dan race fokus. Screenshot admin dan mobile diperiksa visual. Dua tes motion memeriksa keyboard/reduced motion dan penutupan dialog. Vitest diperbarui ke 5.1.2; npm melaporkan 0 kerentanan pada instalasi dependency terakhir. Ini hasil pemindaian saat itu, bukan jaminan keamanan menyeluruh.

Skill desain/motion MIT terpasang project-local dengan revision pin; lihat SKILLS.md. Source diformat dan workspace IDE disertakan.
