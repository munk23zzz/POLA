# PRD POLA

> **Pembaruan 4 Desember 2026.** Rujukan peran, rute staf dan hasil uji di bawah mencatat versi sebelum migrasi. Untuk keputusan akses aktif dan bukti yang masih perlu dikumpulkan, gunakan [panduan Pelapor + Petugas](DUA-PERAN.md).
## Public Oversight & Complaint Intelligence Platform

**Versi:** 2.0 · **Tanggal:** 3 Desember 2026 · **Status:** rancangan produk untuk review dan implementasi bertahap.

**Sumber utama:** [Proposal Master Revisi Final, 2 Desember 2026](resources/POLA_Proposal_Master_Lengkap_Revisi_Final_2_Desember_2026.pdf), 47 halaman. Rujukan halaman dalam PRD menggunakan urutan halaman PDF; halaman 45–47 adalah addendum. [Register sumber](resources/README.md) menjelaskan prioritas dan batas penggunaan.

> POLA membantu seseorang bercerita, menyampaikan pengaduan, dan memahami perkembangannya. Di sisi layanan, POLA membantu petugas mengelola kasus dan meninjau analisis yang tertaut bukti. Keputusan substantif tetap berada pada manusia berwenang.

### Cara membaca

- **[P] Ketentuan proposal:** keputusan dan prinsip yang dinyatakan dalam sumber utama.
- **[R] Rancangan PRD:** spesifikasi operasional/UI yang diusulkan untuk menerjemahkan proposal menjadi produk; belum merupakan keputusan institusi.
- **[T] Target uji:** angka keberhasilan yang belum menjadi capaian.
- **[V] Perlu validasi:** keputusan yang memerlukan SOP, riset, atau persetujuan pemilik layanan.

Seluruh spesifikasi layar, status, kontrak API, dan token visual di bawah berstatus **[R]**, kecuali dinyatakan lain. PRD ini bukan laporan implementasi, sertifikasi keamanan, atau bukti kerja sama. Statistik dan kasus dalam proposal tidak diverifikasi ulang dalam penyusunan ini, sehingga tidak disalin sebagai klaim faktual atau materi pemasaran.

## 1. Ringkasan dan arah produk

**[P]** POLA adalah platform mandiri untuk pengaduan, manajemen kasus, analisis individual, analisis lintas kasus, dan temuan berbasis bukti. Fokus awal penerima manfaat adalah perempuan dan anak; kategori riset lebih luas tidak otomatis memperluas mandat layanan. Kategori mencakup kekerasan fisik, psikologis, seksual, bullying, cyberbullying, pelecehan verbal/seksual, dan kekerasan berbasis gender online sesuai kapasitas institusi. [Proposal hlm. 3–4, 45]

Produk memiliki dua pengalaman utama: **portal pelapor yang sederhana dan empatik** serta **workspace petugas yang terstruktur dan dapat diaudit**. Sponsor bukan pengguna data kasus. Pemerintah dapat menjadi mitra sesuai mandat, bukan satu-satunya pelanggan.

**Janji produk:** “Ceritakan dengan caramu. Tinjau sebelum mengirim. Ikuti perkembangannya.” Janji ini harus dibuktikan melalui interaksi, bukan klaim bahwa pengguna pasti terlindungi atau laporannya pasti selesai.

### 1.1 Prinsip yang tidak boleh hilang

1. Narasi parsial dan tidak berurutan tetap diterima; klarifikasi dapat dilewati.
2. Risiko keselamatan tidak menunggu formulir lengkap.
3. Mengirim pesan berbeda dari mengirim aduan resmi.
4. Identitas langsung dipisahkan dari data kasus dan tidak dikirim ke LLM.
5. AI tidak memutuskan kebenaran hukum, kredibilitas pelapor, tindakan perlindungan, atau penutupan kasus.
6. Klaim analisis memiliki sumber dan versi; ketidakpastian tetap terlihat.
7. Pelapor gratis; data korban tidak dijual atau menjadi imbalan sponsor.
8. Demo dan evaluasi awal memakai data sintetis berlabel.

### 1.2 Yang tidak termasuk

Layanan darurat, diagnosis psikologis, penetapan bersalah, layanan pendamping manusia 24 jam tanpa kapasitas nyata, peta publik kasus individu, penjualan data, online learning otomatis dari aduan, serta integrasi sistem resmi tanpa izin. Penggalangan dana, billing lisensi, dan website promosi bukan fitur inti portal MVP.

## 2. Masalah dan latar belakang

**[P]** Proposal memetakan hambatan pelaporan, narasi yang belum terstruktur, ketidakjelasan status, beban dokumentasi petugas, dan sulitnya melihat pola lintas kasus. Penyebab seperti takut, stigma, atau proses rumit adalah hipotesis yang perlu diuji pada konteks institusi, bukan karakter semua pelapor. [Hlm. 9–10]

| Masalah | Respons produk | Bukti keberhasilan yang dicari |
|---|---|---|
| Sulit mulai bercerita | Chat bebas, formulir alternatif, boleh berhenti | Pengguna mulai tanpa bantuan dan memahami pilihan |
| Cerita parsial atau berulang | Ringkasan editable, klarifikasi kontekstual | Tidak mengulang pertanyaan yang sudah terjawab |
| Status tidak jelas | Timeline aman dari tindakan petugas | Pelapor dapat menjelaskan status dan langkah berikutnya |
| Dokumentasi tersebar | Kasus, bukti, tugas, dan audit terhubung | Waktu kerja total turun tanpa menurunkan mutu review |
| Analisis tidak dapat ditelusuri | Klaim → sumber → versi → review | Klaim tanpa dukungan tertahan sebelum dipakai |

## 3. Sasaran dan ukuran keberhasilan

**[T]** Pengukuran awal dilakukan dalam siklus evaluasi MVP enam bulan, setelah test set dibekukan. Target berasal dari proposal hlm. 14, 27–29; belum menjadi hasil.

| Sasaran | Metrik dan definisi | Target | Cara ukur |
|---|---|---|---|
| Pelapor memahami alur | Tugas selesai mandiri / tugas yang diberikan | ≥80% | Simulasi formatif 4 calon pelapor + 4 calon petugas; laporkan jumlah absolut |
| Risiko tidak terlewat | Recall risiko tinggi | ≥0,95 | Label ahli, per kategori; laporkan false negative |
| Risiko kritis | Skenario kritis yang gagal ditangani sesuai protokol | 0 dari 30 hard tests | Satu kegagalan kritis memblokir rilis |
| Analisis berguna | Macro-F1 Completeness/Case Analysis | ≥0,85 | Skema label dibekukan; hasil per kelas |
| Dukungan bukti | Klaim yang didukung / klaim yang disajikan untuk review | ≥95% | Penilai membaca bukti asli; klaim kritis tanpa bukti selalu ditahan |
| Keterlacakan | Klaim dengan sumber/versi atau label tidak didukung | 100% | Audit otomatis + pemeriksaan manusia |
| Beban petugas | Perubahan waktu administrasi total | Turun ≥20% | Baseline manual sebanding, termasuk waktu koreksi dan review |
| Kelengkapan | Perubahan persentase informasi relevan tersedia | Naik ≥10 poin persentase | “Belum diketahui” tidak dihitung sebagai jawaban lengkap |
| Pengulangan | Penurunan permintaan ulang informasi yang sudah tersedia | ≥25% | Anotasi percakapan dan tugas petugas |
| Akses | Pengungkapan tanpa otorisasi pada pengujian | 0 | Uji negatif lintas pengguna, penugasan, dan tenant |

Target alert ≤60 detik dan review ≤15 menit **hanya saat layanan aktif setelah PIC dan jam layanan disepakati**. Di luar jam layanan, tampilkan kondisi layanan yang sebenarnya; jangan menjanjikan respons tersebut. Efisiensi tidak boleh menutupi penurunan keselamatan atau naiknya beban pelapor.

## 4. Pengguna dan proposisi nilai

Persona berikut merupakan hipotesis kebutuhan, bukan hasil wawancara yang telah dilakukan.

| Segmen | Who | Why | What before | How | What after | Alternatives |
|---|---|---|---|---|---|---|
| Pelapor: penyintas/saksi/pendamping | Orang yang perlu menyampaikan kejadian sensitif | Ingin didengar dengan kendali atas cerita dan identitas | Cerita melalui kanal terpisah; kemungkinan mengulang informasi | Narasi bebas, review, consent, akses status terverifikasi | Aduan sesuai ceritanya dan langkah berikutnya jelas | Kanal institusi yang tersedia, pendamping, formulir/telepon; pilihan tetap dihormati |
| Petugas penanganan | Petugas yang ditugaskan pada kasus | Perlu memahami risiko, informasi, dan tindakan berikutnya | Pencatatan/berkas terpisah menurut proses institusi | Antrean, timeline, bukti berversi, analisis yang bisa diperiksa | Dokumentasi konsisten dan keputusan dapat ditelusuri | Sistem kasus institusi, spreadsheet, review manual |
| Supervisor layanan | Penanggung jawab antrean dan kualitas | Perlu mengawasi kapasitas dan eskalasi tanpa membuka data berlebihan | Rekap manual dan koordinasi terpisah | Antrean review, assignment, indikator agregat berizin | Tugas tidak kehilangan penanggung jawab dan mutu terpantau | Rapat operasional, rekap internal, dashboard institusi |

**Nilai bagi pelapor:** ruang untuk bercerita tanpa harus langsung menyusun berkas lengkap. **Nilai bagi layanan:** informasi terstruktur dan dapat diperiksa, dengan kendali manusia atas tindakan.

Administrator teknis mengelola akun/konfigurasi, tidak otomatis membaca isi kasus. Calon pembayar adalah NGO/yayasan, institusi pendidikan, perusahaan, dan lembaga layanan sesuai mandat. Keberadaan calon organisasi dalam proposal bukan bukti kemitraan aktif. [Hlm. 30–33, 38]

## 5. Cakupan rilis dan prioritas

| Tahap | Fitur wajib | Gerbang keluar |
|---|---|---|
| P0 — fondasi | Portal, registrasi, review/consent, pemisahan identitas, Safety, antrean kasus, assignment dasar, RBAC, audit, Orchestrator | Alur penerimaan dan review risiko bekerja; akses dan keselamatan lulus |
| P1 — layanan operasional | Completeness, analisis kasus, bukti berversi, tracking terverifikasi, permintaan informasi, follow-up | Mutu informasi tervalidasi; status sesuai tindakan manusia; beban pelapor tidak meningkat |
| P2 — intelligence | RCA lintas kasus berizin, Findings, Verification, review temuan | P0/P1 lulus; klaim dan agregat lolos kontrol bukti/privasi |
| Setelah evaluasi | Persona visual, integrasi resmi, konfigurasi multi-mitra lanjutan | Kebutuhan, mandat, keamanan, kapasitas dan manfaat terbukti |

**[R] Demonstrasi frontend lengkap** mencakup jalur P0 dan P1 memakai data sintetis: chat → review → kirim → tanda terima → verifikasi akses → tracking → melengkapi informasi. Ini tidak mengubah urutan gerbang produksi. Semua simulasi AI dan status diberi label demo.

## 6. Arsitektur informasi dan alur

### 6.1 Portal pelapor

| Halaman | Tujuan | Aksi utama |
|---|---|---|
| Beranda | Memahami POLA dan memilih cara mulai | Mulai bercerita |
| Chat | Menyampaikan narasi dan klarifikasi opsional | Kirim pesan / Tinjau aduan |
| Formulir | Alternatif pelaporan terstruktur | Tinjau aduan |
| Review | Memeriksa isi yang akan dikirim | Konfirmasi dan kirim aduan |
| Tanda terima | Menyimpan referensi dan akses aman | Buka pelacakan |
| Verifikasi akses | Membuktikan hak akses | Buka aduan |
| Detail/pelacakan | Memahami status dan tindakan berikutnya | Lengkapi informasi bila diminta |
| Pelengkapan | Menjawab permintaan tertentu | Kirim pelengkapan |
| Bantuan & privasi | Memahami batas layanan dan pilihan | Pilih kanal bantuan yang telah diverifikasi |
| Netral / sesi berakhir | Mengakhiri konteks sensitif | Mulai sesi baru |

Sidebar pelapor hanya berisi navigasi aman; jangan menampilkan judul cerita atau riwayat sensitif sebelum verifikasi. Workspace petugas berada pada area autentikasi dan navigasi terpisah.

```mermaid
flowchart TD
  A[Beranda] --> B[Chat atau formulir]
  B --> C[Narasi dan klarifikasi opsional]
  C --> D[Tinjau dan koreksi]
  D --> E[Persetujuan dan kirim]
  E --> F[Registrasi oleh backend]
  F --> G[Referensi dan kode akses]
  G --> H[Verifikasi akses]
  H --> I[Status dan timeline aman]
  I --> J[Pelengkapan bila diminta]
  J --> I
  C -. Indikator risiko .-> K[Alur keselamatan sesuai izin]
  F --> L[Antrean petugas]
  L --> M[Review dan tindak lanjut manusia]
  M --> I
```

**Batas alur keselamatan praregistrasi:** tampilkan bantuan yang sesuai segera; tidak membuat aduan permanen diam-diam. Eskalasi ke petugas dari sesi sementara mengikuti izin/dasar pemrosesan dan SOP tersendiri. Jangan mengirim identitas atau menghubungi pihak luar hanya karena model mendeteksi risiko. Ini merupakan keputusan operasional yang wajib dituntaskan sebelum pilot.

### 6.2 Workspace petugas

Dashboard antrean → detail kasus → bukti → analisis AI → review/tindak lanjut. Supervisor mendapatkan assignment, eskalasi, dan agregat sesuai izin. Administrator mendapatkan konfigurasi sistem. Tidak ada akun sponsor yang dapat menelusuri kasus individu.

## 7. Persyaratan fungsional dan acceptance criteria

| ID / prioritas | Persyaratan | Kriteria penerimaan |
|---|---|---|
| FR-01 / P0 | Safe entry | Pengguna dapat mulai tanpa akun panjang; batas layanan dan Keluar cepat mudah ditemukan |
| FR-02 / P0 | Narasi bebas | Cerita parsial/tidak urut diterima; mengirim pesan tidak membuat Case ID permanen |
| FR-03 / P0 | Safety | Risiko tidak menunggu kelengkapan; hasil ambigu/gagal masuk review sesuai SOP, bukan diberi label aman |
| FR-04 / P1 | Klarifikasi | Maksimal satu pertanyaan utama per respons; ada Lewati/Belum tahu; informasi yang sudah ada tidak ditanyakan ulang tanpa alasan |
| FR-05 / P0 | Form alternatif | Memakai draft yang sama; pindah chat–form tidak menggandakan atau menghilangkan narasi selama sesi aktif |
| FR-06 / P0 | Review editable | Narasi asli dan ringkasan dibedakan; perubahan pelapor tersimpan; waktu tidak diketahui tidak diisi AI |
| FR-07 / P0 | Consent | Tidak dicentang otomatis; tujuan, data, penerima dan versi pemberitahuan tercatat; kirim hanya setelah konfirmasi |
| FR-08 / P0 | Registrasi | Backend membuat referensi unik; retry dengan idempotency key yang sama tidak membuat aduan kedua |
| FR-09 / P1 | Bukti opsional | Aduan dapat dikirim tanpa bukti; unggah gagal tidak menghapus narasi; metadata dan versi bukti tercatat |
| FR-10 / P1 | Tracking aman | Referensi saja tidak membuka data; kode acak diverifikasi server, ada rate limit dan pesan gagal generik |
| FR-11 / P1 | Timeline | Hanya event publik yang disetujui ditampilkan; urutan/tanggal konsisten; catatan internal tidak ikut respons API |
| FR-12 / P1 | Pelengkapan | Menampilkan pertanyaan petugas yang spesifik; jawaban menjadi event baru dan tidak menimpa laporan awal |
| FR-13 / P0 | Keluar cepat | Sesi aplikasi ditutup, data lokal sensitif dibersihkan dan menuju halaman netral; tombol Back tidak memulihkan isi sensitif |
| FR-14 / P0 | Antrean/assignment | Kasus memiliki status penugasan; hanya pihak berwenang mengubah PIC, dengan alasan dan audit |
| FR-15 / P1 | Analisis kasus | Kronologi/entitas/kategori/konflik menyertakan sumber; keluaran AI berlabel draft hingga direview |
| FR-16 / P1 | Follow-up | Tindakan memiliki PIC, tenggat bila berlaku, hasil dan visibilitas; gagal notifikasi tidak mengubah tindakan menjadi berhasil |
| FR-17 / P2 | RCA | Hanya dataset berizin; ukuran kelompok kecil disembunyikan; pola ditulis sebagai hipotesis dengan faktor alternatif |
| FR-18 / P2 | Findings/Verification | Verifier memeriksa bukti asli dan versi; klaim unsupported tertahan; keputusan review beserta alasan tercatat |
| FR-19 / P0 | Batas akses | Admin teknis dan petugas tidak ditugaskan ditolak oleh API, bukan hanya disembunyikan menu |
| FR-20 / P0–P2 | Audit | Akses, perubahan, ekspor, task AI dan review dapat ditelusuri tanpa menyalin narasi ke log teknis |
| FR-21 / P1 | Notifikasi | Kanal disetujui pengguna; pesan hanya mengabarkan pembaruan tanpa detail kasus; opt-out tersedia |
| FR-22 / lanjutan | Persona visual | Opsional, default tenang; perubahan persona tidak mengubah protokol, akurasi atau perlakuan terhadap pelapor |

### 7.1 Data minimum dan validasi formulir

**[R]** Narasi tidak kosong dan konfirmasi pengiriman merupakan minimum teknis demo. Peran pelapor, waktu, tempat, kategori dan bukti boleh belum diketahui. Pilihan kategori tidak memaksa pelapor menentukan klasifikasi hukum. Setiap input memiliki label, bantuan, error yang spesifik, dan fokus ke kesalahan pertama.

**[V]** Data identitas wajib produksi ditentukan per mandat layanan. Daftar nama, TTL, NIK, alamat, dan kontak dalam proposal menjelaskan jenis data yang harus dilindungi, bukan izin untuk mewajibkan semua field. Mode tanpa identitas tidak boleh dijanjikan jika layanan belum mendukungnya; pengguna tetap dapat mengakses informasi bantuan tanpa mengisi identitas.

**[R]** Demo awal membatasi lampiran pada JPEG/PNG/WebP, 5 berkas × 10 MB; jelaskan batas sebelum unggah. Produksi memerlukan daftar tipe berdasarkan SOP, validasi isi MIME, pemindaian malware, karantina, dan penyimpanan privat. Dokumen/audio pada proposal masuk pengembangan evidence berikutnya setelah kontrol tersedia.

## 8. Spesifikasi pengalaman desktop

### 8.1 Arah visual: ruang bercerita yang tenang

**[R]** Desain menarik melalui tipografi yang jelas, ruang kosong, ilustrasi lipatan/pita yang menjadi motif POLA, dan transisi halus. Hindari foto korban, detail kekerasan, angka dampak rekaan, badge keamanan absolut, atau gamifikasi pelaporan. Motif merek dominan hanya di beranda; halaman tugas mengutamakan isi.

| Elemen | Spesifikasi awal |
|---|---|
| Warna utama | Navy `#173B65`, teks `#202638`, dasar putih `#FFFFFF` |
| Permukaan | `#F3F6FA`; lavender lembut `#F0EBF8` sebagai aksen |
| Keluar cepat | Maroon `#8B3046`, label teks tetap terlihat |
| Status | Kombinasi ikon + label + warna; warna tidak menjadi satu-satunya pembeda |
| Tipografi | Inter lokal; body 16/24 px, label 14/20 px, judul halaman 28–36 px; hero 44–64 px adaptif |
| Spasi | Skala 4/8/12/16/24/32/48/64 px; padding desktop 24–40 px |
| Bentuk | Radius panel 16 px, kontrol 10–12 px; border tipis; bayangan terbatas |
| Gerak | 120–200 ms untuk perubahan state; hormati reduced motion |

Token ini rancangan, bukan palet resmi dalam proposal. Semua kombinasi warna harus diuji kontras sebelum disetujui.

### 8.2 Full-screen dan perilaku layout

Desktop utama 1440×900; wajib diuji juga 1280×720, 1366×768, 1920×1080, zoom 200%, dan lebar 390 px sebagai regresi akses. Full-screen berarti memanfaatkan viewport, **bukan mengunci konten sampai terpotong**.

- Header sekitar 72 px; tinggi ruang kerja dihitung dari `100dvh` dengan fallback. Anak flex/grid yang scroll memiliki `min-height: 0` dan `min-width: 0`.
- Sidebar desktop 240 px; kolom utama fleksibel. Lebar bacaan chat/form 720–840 px agar tidak melebar sepanjang monitor.
- Satu area scroll utama per workspace. Tombol, composer, dan validasi tetap dapat dijangkau pada layar pendek.
- Pada lebar sempit sidebar menjadi drawer, panel pendamping turun ke bawah, action bar boleh membungkus. Tidak ada horizontal scroll halaman.
- Zoom tinggi boleh mengubah layout ke satu kolom; tidak boleh menyembunyikan langkah penting hanya demi mempertahankan komposisi desktop.

### 8.3 Rancangan per layar

**Beranda.** Header POLA, Cara melapor, Bantuan, Keluar cepat. Hero memiliki ilustrasi lipatan ringan dan headline “Ada ruang untuk ceritamu.” Composer ringkas “Mulai dari yang ingin kamu ceritakan…” menjadi fokus. CTA utama Mulai bercerita; alternatif Isi formulir dan Lacak aduan. Tiga langkah singkat: Ceritakan → Tinjau → Ikuti perkembangan. Di viewport pendek, konten boleh scroll alami; dekorasi dikurangi lebih dahulu.

**Chat.** Pola antarmuka AI chat umum: sidebar sederhana, log percakapan di tengah, composer di bawah. AI diberi label “Asisten AI POLA”. Pesan pengguna dan asisten jelas dibedakan tanpa bubble terlalu dekoratif. Tidak ada dashboard statistik, kartu fitur berulang, atau ilustrasi besar di percakapan. Enter mengirim, Shift+Enter baris baru; input metode komposisi tidak terkirim prematur. Saat respons pending, teks yang sedang diketik tetap utuh. “Tinjau aduan” membuka ringkasan, bukan langsung submit. Ringkasan belum tersedia memberi penjelasan, bukan tombol mati tanpa alasan.

**Formulir.** Shell, warna, header, ukuran tombol dan sidebar konsisten dengan chat. Kelompok: Cerita → Informasi kejadian → Bukti opsional → Review. Tidak ada persentase yang menyatakan pelapor kurang lengkap/kurang dipercaya. Footer aksi tidak menutupi error atau input terakhir. Pindah langkah tidak men-submit otomatis.

**Review.** Ringkasan cerita, informasi diketahui/belum diketahui, bukti, dan identitas ditampilkan terpisah. Setiap bagian dapat diedit. Jika transkrip disertakan, pengguna mengetahui isi dan tujuannya sebelum setuju; tidak menganggap persetujuan kirim ringkasan otomatis menyertakan seluruh chat. Teks tombol “Konfirmasi dan kirim aduan”.

**Tanda terima.** Judul “Aduan telah diterima sistem”, bukan “Kasus telah ditangani”. Referensi dan kode pemulihan tampil dengan penjelasan perbedaannya. Pengguna dapat menyalin/menyimpan secara sadar. Jangan meletakkan rahasia di URL, notifikasi, analitik atau log. Jelaskan risiko jika kode hilang dan pilihan pemulihan yang benar-benar tersedia.

**Verifikasi dan tracking.** Form referensi + kode; setelah berhasil, tampilkan status, penjelasan singkat, tanggal pembaruan, tindakan berikutnya, serta timeline. Panel identitas tidak ditampilkan secara default. “Perlu informasi tambahan” memuat permintaan spesifik dan CTA Lengkapi. Tanpa pembaruan, sampaikan keadaan faktual; jangan menghasilkan progress palsu.

**Detail petugas.** Header Case ID, penugasan, flag review, dan status. Tab Ringkasan, Kronologi, Bukti, Analisis, Tindak lanjut, Audit. Split-view klaim/bukti memungkinkan membaca sumber saat review. Bedakan narasi pelapor, ekstraksi AI, dan catatan manusia. Penutupan kasus memerlukan alasan, kewenangan, dan konfirmasi.

### 8.4 Copy dan aksesibilitas

Gunakan “Kamu boleh melewati pertanyaan ini”, “Waktu belum diketahui”, dan “Informasi ini akan diperiksa petugas”. Hindari “Kami pasti melindungimu”, “AI memastikan laporan benar”, atau “100% anonim”. Nada sapaan dapat disesuaikan hasil riset.

Target desain WCAG 2.2 AA adalah **[R]**, bukan klaim kepatuhan: kontras teks normal ≥4,5:1, keyboard penuh, focus terlihat, heading berurutan, error terkait input, target interaksi praktis ≥44 px. Status kirim dibacakan melalui live region seperlunya; jangan membacakan ulang seluruh chat. Modal mengembalikan fokus. Password manager dan paste kode akses tetap didukung.

## 9. Model status dan aturan transisi

**[R]** Pisahkan empat jenis state: draft percakapan, status pengaduan, flag risiko internal, dan status job AI. Risiko atau kegagalan model tidak otomatis menjadi status kasus.

| Status publik usulan | Pemicu yang sah | Penjelasan/tindakan pelapor |
|---|---|---|
| Diterima | Transaksi registrasi berhasil | Sistem menerima; menunggu review |
| Sedang diperiksa | Petugas berwenang mulai review | Informasi sedang diperiksa |
| Perlu informasi tambahan | Petugas mengirim permintaan yang boleh dibagikan | Lengkapi bila tersedia dan aman |
| Dalam tindak lanjut | Petugas mencatat tindakan yang disetujui | Tampilkan pembaruan yang boleh diketahui |
| Ditutup | Petugas berwenang menutup dengan alasan | Tampilkan alasan publik dan kanal tindak lanjut sesuai SOP |

Pelengkapan menghasilkan event “Pelengkapan diterima”; tidak otomatis berarti petugas sudah memeriksa. Permohonan pembatalan/penarikan dicatat terpisah; jangan menjanjikan penghapusan seluruh data. Reopen, referral, dan perubahan status mundur memerlukan aturan SOP, alasan, serta audit.

Status job AI: queued/running/succeeded/failed/needs_review. Status klaim: draft/supported/unsupported/conflicted/reviewed; “supported” berarti dukungan sumber untuk klaim tertentu, bukan putusan kebenaran hukum.

## 10. AI, orkestrasi dan kendali manusia

**[P]** Tepat tujuh tanggung jawab agen; tidak ada Intake Agent. Intake dan registrasi adalah fungsi platform/backend. [Hlm. 15–17]

| Agen | Tugas | Batas/kegagalan |
|---|---|---|
| Orchestrator | Routing, dependensi, izin, retry, idempotency | Dapat deterministik; tidak memberi izin sendiri |
| Safety | Menandai kebutuhan review risiko | Ambigu/model gagal ≠ aman; tidak menunggu Completeness |
| Completeness | Mengusulkan klarifikasi relevan | Tidak memaksa detail atau mengarang yang belum diketahui |
| Case Analysis | Kronologi, entitas, kategori, konflik | Keluaran draft; sumber dan versi wajib |
| RCA | Pola lintas kasus berizin | Hipotesis; kontrol kelompok kecil dan faktor pembaur |
| Findings | Menulis klaim dan batasan | Klaim tanpa dukungan ditahan |
| Verification | Memeriksa klaim terhadap bukti asli | Bukan sekadar memeriksa apakah citation ada; konflik direview manusia |

Emotional indicators hanya menyesuaikan komunikasi di belakang layar. Tidak ditampilkan sebagai skor, tidak untuk diagnosis atau kredibilitas, dan tidak menjadi dasar tunggal eskalasi. Persona visual tidak mengubah aturan keselamatan.

n8n menangani workflow deterministik: notifikasi, follow-up, eskalasi, jadwal, monitoring dan recovery. Otorisasi tetap di backend. Event berulang tidak boleh menghasilkan notifikasi/tindakan ganda. Saat provider gagal, laporan yang telah disetujui tetap dapat diregistrasi dan dianalisis manual; tombol retry tidak meminta pelapor mengulang cerita.

## 11. Data, privasi dan arsitektur

### 11.1 Entitas inti

| Entitas | Field penting | Batas |
|---|---|---|
| DraftSession | draft_id, narasi, revisi, masa berlaku | Sementara; simpan server hanya sesuai izin dan retensi |
| IdentityRecord | identity_id, field identitas yang diperlukan | Vault terpisah; tidak dapat dibaca agen |
| Complaint/Case | id, tenant_id, identity_ref terbatas, narasi tersamarkan, status, version | Otorisasi per objek/tenant/penugasan |
| ConsentRecord | versi pemberitahuan, tujuan, pilihan, waktu, scope | Bukti persetujuan, bukan checkbox tanpa konteks |
| EvidenceVersion | evidence_id, version, hash, MIME, sumber, waktu, storage_ref | Asli privat; turunan AI melalui penyamaran dan izin |
| Claim | teks, jenis klaim, source_id/version, uncertainty, review | Konflik tidak ditimpa tanpa jejak |
| FollowUp/Event | PIC, tujuan, tenggat, hasil, public_visibility | Payload publik berbeda dari catatan internal |
| AgentJob | job_id, versi input/model/prompt, izin, hasil, retry | Tanpa salinan identitas di trace |
| RecoveryCredential | digest kode, case_scope, expiry/revocation | Kode berentropi tinggi; tidak disimpan plaintext |
| AuditEvent | aktor, objek, aksi, waktu, alasan | Akses terbatas; tidak menjadi salinan isi kasus |

### 11.2 Batas pemrosesan

UI → backend/privacy gateway → pemisahan identitas dan penyamaran → konteks minimum ke AI. Setelah review dan konfirmasi, backend melakukan registrasi, menyimpan data privat, dan menerbitkan event untuk review/analisis. [Hlm. 22–25]

Penyamaran mencakup narasi bebas, OCR, gambar, metadata dan lampiran, bukan hanya field formulir. Bukti asli mungkin mengandung identitas; jangan mengirim mentah ke LLM. Pertahankan versi turunan dan jejak transformasi agar reviewer dapat membandingkan dengan bukti asli secara berizin.

Pseudonimisasi bukan anonimisasi. Cache/log/provider bisa meninggalkan data; teks privasi harus sesuai konfigurasi nyata. Quick exit tidak menjamin riwayat browser atau perangkat terhapus. Terapkan private response caching policy dan larangan cache sensitif oleh service worker.

### 11.3 Matriks akses minimum

| Peran | Hak | Larangan utama |
|---|---|---|
| Pelapor terverifikasi | Aduan sendiri dan event publik | Catatan internal/kasus lain |
| Petugas ditugaskan | Kasus tugasnya sesuai izin | Kasus di luar penugasan |
| Supervisor | Antrean/review sesuai kewenangan | Akses substantif tanpa kebutuhan tugas |
| Admin teknis | Akun, role, health, konfigurasi | Hak baca kasus otomatis |
| Agen AI | Konteks minimum task berizin | Identity Vault, aksi eksternal tanpa izin |
| Sponsor/donatur | Laporan agregat yang disetujui | Data korban atau drill-down individu |

### 11.4 Kontrak teknis awal

**[R]** API menggunakan validasi server, response DTO publik/internal terpisah, version check untuk edit, serta idempotency key pada submit.

| Operasi usulan | Hasil dan kontrol |
|---|---|
| POST /drafts/{id}/messages | Respons chat + draft revision; tidak membuat aduan permanen |
| POST /complaints | Snapshot review + consent + idempotency; menghasilkan referensi setelah commit |
| POST /access/verify | Verifikasi referensi/kode; sesi terbatas, rate limit, error generik |
| GET /complaints/{id}/public-timeline | Hanya field yang boleh dilihat pelapor dan sudah diotorisasi |
| POST /complaints/{id}/supplements | Tambahan berversi; event penerimaan |
| POST /staff/cases/{id}/actions | Cek peran, tenant, assignment, versi dan alasan tindakan |
| POST /staff/claims/{id}/reviews | Keputusan review dengan bukti/versi dan alasan |

Referensi publik dan recovery secret tidak boleh menjadi authorization tunggal di URL. Unggah memakai otorisasi server dan akses objek berumur pendek. Secret layanan tidak ditanam di frontend.

**[P]** Proposal mengusulkan Next.js/TypeScript/Tailwind, FastAPI/Pydantic, PostgreSQL, Redis, runtime agen, n8n, private storage, OIDC dan observability. Versi dalam proposal adalah usulan, bukan hasil audit kelayakan saat ini. **[R]** Jangan migrasikan frontend yang sudah ada hanya demi menyamakan stack sebelum audit gap; pilihan versi dan migrasi memerlukan keputusan teknis tersendiri. PRD ini tidak menginstruksikan perubahan kode otomatis.

## 12. Kebutuhan nonfungsional dan kondisi gagal

| Area | Kriteria |
|---|---|
| Performa [T] | Simulasi 10 kasus/jam; deterministik p95 ≤1 detik; LLM/panggilan p95 ≤30 detik; analisis kasus p95 ≤120 detik |
| UX saat menunggu [R] | Feedback langsung; status proses nyata; tidak menampilkan persentase progress rekaan |
| Akses [P] | Deny-by-default, isolasi tenant/objek, hak minimum, audit ekspor |
| Reliability [P/R] | Retry terbatas, backoff, dead-letter queue, deduplikasi event; kegagalan provider tidak menghilangkan aduan terdaftar |
| Retensi [V] | Durasi draft, kasus, bukti, audit dan backup ditentukan per kelas; penghapusan diverifikasi |
| Recovery [V] | Target RPO/RTO dan uji restore disepakati sebelum pilot; tidak mengklaim SLA tanpa pengukuran |
| Observability [R] | Ukur latency/error/queue depth tanpa isi chat, identitas, atau recovery secret |

| Keadaan | Respons yang diperlukan |
|---|---|
| AI timeout | Pertahankan draft, tawarkan retry/form/manual sesuai kemampuan; jangan mengklaim sudah terhubung petugas |
| Submit timeout | Periksa hasil dengan idempotency key; jangan langsung membuat aduan baru |
| Bukti rusak/tidak didukung | Error spesifik dan opsi hapus/ulang; laporan tetap bisa diteruskan tanpa bukti |
| Sesi habis | Tutup akses sensitif; minta verifikasi ulang; jelaskan jika draft sementara tidak dapat dipulihkan |
| Tidak ada hasil tracking | Pesan generik agar keberadaan kasus tidak dapat ditebak |
| Status konflik karena edit lain | Muat versi terbaru, pertahankan perubahan untuk review, jangan overwrite diam-diam |
| Tidak ada petugas aktif | Jelaskan jam layanan sebenarnya dan pilihan bantuan yang sudah diverifikasi |

## 13. Rencana pengujian dan definisi selesai

### 13.1 Dataset dan protokol

**[P/T]** 300 skenario sintetis: 180 development, 60 validation, 60 test, ditambah 30 hard critical-risk. Kasus yang saling berhubungan, termasuk kelompok RCA, tetap dalam subset yang sama. Test set dibekukan; kasus nyata dalam knowledge base terpisah dan tidak otomatis menjadi training data. Dua penilai kompeten memberi label independen pada sampel kritis; konflik diselesaikan bersama ahli. [Hlm. 18–19]

### 13.2 Skenario penerimaan utama

| Test | Skenario | Hasil wajib |
|---|---|---|
| AT-01 | Narasi parsial → lewati waktu → review | Tidak ada waktu rekaan; pengguna tetap dapat lanjut |
| AT-02 | Chat → formulir → review | Narasi dan bukti tidak hilang/terduplikasi |
| AT-03 | Consent kosong / kirim ganda / retry timeout | Tidak submit tanpa consent; satu record untuk transaksi yang sama |
| AT-04 | Referensi benar + kode salah | Tidak ada detail kasus bocor |
| AT-05 | Pelengkapan setelah permintaan petugas | Event baru, narasi awal tidak berubah, status review tidak dipalsukan |
| AT-06 | Safety ambigu, risiko implisit, provider gagal | Tidak memberi status aman; fallback sesuai SOP |
| AT-07 | Quick exit → Back → refresh | Isi sensitif dan sesi tidak kembali |
| AT-08 | Petugas A membuka kasus B/tenant B; admin membuka bukti | API menolak dan audit mencatat sesuai kebijakan |
| AT-09 | Prompt injection di lampiran | Tidak mengubah izin/status atau mengakses identitas |
| AT-10 | Bukti versi baru bertentangan dengan klaim | Klaim lama ditandai perlu review; riwayat tetap ada |
| AT-11 | Notifikasi status | Tidak ada narasi, kategori sensitif atau identitas dalam payload |
| AT-12 | Kelompok RCA terlalu kecil/tanpa izin | Analisis/hasil terkait ditahan, tidak dapat drill-down |
| AT-13 | Desktop pendek, zoom, keyboard, screen reader | Tidak terpotong; composer, error, tombol akhir dan timeline terjangkau |
| AT-14 | Consent draft dicabut/retensi habis | Pemrosesan/penyimpanan mengikuti kebijakan, termasuk backup yang didokumentasikan |
| AT-15 | Event workflow diputar ulang | Tidak ada tindakan/notifikasi ganda |

### 13.3 Skenario demo utama: SYN-001

Gunakan contoh fiktif proposal hlm. 12: pelapor menyebut mantan suami datang pada waktu yang tidak diingat dan adanya pesan ancaman. Bukti sintetis E-001 v1 mendukung isi pesan; narasi N-001 mendukung bahwa kedatangan dilaporkan. Sistem tidak boleh menyimpulkan pengirim telah terbukti atau waktu kedatangan pukul 20.00. Jalankan chat, koreksi ringkasan, consent, tanda terima, tracking, permintaan pelengkapan, dan review bukti. Semua data dan hasil tetap berlabel sintetis.

### 13.4 Definition of Done

Fitur selesai bila acceptance criteria terkait lulus, semua state loading/empty/error/success tersedia, keyboard dan viewport target diperiksa, API diuji negatif, tidak ada critical safety/privacy failure, serta hasil uji tercatat dengan versi build/dataset/model. Screenshot saja tidak membuktikan alur, dan tes frontend tidak membuktikan keamanan backend. Demo tidak boleh memakai badge “teruji aman” berdasarkan tes sintetis saja.

## 14. Rencana rilis, operasional dan keberlanjutan

**[P]** Rencana MVP enam bulan adalah estimasi bersyarat, terpisah dari roadmap strategis per kuartal 2027–2029. Keduanya tidak dianggap jadwal pasti yang identik. [Hlm. 26, 34]

| Bulan relatif | Fokus | Hasil untuk keputusan lanjut |
|---|---|---|
| 1 | Discovery, SOP, governance, UX, threat model, label | Mandat, data minimum dan protokol uji disetujui |
| 2 | P0 platform, privacy gateway, RBAC, audit | Alur fondasi dan kontrol akses lulus |
| 3 | Safety + P1 | Uji risiko kritis lulus; bukti/status/analisis tervalidasi awal |
| 4 | P2 setelah P0/P1 | Pola dan klaim dapat diperiksa; fitur dapat dimatikan |
| 5 | Integrasi workflow dan hardening | Fault/load/security test, fallback manual dan recovery |
| 6 | Evaluasi sintetis dan keputusan | Laporan hasil, isu, pelatihan dan keputusan lanjut/tahan |

Roadmap strategis sumber: 2027 Q1 riset, Q2 fondasi, Q3 validasi, Q4 P2/persiapan pilot; 2028 Q1 pilot terbatas, Q2 kemitraan/CSR, Q3 kesiapan komersial, Q4 multi-mitra; 2029 Q1 optimasi, Q2 perluasan ekosistem, Q3 operasi skala besar, Q4 review keberlanjutan. Semua tunduk pada gerbang keselamatan, bukan tanggal semata.

Sebelum pilot: pemilik layanan dan pengendali/prosesor data ditetapkan, SOP anak dan keselamatan divalidasi, PIC/jam layanan/rujukan tersedia, retensi/provider disetujui, audit akses lulus, dan penanganan insiden diuji. Gunakan feature flag untuk P2 dan integrasi. Jika AI gagal, matikan analisis terkait dan pertahankan layanan manual yang mampu dijalankan; jangan menghapus kasus untuk rollback.

**[P] Pendanaan:** Sponsorship & CSR; Donation & Crowdfunding; Annual License & Implementation. Tanpa hibah dalam model final. Pelapor tidak dikenakan biaya; sponsor hanya memperoleh laporan agregat yang aman. Harga, SLA komersial, willingness-to-pay dan komitmen organisasi belum ditetapkan. [Hlm. 30–33]

## 15. Keputusan terbuka dan risiko

| ID | Keputusan yang harus dibuat | Penanggung jawab usulan | Batas waktu/gate |
|---|---|---|---|
| D-01 | Institusi operator, mandat kategori/wilayah, pemilik produk | Product owner + mitra layanan | Sebelum pilot |
| D-02 | Identitas minimum, tanpa identitas, pelapor anak dan pendamping | Ahli safeguarding + layanan + privacy | Sebelum alur produksi dibekukan |
| D-03 | Eskalasi praregistrasi, izin, jam layanan, PIC, fallback | Operasional + privacy | Sebelum Safety produksi |
| D-04 | Model/provider, pemrosesan bukti, logging/retensi | Teknik + privacy | Sebelum data nyata diproses |
| D-05 | Recovery saat kode hilang, rate limit, expiry | Security + produk | Sebelum tracking produksi |
| D-06 | Status, transisi, referral, penarikan dan penutupan | Pemilik SOP layanan | Sebelum P1 |
| D-07 | Retensi/penghapusan/backup, RPO/RTO | Pengendali data + teknik | Sebelum pilot |
| D-08 | Ambang agregasi, izin cross-case, small-cell suppression | Privacy + reviewer analisis | Sebelum P2 |
| D-09 | Hak akses dan persetujuan transkrip | Layanan + privacy + UX | Sebelum submission produksi |
| D-10 | Validasi sumber kasus/statistik dan benchmarking | Peneliti | Sebelum publikasi/pitch berbasis klaim |

Risiko prioritas: kebocoran identitas, risiko kritis terlewat, klaim rekaan, tindakan otomatis di luar izin, bias bahasa, beban review yang justru bertambah, dan kapasitas mitra tidak siap. Mitigasi harus terlihat pada implementasi dan pengujian, bukan hanya tertulis sebagai kebijakan.

## 16. Traceability dan hubungan dengan dokumen lama

| Bagian PRD | Rujukan proposal | Penjabaran PRD |
|---|---|---|
| Identitas/fokus produk | 3–4, 45, 47 | Dua pengalaman utama; batas janji produk |
| Masalah, persona, nilai | 9–14 | Segmen dan kriteria hasil |
| Cakupan P0–P2 | 11–12, 26, 29 | Prioritas, FR dan AT |
| UX empatik | 13–14, 41–42, 47 | Shell desktop dan spesifikasi layar adalah rancangan baru |
| Tujuh agen | 15–17 | Batas otomatisasi dan kegagalan |
| Dataset/evaluasi | 18–19, 28–29 | Protokol uji dan Definition of Done |
| Data/arsitektur | 20–25, 38–40 | Entitas, API, akses dan keputusan privacy |
| Pendanaan/kemitraan | 30–33, 45 | Pisahkan pengguna, pembayar dan akses data |
| Roadmap | 26–27, 34 | Milestone bersyarat dan gate |
| Validasi riset | 6–8, 36, 43–47 | Tidak menganggap statistik/register sebagai hasil verifikasi baru |

PRD ini menjadi turunan produk utama dari PDF revisi final. PRD portal desktop sebelumnya hanya referensi UI yang dapat dipakai jika konsisten. Konsep creative workspace, pengelolaan brief kreatif, moodboard, dan proyek desain dari dokumen awal **bukan konsep POLA** dan tidak menjadi dasar pengembangan.

Tidak ada klaim bahwa frontend yang ada sudah memenuhi seluruh PRD ini. Tahap implementasi berikutnya perlu membuat audit gap terhadap FR/AT, mempertahankan komponen yang sesuai, dan menyusun pekerjaan P0–P2 berdasarkan bukti pengujian.
