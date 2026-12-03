# Audit Fungsional POLA — Setiap Kontrol, Setiap Alur

**Tanggal:** 3 Desember 2026 · **Target:** `http://127.0.0.1:5201` (vite dev, sumber `src/`) · **Viewport:** 1440×900 dan 390×844
**Metode:** untuk tiap kontrol — muat ulang rute (state demo bersih) → klik → tunggu 1,5 dtk → bandingkan URL, teks `#main`, dialog, toast, dan status ARIA. Admin diuji dengan login ulang per kontrol karena reload mereset sesi demo (`SessionProvider` in-memory).

## Ringkasan

- **155 kontrol/kelompok kontrol diuji** (log klik mentah: 204 interaksi di `results.jsonl`).
- **OK 143** · **NO-OP 3** · **DEAD 3** · **MISLEAD 2** · **BLOCKED 4**
- **12 alur maju-mundur diuji: 8 PASS · 1 PARTIAL · 3 FAIL.**

**5 alur paling rusak**

1. **Pelacakan aduan yang baru dikirim hilang setelah reload.** Kirim aduan → catat `POLA-DEMO-4A1BD6C2` + kode `CD78784E…` → muat ulang → `/user/lapor/diterima` redirect ke riwayat; kredensial yang persis sama ditolak *“Riwayat belum bisa dibuka”*. Alur “Simpan akses dan pantau” di halaman Cara melapor tidak dapat diselesaikan. Akar: store demo in-memory (`src/app/providers/DemoStoreProvider.tsx:11`), diperparah copy yang menyatakan reload menghapus aduan (`ReceiptPage.tsx:65`).
2. **Chat yang dibuka tanpa cerita adalah jalan buntu.** `Personalisasi → Lanjut bercerita` (CTA utama) membuka `/user/chat` dengan 0 pesan, **0 saran cepat**, dan `Tinjau aduan` disabled tanpa alasan terlihat; pengguna harus menebak bahwa ia harus mengetik. `ChatPage.tsx:54-56` (`step` = jumlah pesan user − 1 → −1) membuat `chips` kosong (`:118-127`) dan `Tinjau aduan` disabled (`:178`).
3. **“Temuan SYN-001” di detail aduan menuju 403.** Tautan selalu dirender (`CaseDetailPage.tsx:54-56`) tetapi `FindingsPage` mengembalikan Forbidden untuk peran default Petugas (`IntelligencePages.tsx:21`). Terlihat sebagai langkah berikutnya, berakhir “Akses dibatasi untuk peran ini”.
4. **“Salin informasi akses” tidak menyalin.** Klik menghasilkan toast *“Belum dapat menyalin. Tampilkan kode dan salin secara manual.”* Clipboard ditolak di lingkungan uji; fallback jujur, tetapi aksi utama (salin) gagal dan tidak ada verifikasi isi clipboard. `ReceiptPage.tsx:16-25`.
5. **Keluar Cepat berakhir di halaman tanpa jalan kembali.** `/user/informasi-umum` tidak punya header/footer maupun tautan balik; satu-satunya tautan (“Buka ensiklopedia”) membuka Wikipedia di tab yang sama tanpa `target=_blank`. `router.tsx:196-204`.

## Tabel Kontrol

Kolom *Hasil* adalah yang teramati setelah klik: URL sebelum→sesudah, teks yang muncul, atau keadaan kontrol. Tidak ada klaim tanpa hasil klik.

| No | Halaman | Kontrol | Hasil klik (bukti) | Klasifikasi | Dugaan penyebab |
|---|---|---|---|---|---|
| FLOW-001 | Beranda | Header: pola. Demo | nav push /user (halaman sama), tanpa perubahan visual | **OK** | UserLayout.tsx:30 (NavLink self) |
| FLOW-002 | Beranda | Header: Cara melapor | /user → /user/cara-melapor; H1 'Mulai dari cerita. Lanjut sesuai kesiapan.' | **OK** | — |
| FLOW-003 | Beranda | Header: Bantuan | /user → /user/bantuan; 7 FAQ tampil | **OK** | — |
| FLOW-004 | Beranda | Header: Personalisasi | /user → /user/personalisasi; 4 pilihan persona tampil | **OK** | — |
| FLOW-005 | Beranda | Header: Riwayat | /user → /user/riwayat; form kredensial tampil | **OK** | — |
| FLOW-006 | Beranda | Keluar Cepat | /user → /user/informasi-umum; header & footer hilang | **OK** | AppProviders.tsx:92 |
| FLOW-007 | Beranda | Baca cara melapor | → /user/cara-melapor | **OK** | HomePage.tsx:40 |
| FLOW-008 | Beranda | Mulai bercerita (composer kosong) | → /user/chat; percakapan kosong tanpa saran cepat | **OK** | HomePage.tsx:75 |
| FLOW-009 | Beranda | Coba cerita demo | → /user/chat; 2 pesan (cerita + pertanyaan pertama) | **OK** | HomePage.tsx:87 |
| FLOW-010 | Beranda | Isi formulir aduan | → /user/lapor/formulir; step 1 | **OK** | HomePage.tsx:97 |
| FLOW-011 | Beranda | Buka aduan sebelumnya | → /user/riwayat | **OK** | HomePage.tsx:102 |
| FLOW-012 | Beranda | Footer: Mulai bercerita | → /user (self) | **OK** | UserLayout.tsx:105 |
| FLOW-013 | Beranda | Footer: Isi formulir aduan | → /user/lapor/formulir | **OK** | UserLayout.tsx:106 |
| FLOW-014 | Beranda | Footer: Riwayat aduan | → /user/riwayat | **OK** | UserLayout.tsx:107 |
| FLOW-015 | Beranda | Footer: Cara melapor | → /user/cara-melapor | **OK** | UserLayout.tsx:111 |
| FLOW-016 | Beranda | Footer: Bantuan & privasi | → /user/bantuan | **OK** | UserLayout.tsx:112 |
| FLOW-017 | Beranda | Footer: Personalisasi | → /user/personalisasi | **OK** | UserLayout.tsx:113 |
| FLOW-018 | Beranda | Footer: Coba ruang petugas | → /admin; halaman masuk petugas | **OK** | UserLayout.tsx:117 |
| FLOW-019 | Beranda | Footer: Halaman netral | → /user/informasi-umum | **OK** | UserLayout.tsx:118 |
| FLOW-020 | Beranda (390) | Menu | aria-expanded false→true; Cara melapor/Bantuan/Personalisasi tampil; scrollWidth 390 | **OK** | UserLayout.tsx:39 |
| FLOW-021 | Personalisasi | Header + footer (13 tautan) | semua menuju rute yang benar; personalisasi self tanpa perubahan | **OK** | — |
| FLOW-022 | Personalisasi | Standar / Ilustrasi / Robot / Hewan | aria-pressed berpindah; label 'Dipilih' pindah; persona terbawa ke header chat | **OK** | PersonalizationPage.tsx:28 |
| FLOW-023 | Personalisasi | checkbox Kurangi gerakan antarmuka | checked false→true; html[data-reduce-motion] berubah | **OK** | SessionProvider.tsx:15 |
| FLOW-024 | Personalisasi | Lanjut bercerita | → /user/chat | **OK** | PersonalizationPage.tsx:53 |
| FLOW-025 | Personalisasi | Lewati personalisasi | persona→Standar; → /user/chat | **OK** | PersonalizationPage.tsx:56 |
| FLOW-026 | Cara melapor | Mulai bercerita | → /user/chat | **OK** | ReportingGuidePage.tsx:43 |
| FLOW-027 | Cara melapor | Isi formulir aduan | → /user/lapor/formulir | **OK** | ReportingGuidePage.tsx:46 |
| FLOW-028 | Cara melapor | Header + footer | semua tautan mendarat di halaman yang benar | **OK** | — |
| FLOW-029 | Bantuan | 7 FAQ (summary) | dibuka: teks jawaban muncul; ditutup kembali | **OK** | HelpPage.tsx:15 |
| FLOW-030 | Bantuan | Header + footer | semua tautan benar | **OK** | — |
| FLOW-031 | Chat | Tinjau aduan (draft kosong) | disabled; tidak ada alasan terlihat di dekat tombol | **BLOCKED** | ChatPage.tsx:178 |
| FLOW-032 | Chat | Kirim pesan (input kosong) | disabled + helper 'Tulis pesan dulu untuk mengirim' | **OK** | ChatPage.tsx:319 |
| FLOW-033 | Chat | Saran cepat 'Ya, aman' | pesan user + balasan asisten + chips peran | **OK** | ChatPage.tsx:289 |
| FLOW-034 | Chat | Saran cepat 'Korban' | role tersimpan; lanjut pertanyaan waktu | **OK** | ChatPage.tsx:122 |
| FLOW-035 | Chat | Saran cepat 'Lewati pertanyaan' | time='Belum diketahui'; lanjut pertanyaan lokasi | **OK** | ChatPage.tsx:87 |
| FLOW-036 | Chat | Kirim pesan (teks terisi) | pesan masuk; balasan muncul ~450 ms; auto-scroll | **OK** | ChatPage.tsx:63 |
| FLOW-037 | Chat | Ubah teman visual | → /user/personalisasi | **OK** | ChatPage.tsx:142 |
| FLOW-038 | Chat | Tentang percakapan ini | → /user/bantuan | **OK** | ChatPage.tsx:147 |
| FLOW-039 | Chat | Akhiri sesi | modal 'Akhiri percakapan sementara?' terbuka | **OK** | App.tsx:62 |
| FLOW-040 | Chat | Modal: Akhiri sesi | → /user; draft & pesan dibuang | **OK** | App.tsx:72 |
| FLOW-041 | Chat | Modal: Lanjut bercerita | modal tutup; tetap di chat | **OK** | App.tsx:69 |
| FLOW-042 | Chat | Kontrol demo (summary) | panel terbuka; checkbox tampil | **OK** | ChatPage.tsx:153 |
| FLOW-043 | Chat | checkbox Simulasikan respons gagal | checked; kirim → alert 'Respons belum tersedia. Cerita Anda tetap ada pada sesi ini.' | **OK** | ChatPage.tsx:97 |
| FLOW-044 | Chat | Coba lagi | alert hilang; balasan asisten ditambahkan | **OK** | ChatPage.tsx:245 |
| FLOW-045 | Chat | Lampiran foto (summary) | panel upload terbuka | **OK** | ChatPage.tsx:325 |
| FLOW-046 | Chat | Tambah foto opsional | dialog file native terbuka (tidak ada perubahan DOM) | **OK** | EvidenceUpload.tsx:47 |
| FLOW-047 | Chat (390) | Lanjut lewat formulir | → /user/lapor/formulir; story draft terbawa | **OK** | ChatPage.tsx:335 |
| FLOW-048 | Chat (390) | Akhiri sesi | modal terbuka | **OK** | ChatPage.tsx:338 |
| FLOW-049 | Formulir | Rail step 2 'Hubungan & identitas' (belum tercapai) | disabled; tidak ada alasan tekstual | **BLOCKED** | ReportFormPage.tsx:68 |
| FLOW-050 | Formulir | Rail step 3 'Foto pendukung' (belum tercapai) | disabled; tidak ada alasan tekstual | **BLOCKED** | ReportFormPage.tsx:68 |
| FLOW-051 | Formulir | Rail step 1 (aktif) | klik tidak mengubah apa pun (step aktif) | **NO-OP** | ReportFormPage.tsx:62 |
| FLOW-052 | Formulir | Lanjut (cerita kosong) | alert 'Periksa isian berikut — Cerita kejadian belum diisi' | **OK** | ReportFormPage.tsx:37 |
| FLOW-053 | Formulir | Lanjut (cerita terisi) | step 1 → step 2 | **OK** | ReportFormPage.tsx:49 |
| FLOW-054 | Formulir | Kembali (step 1) | → /user | **OK** | ReportFormPage.tsx:153 |
| FLOW-055 | Formulir | Kembali (step 2) | step 2 → step 1; isian tetap | **OK** | ReportFormPage.tsx:153 |
| FLOW-056 | Formulir | Rail step 1 dari step 3 | kembali ke step 1 (isian tetap) | **OK** | ReportFormPage.tsx:66 |
| FLOW-057 | Formulir | Lanjut (step 2, nama & peran kosong) | lolos ke step 3 (dinyatakan opsional) | **OK** | validation.ts:3 |
| FLOW-058 | Formulir | Tinjau aduan (step 3) | → /user/lapor/tinjau; sumber 'Diisi melalui formulir' | **OK** | ReportFormPage.tsx:46 |
| FLOW-059 | Formulir | Tambah foto opsional | dialog file native | **OK** | EvidenceUpload.tsx:47 |
| FLOW-060 | Tinjau | Ubah informasi | field edit muncul; label → 'Tutup edit' | **OK** | ReviewPage.tsx:65 |
| FLOW-061 | Tinjau | Tutup edit | kembali ke ringkasan baca | **OK** | ReviewPage.tsx:66 |
| FLOW-062 | Tinjau | Kirim aduan (tanpa consent) | disabled + teks 'Persetujuan Anda diperlukan sebelum mengirim.' | **OK** | ReviewPage.tsx:190 |
| FLOW-063 | Tinjau | checkbox persetujuan | checked; tombol Kirim aktif | **OK** | ReviewPage.tsx:167 |
| FLOW-064 | Tinjau | checkbox transkrip (sumber chat) | checked; copy 'Hanya isi tinjauan...' hilang | **OK** | ReviewPage.tsx:177 |
| FLOW-065 | Tinjau | Kirim aduan | → /user/lapor/diterima; ref POLA-DEMO-XXXXXXXX | **OK** | AppProviders.tsx:99 |
| FLOW-066 | Tinjau | Simulasikan timeout + Kirim | error 'Penerimaan belum dapat dikonfirmasi.' | **OK** | ReviewPage.tsx:47 |
| FLOW-067 | Tinjau | Kembali ke tinjauan | error hilang; tetap di /user/lapor/tinjau | **OK** | ReviewPage.tsx:213 |
| FLOW-068 | Tinjau | Kembali ke cerita (sumber formulir) | → /user/lapor/formulir (step 1) | **OK** | ReviewPage.tsx:236 |
| FLOW-069 | Tinjau | Kembali ke cerita (sumber chat) | → /user/chat; 2 pesan restored | **OK** | ReviewPage.tsx:236 |
| FLOW-070 | Tinjau | details Percakapan yang dapat disertakan | terbuka; '0 pesan' | **OK** | ReviewPage.tsx:140 |
| FLOW-071 | Penerimaan | Tampilkan kode (ikon mata) | •••• → kode 24 karakter; aria-label → Sembunyikan kode | **OK** | ReceiptPage.tsx:47 |
| FLOW-072 | Penerimaan | Salin informasi akses | toast 'Belum dapat menyalin...' (clipboard diblokir harness); tidak ada teks tersalin terverifikasi | **OK** | ReceiptPage.tsx:16 |
| FLOW-073 | Penerimaan | Lihat status aduan | → /user/aduan/POLA-DEMO-xxxxxxxx | **OK** | ReceiptPage.tsx:68 |
| FLOW-074 | Penerimaan | Muat ulang halaman (F5) | redirect ke /user/riwayat; ref+kode yang baru dibuat ditolak | **DEAD** | DemoStoreProvider.tsx:11; ReceiptPage.tsx:65 |
| FLOW-075 | Riwayat | Tampilkan kode | input type password→text | **OK** | RecoveryPage.tsx:90 |
| FLOW-076 | Riwayat | Buka aduan (field kosong) | disabled | **BLOCKED** | RecoveryPage.tsx:108 |
| FLOW-077 | Riwayat | Buka aduan (kredensial demo) | POLA-DEMO-2026 / CERITA-DEMO-2026 → /user/aduan/POLA-DEMO-2026 | **OK** | RecoveryPage.tsx:106 |
| FLOW-078 | Riwayat | Buka aduan (ref hasil submit setelah reload) | alert 'Riwayat belum bisa dibuka. Periksa nomor referensi dan kode pemulihan Anda.' | **DEAD** | DemoStoreProvider.tsx:11 |
| FLOW-079 | Riwayat | Kode pemulihan hilang? | → /user/bantuan | **OK** | RecoveryPage.tsx:113 |
| FLOW-080 | Riwayat | Coba dengan aduan fiktif | nomor & kode tampil | **OK** | RecoveryPage.tsx:116 |
| FLOW-081 | Riwayat | Isi kredensial demo | field terisi otomatis; tombol Buka aktif | **OK** | RecoveryPage.tsx:123 |
| FLOW-082 | Pelacakan | Tab Ringkasan / Lampiran / Percakapan | panel berganti: cerita | 'Tidak ada foto yang disertakan.' | 'Aduan ini tidak menyertakan transkrip percakapan.' | **OK** | ComplaintStatusPage.tsx:106 |
| FLOW-083 | Pelacakan | Lengkapi aduan | → /user/aduan/POLA-DEMO-2026/lengkapi | **OK** | ComplaintStatusPage.tsx:64 |
| FLOW-084 | Pelacakan | Butuh penjelasan? | → /user/bantuan | **OK** | ComplaintStatusPage.tsx:214 |
| FLOW-085 | Pelacakan | Kunci riwayat | → /user/riwayat; akses dilepas | **OK** | AppProviders.tsx:94 |
| FLOW-086 | Lengkapi | Tinjau tambahan (kosong) | alert 'Lengkapi kedua jawaban, atau jelaskan jika belum diketahui.' | **OK** | SupplementPage.tsx:82 |
| FLOW-087 | Lengkapi | Tinjau tambahan (terisi) | mode tinjau: waktu & lokasi tampil | **OK** | SupplementPage.tsx:85 |
| FLOW-088 | Lengkapi | Ubah jawaban | kembali ke isian | **OK** | SupplementPage.tsx:72 |
| FLOW-089 | Lengkapi | Kirim kelengkapan | → detail; toast 'Kelengkapan demo berhasil dikirim.'; status Diterima | **OK** | router.tsx:171 |
| FLOW-090 | Lengkapi | Kembali | → detail | **OK** | SupplementPage.tsx:73 |
| FLOW-091 | Sesi berakhir | Verifikasi ulang | → /user/riwayat | **OK** | router.tsx:190 |
| FLOW-092 | 404 pelapor | Ke beranda | → /user | **OK** | router.tsx:209 |
| FLOW-093 | Informasi umum | Buka ensiklopedia | → https://www.wikipedia.org (tab yang sama, tanpa target=_blank) | **OK** | router.tsx:202 |
| FLOW-094 | Admin masuk | Pilih peran demo | role berubah; 'Admin teknis' → /admin/pengguna saat masuk | **OK** | StaffDemoEntryPage.tsx:33 |
| FLOW-095 | Admin masuk | Masuk sebagai petugas demo | → /admin; antrean 6 baris / 7 aktif | **OK** | StaffDemoEntryPage.tsx:45 |
| FLOW-096 | Admin antrean | Sidebar: Antrean aduan | tetap /admin (self), tanpa perubahan | **NO-OP** | StaffSidebar.tsx:61 |
| FLOW-097 | Admin antrean | Sidebar: Jejak aktivitas | → /admin/audit | **OK** | StaffSidebar.tsx:85 |
| FLOW-098 | Admin antrean | Sidebar: Pedoman & SOP | → /admin/sop | **OK** | StaffSidebar.tsx:85 |
| FLOW-099 | Admin antrean | Sidebar: Buka portal pelapor ↗ | → /user pada tab yang sama (panah ↗ menyiratkan tab baru) | **MISLEAD** | StaffSidebar.tsx:90 |
| FLOW-100 | Admin antrean | Akhiri sesi petugas | → halaman masuk (staffEnabled=false) | **OK** | StaffSidebar.tsx:108 |
| FLOW-101 | Admin antrean | Kartu Menunggu review | daftar terfilter: 1 aduan | **OK** | QueueSummary.tsx |
| FLOW-102 | Admin antrean | Kartu Sedang diperiksa | daftar terfilter: 3 aduan | **OK** | QueueSummary.tsx |
| FLOW-103 | Admin antrean | Kartu Menunggu pelapor | daftar terfilter: 1 aduan | **OK** | QueueSummary.tsx |
| FLOW-104 | Admin antrean | Kartu Dalam tindak lanjut | daftar terfilter: 2 aduan | **OK** | QueueSummary.tsx |
| FLOW-105 | Admin antrean | Cari aduan 'SYN-002' | 6 → 1 baris | **OK** | QueueFilters.tsx:26 |
| FLOW-106 | Admin antrean | Filter status → Ditutup | 6 → 1 baris | **OK** | QueueFilters.tsx:33 |
| FLOW-107 | Admin antrean | Hapus filter (hasil 0) | query kosong; 6 baris kembali | **OK** | CaseQueuePage.tsx:192 |
| FLOW-108 | Admin antrean | Tinjau (baris 1) | → /admin/aduan/POLA-DEMO-2026 | **OK** | CaseTable.tsx:45 |
| FLOW-109 | Admin antrean | Berikutnya | halaman 1 → 2; 2 baris | **OK** | CaseQueuePage.tsx:172 |
| FLOW-110 | Admin antrean | Sebelumnya (halaman 1) | disabled; 'Halaman 1 / 2' terlihat | **OK** | CaseQueuePage.tsx:163 |
| FLOW-111 | Admin antrean | Urutkan → Status | urutan baris berubah (C, SYN-009, B, ...) | **OK** | CaseQueuePage.tsx:180 |
| FLOW-112 | Admin detail | Kembali ke antrean | → /admin | **OK** | CaseDetailPage.tsx:25 |
| FLOW-113 | Admin detail | Ruang bukti | → /admin/aduan/POLA-DEMO-2026/bukti | **OK** | CaseDetailPage.tsx:52 |
| FLOW-114 | Admin detail | Analisis kasus | → /analisis; H1 'Pahami konteks sebelum menyimpulkan.' | **OK** | CaseDetailPage.tsx:53 |
| FLOW-115 | Admin detail | Temuan SYN-001 | → /temuan; H1 'Akses dibatasi untuk peran ini' (peran Petugas) | **DEAD** | CaseDetailPage.tsx:54; IntelligencePages.tsx:21 |
| FLOW-116 | Admin detail | Tindak lanjut | → /tindak-lanjut | **OK** | CaseDetailPage.tsx:57 |
| FLOW-117 | Admin detail | Tab Bukti | panel 'Lampiran pelapor' | **OK** | CaseDetailPage.tsx:71 |
| FLOW-118 | Admin detail | Tab Pelengkapan 0 | panel pelengkapan kosong | **OK** | CaseDetailPage.tsx:72 |
| FLOW-119 | Admin detail | Tab Riwayat | timeline audit | **OK** | CaseDetailPage.tsx:72 |
| FLOW-120 | Admin detail | details Percakapan yang disetujui | terbuka | **OK** | CaseNarrative |
| FLOW-121 | Admin detail | Tindakan → Minta kelengkapan | field pertanyaan + catatan muncul | **OK** | CaseActionPanel.tsx:92 |
| FLOW-122 | Admin detail | Tambah pertanyaan | 1 → 2 field | **OK** | CaseActionPanel.tsx:141 |
| FLOW-123 | Admin detail | Hapus pertanyaan | 2 → 1 field | **OK** | CaseActionPanel.tsx:131 |
| FLOW-124 | Admin detail | Kirim permintaan (1 pertanyaan) | sukses 'Permintaan terkirim ke pelacakan demo.'; status Perlu dilengkapi | **OK** | CaseActionPanel.tsx:199 |
| FLOW-125 | Admin detail | Simpan status (catatan kosong) | alert 'Tuliskan alasan atau catatan tindakan.' | **OK** | transitions.ts:56 |
| FLOW-126 | Admin detail | Simpan status (catatan terisi) | sukses; badge 'Dalam tindak lanjut' | **OK** | CaseActionPanel.tsx:47 |
| FLOW-127 | Admin detail | Status → Ditutup + catatan | modal 'Tutup aduan demo ini?' | **OK** | CaseActionPanel.tsx:64 |
| FLOW-128 | Admin detail | Modal: Kembali periksa | modal tutup | **OK** | CaseActionPanel.tsx:228 |
| FLOW-129 | Admin detail | Modal: Konfirmasi penutupan | panel 'Aduan demo ditutup'; status Ditutup | **OK** | CaseActionPanel.tsx:229 |
| FLOW-130 | Admin bukti | Metadata sumber demo | details terbuka | **OK** | EvidencePanel |
| FLOW-131 | Admin analisis | Susun analisis demo | status 'Perlu review manusia' + Informasi yang tersedia | **OK** | CaseAnalysisPage.tsx:24 |
| FLOW-132 | Admin analisis | Simulasi penyedia gagal + Susun | 'Gagal: penyedia demo tidak tersedia. Narasi tetap utuh.' | **OK** | CaseAnalysisPage.tsx:28 |
| FLOW-133 | Admin analisis | Kembali ke aduan | → /admin/aduan/POLA-DEMO-2026 | **OK** | CaseAnalysisPage.tsx:86 |
| FLOW-134 | Admin tindak lanjut | Tambahkan tindak lanjut (kosong) | tidak ada perubahan DOM; validasi required native | **OK** | CaseAnalysisPage.tsx:142 |
| FLOW-135 | Admin tindak lanjut | Tambahkan tindak lanjut (terisi) | baris di 'Langkah yang tercatat' muncul | **OK** | CaseAnalysisPage.tsx:110 |
| FLOW-136 | Admin tindak lanjut | Tandai selesai | label → 'Selesai', tombol disabled | **OK** | CaseAnalysisPage.tsx:158 |
| FLOW-137 | Admin tindak lanjut | Kembali ke detail dan status | → detail | **OK** | CaseAnalysisPage.tsx:176 |
| FLOW-138 | Admin penugasan | Simpan penugasan (alasan kosong) | tidak ada perubahan; required native | **OK** | OperationsPages.tsx:104 |
| FLOW-139 | Admin penugasan | Simpan penugasan (alasan terisi) | status 'Penugasan tersimpan. Antrean petugas telah diperbarui.' | **OK** | OperationsPages.tsx:78 |
| FLOW-140 | Admin eskalasi | Tinjau aduan | → /admin/aduan/POLA-DEMO-2026 | **OK** | OperationsPages.tsx:244 |
| FLOW-141 | Admin intelijen | Batch → Kelompok kecil | 'Rincian kelompok ditahan' (di bawah ambang 5) | **OK** | IntelligencePages.tsx:199 |
| FLOW-142 | Admin intelijen | Buka meja review temuan | → /admin/temuan | **OK** | IntelligencePages.tsx:299 |
| FLOW-143 | Admin temuan | Pilih F-002 (tidak didukung) | panel berganti; 'Terima untuk internal' disabled | **OK** | IntelligencePages.tsx:164 |
| FLOW-144 | Admin temuan | Terima untuk internal (tanpa alasan) | alert 'Alasan review wajib diisi.' | **OK** | workspace.ts:74 |
| FLOW-145 | Admin temuan | Minta revisi (tanpa alasan) | alert 'Alasan review wajib diisi.' | **OK** | workspace.ts:74 |
| FLOW-146 | Admin temuan | Tolak klaim (tanpa alasan) | alert 'Alasan review wajib diisi.' | **OK** | workspace.ts:74 |
| FLOW-147 | Admin temuan | Simulasikan versi sumber baru | v1→v2; peringatan versi; Terima disabled | **OK** | IntelligencePages.tsx:100 |
| FLOW-148 | Admin temuan | Susun ulang draft dari sumber aktif | tidak ada perubahan terlihat saat versi sumber = v1 | **NO-OP** | IntelligencePages.tsx:115 |
| FLOW-149 | Admin temuan | Buka konteks SYN-001 | → /admin/aduan/POLA-DEMO-2026 | **OK** | IntelligencePages.tsx:177 |
| FLOW-150 | Admin audit | Cari aktivitas 'zzz' (log 1 baris) | empty state 'Belum ada aktivitas yang cocok' | **OK** | OperationsPages.tsx:172 |
| FLOW-151 | Admin SOP | Details 'Penerimaan cerita' | teks pedoman muncul | **OK** | OperationsPages.tsx:293 |
| FLOW-152 | Admin SOP | Cari pedoman 'bukti' | 4 → 1 dokumen | **OK** | OperationsPages.tsx:291 |
| FLOW-153 | Admin pengguna | Simulasikan nonaktif | label → 'Aktifkan demo'; status berubah | **OK** | OperationsPages.tsx:328 |
| FLOW-154 | Admin pengaturan | Simpan konfigurasi demo | status 'Konfigurasi tersimpan untuk sesi ini.' | **OK** | OperationsPages.tsx:361 |
| FLOW-155 | Admin 404 | Ke dashboard admin | → /admin (halaman masuk); document.title tetap 'Antrean aduan · POLA Admin' | **MISLEAD** | AppProviders.tsx:74 |

## Alur Maju–Mundur

| No | Alur | Langkah yang dijalankan | Hasil | Status |
|---|---|---|---|---|
| F-01 | Chat → tinjau → kirim → penerimaan → status → lengkapi | Coba cerita demo → chip ‘Ya, aman’ → ketik waktu → Kirim pesan → chip ‘Lewati pertanyaan’ → Tinjau aduan → setuju → Kirim aduan → Lihat status → tab Lampiran/Percakapan → Lengkapi aduan → isi 2 field → Tinjau tambahan → Kirim kelengkapan | Ref `POLA-DEMO-97374222`; status Diterima; toast ‘Kelengkapan demo berhasil dikirim.’; detail berubah ke Diterima | PASS |
| F-02 | Formulir 1→2→3 → tinjau → kirim | Isi cerita → Lanjut → pilih Saksi + nama → Lanjut → Tinjau aduan → setuju → Kirim aduan | Step 1→2→3 konsisten; error muncul saat cerita kosong; sumber di tinjau ‘Diisi melalui formulir’; ref `POLA-DEMO-D6D0691B` diterima | PASS |
| F-03 | Tombol Kembali di setiap langkah | Kembali di step 2 & 3; rail step 1 dari step 3; ‘Kembali ke cerita’ dari tinjau (form & chat); modal ‘Lanjut bercerita’ | Semua kembali ke langkah yang benar; isian tidak hilang; dari chat kembali ke 2 pesan | PASS |
| F-04 | Penerimaan → reload → riwayat → buka aduan | Kirim aduan (ref + kode dicatat) → F5 → `/user/lapor/diterima` → isi ref+kode → Buka aduan | Redirect ke riwayat; alert ‘Riwayat belum bisa dibuka…’; aduan hilang dari store | **FAIL** |
| F-05 | Personalisasi → Lanjut bercerita (chat kosong) | Buka `/user/chat` dari CTA personalisasi tanpa cerita | 0 pesan, 0 chips, Tinjau aduan disabled; hanya bisa lanjut dengan mengetik manual | **FAIL** |
| F-06 | Admin: masuk → antrean → detail → sub-halaman → kembali | Login petugas → Tinjau → tab Ringkasan/Bukti/Pelengkapan/Riwayat → Ruang bukti → Analisis kasus → Tindak lanjut → Kembali ke antrean | Semua sub-halaman terbuka; kembali ke antrean berfungsi | PASS |
| F-07 | Admin: aksi status + modal penutupan | Simpan status tanpa catatan → isi catatan → Simpan → pilih Ditutup → Simpan → Kembali periksa → Simpan → Konfirmasi penutupan | Error validasi muncul; status ‘Dalam tindak lanjut’; modal buka/tutup; panel ‘Aduan demo ditutup’ | PASS |
| F-08 | Admin: peran supervisor & teknis | Supervisor: Penugasan, Perlu perhatian, Intelijen, Review temuan → Buka konteks. Teknis: Pengguna, Pengaturan, deep-link detail | Penugasan tersimpan; batch kecil ditahan; temuan butuh alasan; teknis ditolak di detail (sesuai peran) | PARTIAL — tautan Temuan SYN-001 pada peran Petugas = 403 |
| F-09 | Semua tautan header/footer di 10 halaman | Klik tiap tautan header/footer pada beranda, personalisasi, cara melapor, bantuan, formulir, riwayat, chat, tinjau, status, 404 | Semua mendarat di rute yang benar; self-link tidak mengubah tampilan (wajar) | PASS |
| F-10 | 390 px: menu & alur utama | Menu mobile; chat + CTA mobile; formulir 1→2→3→tinjau→kirim; detail aduan; antrean admin | Menu membuka 3 tautan; CTA mobile membawa draft; formulir & penerimaan selesai; tidak ada overflow dokumen (390/390); tabel admin 747 px di dalam scroller 356 px | PASS |
| F-11 | Riwayat: kredensial demo → detail → lengkapi | Buka riwayat → Coba dengan aduan fiktif → Isi kredensial demo → Buka aduan → Lengkapi aduan | Masuk `POLA-DEMO-2026`; form lengkapi; kirim balik ke detail dgn toast | PASS |
| F-12 | Keluar Cepat → halaman netral | Klik Keluar Cepat dari detail/beranda | `/user/informasi-umum` tanpa header/footer; hanya tautan eksternal; kembali hanya via tombol Back browser | **FAIL (buntu lunak)** |

## 390 px

- Tidak ada overflow dokumen di seluruh rute yang diuji (`scrollWidth == 390`): beranda, chat, formulir, riwayat, bantuan, cara melapor, tinjau, detail, penerimaan.
- Menu mobile berfungsi (aria-expanded false→true; tautan tampil) dan tombol Menu tidak terlihat saat drawer tertutup — tidak ada tautan ganda yang membingungkan.
- Tabel antrean admin 747 px di dalam wrapper 356 px dengan `overflow-x: auto`; dapat digeser, bukan overflow halaman.
- CTA khusus mobile chat tampil di 390 dan tidak tampil di 1440 (sesuai rancangan).

## Catatan & Keterbatasan

- State demo seluruhnya in-memory (`DemoStoreProvider`, `SessionProvider`): reload menghapus draft, aduan baru, dan sesi petugas. Ini disengaja untuk demo, tetapi membuat rute `/user/lapor/diterima` dan `/user/aduan/:ref` tidak dapat dibuka langsung — keduanya redirect ke riwayat.
- Clipboard tidak tersedia di browser harness (headless), sehingga “Salin informasi akses” hanya dapat diverifikasi sampai toast fallback; perlu dicek manual di Chrome biasa.
- Dialog file native tidak dapat diamati DOM-nya; kontrol unggah diverifikasi sampai pemanggilan `input.click()`.
- Uji admin memakai login ulang per kontrol (bukan reload di halaman detail) karena reload mengakhiri sesi demo; definisi “state bersih” untuk admin = masuk ulang lalu buka ulang halaman.
- Halaman `/user/sesi-berakhir` hanya diuji langsung (timeout 15 menit tidak ditunggu).
- `results.jsonl` adalah log mentah apa adanya. Beberapa baris NO-OP/BLOCKED awal adalah artefak probe (mis. perubahan `aria-pressed`/`checked` atau `input.type` yang belum terdeteksi saat itu); klasifikasi final di tabel sudah dikoreksi dan diverifikasi ulang lewat probe terarah.

## Bukti

- `results.jsonl` — 204 baris log klik mentah (URL, teks, toast, alert, kelas).
- `controls.json` — 155 baris tabel di atas dalam bentuk data.
- `shots/chat-kosong.png`, `shots/riwayat-kode-ditolak.png`, `shots/admin-temuan-403.png`.
