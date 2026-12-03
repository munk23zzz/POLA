# POLA V4 — design system

Arah: ruang bercerita dan meja pemeriksaan bukti. Portal lapang dengan ilustrasi lembar cerita; workspace menggunakan sidebar navy, dokumen putih, hierarki sumber/klaim/tindakan dan lavender untuk konteks. Tidak memakai statistik pemasaran atau klaim keamanan rekaan.

| Token | Nilai | Fungsi |
|---|---|---|
| Navy | #173B65 | Navigasi dan tindakan primer |
| Text | #202638 | Isi utama |
| Muted | #536176 | Penjelasan dan metadata |
| Surface | #F3F6FA | Permukaan pendukung |
| Lavender | #F0EBF8 | Konteks dan batas interpretasi |
| Maroon | #8B3046 | Keluar cepat dan error |

Font Inter lokal 400/500/600/700. Body 16 px, label 14 px, tabel 14 px, judul 28–40 px, hero adaptif. Grid detail 1.6fr/1fr; menumpuk pada <=1000 px. Admin sidebar 240 px; menu dapat dibuka/tutup pada <=650 px. Tabel memiliki scroll lokal. Tombol baru min-height 44 px; fokus outline 3 px dengan offset. Status selalu memiliki teks, tidak hanya warna.

Komponen lama digunakan kembali: Modal dengan pengelolaan fokus, PageTitle, Field, Badge, EmptyState. Komponen baru memakai CSS Module Workspace untuk panel, tabel, review, note, persona dan empty state. Semua tombol berlabel; disabled acceptance temuan disertai alasan. Dialog konfirmasi penutupan tetap tersedia.

Motion baru hanya feedback pointer press: scale .98 / 120ms / cubic-bezier(.23,1,.32,1). Tidak ada reveal dekoratif pada narasi, tabel, atau quick exit. Hover hanya fine pointer. Keyboard tidak menggunakan scale. Preferensi sistem reduced motion dan pilihan manual personalisasi mematikan gerakan. Tampilan persona mengubah ikon pendamping, bukan identitas/kualitas layanan.

## Review perubahan
| Before | After | Why |
|---|---|---|
| Satu peran petugas dengan antrean universal | Peran dan scope penugasan/tenant demo | Memperlihatkan batas akses sesuai proposal |
| Sidebar hanya satu menu | Navigasi operasional dengan pilihan peran dan menu mobile | Modul lengkap tetap mudah dijangkau |
| Sumber dan temuan belum memiliki meja review | Klaim dan kutipan berdampingan dengan alasan keputusan | Dukungan sumber dapat diperiksa |
| Penghentian request ditandai answered | State cancelled terpisah | Tidak menyatakan pelapor telah menjawab |

Review kode selesai; visual, kontras otomatis dan feel-check di browser masih perlu dijalankan di lingkungan yang mendukung browser.
