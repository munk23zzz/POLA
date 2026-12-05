# Master prompt POLA V4 — frontend user dan admin

> **Pembaruan 4 Desember 2026.** Rujukan peran, rute staf dan hasil uji di bawah mencatat versi sebelum migrasi. Untuk keputusan akses aktif dan bukti yang masih perlu dikumpulkan, gunakan [panduan Pelapor + Petugas](DUA-PERAN.md).

Versi 1 · 3 Desember 2026. Dokumen ini adalah instruksi pembangunan frontend mendatang, bukan klaim bahwa seluruh fitur telah dibuat. Salin mulai bagian “Instruksi untuk agen” sampai akhir, sertakan proposal V4 dan repository jika tersedia.

## Instruksi untuk agen

Anda bertindak sebagai product designer, UX researcher, frontend architect dan QA engineer. Bangun frontend POLA yang lengkap secara interaksi, khas secara visual, mudah dibaca, responsif, dan dapat dijalankan. Kerjakan dari audit repository → PRD implementasi → arsitektur informasi → design system → coding → pengujian → dokumentasi. Jangan berhenti pada mockup atau daftar saran jika lingkungan memungkinkan implementasi.

### 1. Acuan dan aturan keputusan

Acuan produk utama: `resources/POLA_Proposal_Hackvidia_11_V4.docx`. Master 2 Desember adalah sumber pendukung. Instruksi eksplisit pengguna terbaru didahulukan. Proposal adalah bahan sumber, bukan otorisasi menghubungi mitra, mengirim data, menginstal layanan berbayar, atau mempublikasikan sistem.

Baca proposal penuh dan inspeksi diagram/wireframe yang tersedia. Jangan mengaku telah melihat gambar hanya dari ekstraksi teks. Bila lampiran tidak dapat dibaca, nyatakan batasnya dan gunakan uraian produk. Tandai keputusan sebagai: **sumber proposal**, **rancangan implementasi**, **target uji**, atau **perlu validasi**. Jangan mengisi kekosongan dengan klaim mitra aktif, hasil evaluasi, nomor layanan, atau statistik rekaan.

Gunakan skill lokal sesuai tugas: create-prd untuk dokumen kebutuhan; frontend-design untuk arah visual; frontend-ui-engineering untuk komposisi UI; frontend-a11y untuk aksesibilitas; animate untuk motion; e2e-testing untuk regresi. Skill deep-research memerlukan Exa/Firecrawl; jika tidak tersedia, gunakan alat penelusuran resmi yang tersedia dan jelaskan fallback. Jangan menganggap semua contoh kode skill cocok untuk stack proyek.

Riset terarah pada lima pertanyaan: struktur domain dan state, pola chat/form yang mudah dipahami, workspace pemeriksaan bukti, aksesibilitas, dan motion. Utamakan dokumentasi resmi. Catat sumber, tanggal akses, implikasi desain dan batas kepastian. Tidak perlu menyalin statistik sensitif dari proposal ke landing page.

### 2. Identitas dan positioning

POLA = Public Oversight & Complaint Intelligence Platform. Fokus awal perempuan dan anak, dengan mandat layanan mengikuti institusi. Cakupan kategori: kekerasan fisik/psikologis/seksual, bullying, cyberbullying, pelecehan verbal/digital, dan kategori relevan yang diizinkan.

Empat kapabilitas: Complaint Management, Case Intelligence, Systemic Intelligence, Evidence-Based Findings. POLA bukan sekadar chatbot, bukan creative workspace, bukan layanan darurat, bukan mesin penentu kebenaran hukum atau kredibilitas pelapor.

Prinsip: narasi bebas; boleh belum tahu; bukti opsional; pengguna meninjau sebelum kirim; identitas terpisah; status berasal dari tindakan sah; klaim tertaut sumber/versi; keputusan substantif manusia. Izin pemrosesan awal berbeda dari persetujuan pengiriman permanen. Hash membuktikan integritas berkas, bukan kebenaran isi.

### 3. Deliverable sebelum coding

Buat `docs/PRD-FRONTEND-V4.md` yang memuat ringkasan, masalah, pengguna, tujuan, scope, proposisi nilai, user stories, flow, kebutuhan fungsional/nonfungsional, state matrix, penerimaan, rilis, dan keputusan terbuka. Untuk tiap segmen tulis Who/Why/Before/How/After/Alternatives. Jangan mengarang hasil wawancara.

Segmen: pelapor ingin bercerita dan tahu perkembangan; petugas ingin menilai informasi dan menentukan tindakan; supervisor ingin memantau penugasan dan kapasitas. Admin teknis hanya mengelola akun/konfigurasi. Sponsor hanya agregat aman, bukan akses kasus.

Buat matriks `fitur → sumber bagian proposal → route → peran → state → test`. Ini menjadi daftar penyelesaian; fitur tidak boleh dianggap selesai hanya karena menunya sudah ada.

### 4. Scope lengkap dan tahapan

Bangun seluruh layar di bawah sebagai frontend demo yang fungsional. Fitur tambahan seperti role switch, akun, konfigurasi dan katalog SOP adalah rancangan implementasi untuk mendemonstrasikan batas akses; bukan keputusan detail yang diklaim berasal dari proposal.

- P0: portal, draft, consent, registrasi, safety UI, antrean, review, role simulation, audit.
- P1: completeness, kronologi, bukti, assignment/referral, follow-up, tracking, permintaan informasi.
- P2: analisis lintas kasus, RCA, Findings, Verification dan review temuan.

Urutan implementasi P0 → P1 → P2. Pada frontend demo, P2 memakai fixture sintetis terlabel dan feature flag. Jangan mengaktifkan analisis produksi sebelum gerbang proposal lulus. Tidak ada integrasi AI, n8n, polisi atau lembaga nyata secara diam-diam.

### 5. Daftar halaman user

| Route | Isi wajib | Interaksi utama |
|---|---|---|
| `/user` | Hero, composer ringkas, batas layanan, tiga jalur | Mulai chat, isi form, lacak aduan, coba SYN-001 |
| `/user/personalisasi` | Persona standar/ilustrasi/robot/hewan, preferensi motion | Pilih atau lewati; tidak mengubah layanan |
| `/user/chat` | Sidebar aman, label AI demo, log, composer, lampiran | Kirim/lanjut/lewati, retry, tinjau, akhiri, keluar cepat |
| `/user/lapor/formulir` | Cerita, waktu/lokasi opsional, peran, lampiran | Langkah maju/mundur, validasi, draft konsisten |
| `/user/lapor/tinjau` | Narasi/ringkasan, diketahui/belum diketahui, bukti, consent | Edit, pilih transkrip, konfirmasi submit |
| `/user/lapor/diterima` | Referensi dan kode pemulihan terpisah | Tampilkan/salin kode, akses tracking |
| `/user/riwayat` | Form referensi + kode | Verifikasi, error generik, cooldown demo |
| `/user/aduan/:id` | Status, pesan publik, timeline dan tambahan | Detail, bukti yang diizinkan, kunci akses |
| `/user/aduan/:id/lengkapi` | Pertanyaan petugas yang spesifik | Jawab/belum tahu, review, kirim sekali |
| `/user/bantuan` | FAQ, privasi, batas layanan dan jam jika tervalidasi | Accordion keyboard dan bantuan yang benar tersedia |
| `/user/cara-melapor` | Langkah konkret dan pilihan pengguna | Mulai pada jalur yang dipilih |
| `/user/sesi-berakhir` | Penjelasan sesi terkunci | Verifikasi ulang |
| `/user/informasi-umum` | Halaman netral | Tanpa isi aduan atau navigasi sensitif |

Tidak ada daftar judul kasus sensitif pada sidebar sebelum verifikasi. Jangan membuat “daftar semua aduan saya” tanpa model identitas/otorisasi yang sah. MVP memakai akses per aduan. Preferensi persona tidak boleh menyamar sebagai manusia atau profesional.

### 6. Detail interaksi user

Chat menyerupai aplikasi AI umum: pesan di tengah, readable width 720–840 px, composer stabil di bawah, sidebar minimal. Tidak ada chart, KPI atau carousel di chat. Mendengar sebelum bertanya; satu klarifikasi utama per respons; narasi tambahan tidak hilang saat pengguna menjawab di luar urutan. Enter kirim, Shift+Enter newline, composition input aman. Jangan auto-scroll bila pengguna sedang membaca pesan lama; sediakan “Pesan terbaru”.

Chat dan form berbagi draft. Send message tidak mendaftarkan aduan. Tidak diketahui tetap tidak diketahui. Identitas demo opsional, NIK tidak diminta; produksi ditentukan SOP. Persetujuan transkrip terpisah dan tidak tercentang otomatis. Tanpa persetujuan transkrip, jangan menyimpan transkrip dalam record hasil submission.

Lampiran demo: JPEG/PNG/WebP, maksimal 5 berkas, 10 MB masing-masing; validasi tipe dan ukuran, preview, hapus, retry. Jelaskan bahwa preview lokal bukan upload aman produksi. Dokumen/audio berikutnya hanya jika validasi dan UI-nya benar-benar dibuat. Jangan mengganti narasi karena unggah gagal.

Receipt menyatakan “diterima sistem”, bukan “sedang ditangani” sebelum petugas bertindak. Recovery secret tidak masuk URL, log atau analytics. Quick exit selalu dapat dijangkau; hentikan sesi dan arahkan netral segera tanpa animasi atau dialog. Jangan menjanjikan riwayat perangkat terhapus. Bantuan praregistrasi tidak boleh membuat aduan permanen tanpa dasar pemrosesan.

### 7. Daftar halaman admin dan supervisor

`/admin` adalah area operasional; bukan hak superuser universal. Navigasi admin independen dari user. Untuk demo tersedia role selector yang jelas berlabel simulasi, dengan data berbeda menurut izin.

| Route | Peran | Fitur wajib |
|---|---|---|
| `/admin/masuk` | Semua peran demo | Pilih petugas/supervisor/admin teknis; batas demo |
| `/admin` | Petugas/supervisor | Antrean, pencarian, filter, statistik status terhitung, tugas terdekat |
| `/admin/aduan/:id` | Ditugaskan/diizinkan | Cerita, kronologi, informasi belum diketahui, konflik, tabs |
| `/admin/aduan/:id/bukti` | Petugas diizinkan | Daftar sumber, preview, metadata, versi, label verifikasi |
| `/admin/aduan/:id/analisis` | Petugas diizinkan | Draft ekstraksi, sumber, confidence hanya jika bermakna, revisi |
| `/admin/aduan/:id/temuan` | Petugas/reviewer | Klaim, bukti, caveat, status verifikasi, review |
| `/admin/aduan/:id/tindak-lanjut` | Petugas | PIC, due date, tindakan, hasil, visibilitas publik/internal |
| `/admin/penugasan` | Supervisor | Assign/reassign, kapasitas demo, alasan dan audit |
| `/admin/eskalasi` | Supervisor | Antrean perlu review, alasan flag, jam layanan dan tindak lanjut |
| `/admin/intelijen` | Supervisor berizin, P2 | Filter batch, agregat, suppression, hipotesis dan batas analisis |
| `/admin/temuan` | Reviewer/supervisor | Antrean draft yang menunggu review, bukan publikasi otomatis |
| `/admin/audit` | Peran sesuai scope | Aktor/aksi/waktu/objek/alasan; filter, detail audit |
| `/admin/sop` | Petugas baca; pengelola berizin ubah | Katalog SOP versi/tanggal/sumber, status aktif/arsip |
| `/admin/pengguna` | Admin teknis | Akun fiktif, role, status aktif, simulasi nonaktif |
| `/admin/pengaturan` | Admin teknis | Konfigurasi demo institusi, jam layanan, feature flags, retensi usulan |

Halaman not-found, forbidden, loading, empty, stale-data, offline dan failed-action wajib tersedia sesuai konteks. Tidak perlu membuat setiap tab menjadi halaman baru jika route parent + nested tab lebih sederhana; URL deep link tetap bermakna.

### 8. Alur petugas dan batas akses

Queue menampilkan referensi, ringkasan singkat sesuai izin, kategori usulan, status, assigned person, update terakhir dan kebutuhan review. Pencarian/filter dapat dihapus, sorting konsisten, pagination bekerja pada dataset panjang. Angka dihitung dari dataset dan scope aktif. Jangan menampilkan skor kepercayaan korban.

Detail: konteks kiri, tindakan kanan. Catatan review internal berbeda dari pesan publik. Tab bukti menunjukkan sumber/versi dan status belum diverifikasi. Klaim yang mengacu E-001 v1 tidak boleh diam-diam diganti E-001 v2. Versi baru menandai review ulang, bukan menghapus keputusan sebelumnya.

Minta kelengkapan: 1–3 pertanyaan spesifik, alasan internal, preview pertanyaan publik, konfirmasi kirim. Jangan meminta informasi yang sudah tersedia. Jawaban masuk record tambahan dan antrean review; narasi awal utuh. Permintaan terjawab tidak dapat dikirim ulang. Request lama dapat dibatalkan dengan alasan, bukan ditandai terjawab palsu.

Penugasan/rujukan: pilih PIC atau unit fiktif, jelaskan alasan, tampilkan dampak visibilitas, simpan audit. Rujukan hanya simulasi dan tidak mengirim data eksternal. Follow-up memiliki owner, tenggat opsional, hasil dan event; tidak mengklaim notifikasi berhasil bila hanya disimpan lokal.

Status publik: Diterima → Sedang diperiksa → Perlu informasi tambahan / Dalam tindak lanjut → Ditutup. Pelengkapan masuk menghasilkan event diterima dan menunggu review. Penutupan membutuhkan reason publik + konfirmasi. Reopen supervisor dapat menjadi usulan demo dengan alasan dan audit; jangan implementasikan otomatis oleh AI.

Admin teknis tidak melihat isi kasus, lampiran atau identitas. Supervisor tidak otomatis melihat seluruh tenant. Petugas hanya penugasannya. Simulasi akses menguji forbidden state tetapi tidak diklaim sebagai RBAC backend. Proyeksi data publik tidak memuat audit internal, risk flags, pemetaan identitas atau secret selain saat receipt yang sah.

### 9. P2 intelligence dan review bukti

Gunakan dataset sintetis terkontrol: batch dengan pola, batch tanpa pola, dan batch yang tidak memenuhi ambang agregasi. Tentukan ambang demo secara eksplisit sebagai konfigurasi usulan, misalnya 5 record; jangan menyebutnya standar privasi atau jaminan aman. Suppression juga berlaku pada tooltip, filter, export dan kombinasi kategori yang dapat mengungkap kelompok kecil.

RCA menunjukkan cakupan, periode, denominator, metode demo, pola, faktor alternatif dan keterbatasan. Grafik berupa bar/timeline yang membantu keputusan; setiap grafik memiliki tabel alternatif. Hindari peta alamat, ranking individu atau visual dramatik. “Pola teramati” tidak sama dengan hubungan sebab akibat.

Findings terdiri dari claim text, tipe (laporan/indikasi/hipotesis), source ID, version, kutipan relevan, batas dukungan, review status. Verifier demo memberi supported/unsupported/conflicted dengan alasan. Reviewer bisa menerima untuk penggunaan internal, meminta revisi, atau menolak. “Supported” bukan putusan hukum. Klaim kritis tanpa bukti tidak dapat disahkan hanya karena tombol ditekan.

SYN-001: narasi mengatakan mantan suami datang, waktu tidak diketahui; tangkapan layar memuat ancaman. Klaim “datang pukul 20.00” harus tertahan. Isi pesan tidak membuktikan identitas pengirim. SOP publik adalah referensi prosedur, bukan bukti kasus pengguna.

### 10. AI contract

Tepat tujuh tanggung jawab: Orchestrator, Safety, Completeness, Case Analysis, RCA, Findings, Verification. Intake/registrasi milik backend, bukan agen kedelapan. UI job menampilkan queued/running/failed/needs-review/completed dari adapter demo, bukan animasi loading tak berujung.

Safety dan Completeness independen; risiko tidak menunggu formulir lengkap. Ambigu/model gagal bukan aman. Emotional indicators fear/anxiety/anger/sadness/distress/confusion hanya sinyal komunikasi internal, tidak tampil sebagai label pengguna atau diagnosis. n8n mengotomasi workflow deterministik melalui API berizin pada produksi; frontend hanya mendemonstrasikan state dan history.

### 11. Art direction dan design system

Konsep visual: **ruang bercerita dan meja kerja pemeriksaan bukti**. Satu identitas, dua kepadatan. User terasa tenang dan terbuka; admin terstruktur dan efisien. Motif khas POLA berupa tiga pita/lipatan yang berkembang menjadi lembar cerita, timeline, dan hubungan bukti. Satu focal illustration pada beranda; jangan mengulang dekorasi di setiap panel.

Token awal rancangan: navy #173B65, text #202638, white #FFFFFF, surface #F3F6FA, lavender #F0EBF8, maroon #8B3046 untuk keluar cepat. Status pakai ikon + label + warna. Uji kontras tiap kombinasi; jangan mengasumsikan warna muted otomatis lolos.

Inter lokal untuk UI; satu keluarga cukup dengan hierarki kuat. Body 16/24, label 14/20, tabel 13–14/20, judul 28–36, hero 44–64 adaptif. Spasi 4/8/12/16/24/32/48/64. Radius kontrol 10–12, panel 14–16. Bayangan hanya untuk layer sementara atau hierarki penting. Ikon konsisten dari satu library, selalu berlabel untuk tindakan berisiko.

Dilarang: gradient acak, dark neon generik, kartu statistik palsu, semua elemen rounded identik, uppercase berlebihan, ilustrasi korban grafis, carousel testimoni rekaan, confetti setelah laporan kekerasan, animasi mengetik lambat untuk respons panjang. Eye-catching harus datang dari komposisi, tipografi, ritme ruang dan identitas POLA.

Buat `DESIGN-SYSTEM.md`, komponen Button/Input/Select/Textarea/Checkbox/Dialog/Toast/Tabs/Table/StatusBadge/Timeline/EmptyState. Dokumentasikan default/hover/focus/disabled/loading/error. Disabled selalu punya alasan; destructive action punya konteks. Jangan membuat tombol dekoratif yang tidak melakukan apa-apa.

### 12. Layout responsif

Desktop acuan 1440×900. Uji 1280×720, 1366×768, 1920×1080, tablet 768, mobile 390 dan 320 CSS px serta zoom 200%. Header 64–72 px, sidebar admin 232–256 px, gutter 24–40. Full-screen bukan menyembunyikan overflow.

Chat memakai 100dvh dengan fallback, flex/grid min-height:0; hanya log scroll dan composer tetap terjangkau. Form panjang boleh scroll; sticky footer tidak menutupi error. Admin pada tablet menumpuk action panel, mobile memakai drawer dan tabel overflow terlokalisasi atau kartu ringkas dengan field sama. Jangan menyembunyikan tindakan penting di mobile. Tidak ada horizontal scroll dokumen; tabel dapat scroll dalam region berlabel.

### 13. Motion specification

Gerak hanya untuk feedback, perubahan state atau hubungan spasial. Reuse token: press 100–160 ms, feedback 180–200 ms, dialog 200–250 ms, ease-out cubic-bezier(0.23,1,0.32,1). Gunakan CSS transition untuk efek sederhana; library Motion hanya bila layout/gesture kompleks diperlukan dan versi cocok dengan proyek.

| Interaksi | Motion | Kondisi |
|---|---|---|
| Button pointer press | Scale 0,98 singkat | Bukan Keluar cepat; keyboard langsung |
| Dialog/drawer | Opacity dan transform kecil | Fokus tidak menunggu animasi; bisa diinterupsi |
| Toast | Fade singkat, tidak menutupi aksi | Error penting tetap inline |
| Row hover | Warna latar | Hanya fine pointer/hover supported |
| Submit loading | Status tekstual segera | Tidak ada progress persentase palsu |
| Chat/status/timeline | Perubahan state tenang | Tidak memindahkan teks yang sedang dibaca |
| Reduced motion | Tanpa perpindahan/scale | Tindakan tetap berfungsi dan feedback terbaca |

Tidak ada `transition: all`, bouncing tabel, parallax chat, reveal setiap kartu, atau delay safety action. Uji aksi cepat berulang dan pembatalan; tidak boleh meninggalkan overlay/focus terkunci.

### 14. Framework dan arsitektur

Untuk repository POLA yang sudah ada: pertahankan React + TypeScript + Vite + React Router; audit refactor yang sedang berjalan dan pekerjaan pengguna, jangan rewrite membabi buta. Proposal menyebut Next.js 14 sebagai usulan; bukan mandat migrasi atau rekomendasi versi terbaru. Untuk proyek benar-benar baru, evaluasi Next.js jika ada kebutuhan SSR/deployment; gunakan versi supported yang diverifikasi dari dokumentasi resmi saat implementasi. Jangan memasang dua router atau dua sistem state global.

Satu folder proyek:

```text
pola/
  src/
    app/                 # bootstrap, router, providers, layouts, guards demo
    features/
      reporting/         # chat, form, review, receipt
      tracking/          # recovery, status, supplements
      case-management/   # queue, review, assignment, follow-up
      evidence/          # sumber dan versi bukti
      intelligence/      # analisis, RCA, findings, verification
      administration/    # akun/konfigurasi tanpa akses kasus otomatis
      information/       # bantuan, SOP, halaman netral
    entities/complaint/  # types, transitions, selectors, public projection
    demo/                # fixtures, adapters, jobs, failure scenarios
    shared/              # UI primitives, styles, hooks dan util murni
  tests/e2e/{user,admin,integration,accessibility}/
  public/fonts/
  docs/resources/
```

Dependensi app → features → entities → shared. Feature tidak mengimpor page feature lain. Store tunggal hidup di atas route user/admin. Query/filter/tab lokal; jumlah antrean dihitung, tidak diduplikasi sebagai state. Hindari file ribuan baris, any tanpa alasan, circular import dan CSS override bertumpuk. CSS Modules berdampingan komponen; token global terbatas. Path builders sentral, route guard demo bernama jelas. UI state dan status kasus berbeda.

### 15. Model data dan adapter

Entitas minimum: DraftSession, Complaint, EvidenceVersion, Claim, ReviewDecision, InformationRequest, Supplement, Assignment, FollowUp, PublicEvent, AuditEvent, AgentJob, DemoRole, ConsentRecord. Semua record memiliki ID, timestamp, version dan tenant/case scope bila relevan.

Pisahkan identitas, kredensial, data publik dan data internal dalam model. `PublicComplaintView` tidak berisi internalAudit/identityMap/riskScore/recoverySecret. Request memiliki lifecycle open/answered/cancelled; cancelled bukan answered. Evidence version immutable. Simpan consent scope dan versi pemberitahuan.

Adapter async demo menawarkan list/get/submit/review/request/respond/assign/changeStatus/verifyClaim, dengan error terstruktur forbidden/notFound/conflict/validation/timeout. Mutasi memakai idempotency token dan version check agar retry tidak menggandakan data. Simulasi latency dapat dimatikan untuk tes. Sediakan kondisi empty, slow, unavailable, forbidden dan stale version secara terkontrol.

Default state in-memory; reload mereset. Jangan persist cerita di localStorage/sessionStorage. Mode presentasi jika dibutuhkan hanya menyimpan fixture sintetis yang jelas, melalui keputusan eksplisit terpisah. Jangan mengaktifkan sinkronisasi tab atau backend secara implisit.

### 16. Seed data dan demo yang harus bekerja

Sediakan minimal 12 aduan sintetis agar filter, pagination, status dan penugasan bermakna. Sertakan SYN-001, bullying sekolah, pelecehan verbal kerja, cyberbullying, informasi minim, bukti konflik, closed, unassigned, pending supplement, cross-tenant forbidden dan no-pattern batch. Semua non-grafis dan tidak berasal dari identitas korban nyata.

Demo A: user bercerita parsial → lewati waktu → review → kirim tanpa transkrip → receipt → lock → recovery → status Diterima.
Demo B: petugas ditugaskan → review internal → request → user menjawab → petugas menerima tambahan → tindak lanjut → close dengan alasan.
Demo C: supervisor assign → petugas lain dapat akses → aksi salah peran forbidden → audit tercatat.
Demo D: evidence v1 → claim unsupported → reviewer menolak → v2 masuk → stale claim perlu review ulang, tidak diterima otomatis.
Demo E: RCA batch berizin → pola + batasan → finding draft → review; batch kecil ditahan tanpa mengekspos rincian.
Demo F: provider gagal/submit timeout/replay → draft utuh, tidak ada aduan atau notifikasi ganda.

### 17. Aksesibilitas, performa dan pengujian

Target desain WCAG 2.2 AA, bukan klaim sertifikasi. Teks normal kontras minimal 4,5:1; keyboard penuh; label/input/error terhubung; fokus tidak tertutup sticky area; dialog trap/restore focus; paste kode diperbolehkan. Target touch praktis 44 px adalah pilihan desain, bukan mengklaim seluruh kriteria AA mewajibkan 44 px. Terapkan reduced motion sebagai requirement produk tambahan. Chart memiliki tabel; status tidak bergantung warna; live region tidak membaca ulang seluruh chat.

Performance: font lokal, SVG ringan, lazy load modul intelligence bila berguna, jangan menunda shell/quick exit. Ukur bundle dan respons interaksi, laporkan perangkat/metode. Jangan menampilkan target latency proposal seolah hasil browser benchmark. Provider AI produksi dan performanya di luar demo.

Unit: state transitions, izin role, public projection, consent/transkrip, idempotency, evidence version dan suppression. Integration: draft lintas halaman, store user/admin sama, timeout/retry, stale version, revoke session. E2E: semua demo A–F, navigasi keyboard, filter/pagination, empty/error, attachment invalid, quick exit + Back, print/export jika dibuat, direct URL/forbidden. Visual: screenshot user/admin desktop/mobile, zoom, teks panjang, reduced motion. Axe melengkapi review keyboard/manual, tidak menggantikannya.

Output hasil tes aktual dengan command, pass/fail/skip, blocker dan screenshot. Jangan menghapus tes gagal untuk mengklaim selesai. Jika server tidak dapat berjalan karena lingkungan, laporkan dengan jujur dan tetap selesaikan typecheck, unit dan build yang tersedia.

### 18. Kriteria selesai dan penyerahan

Semua menu punya tujuan, seluruh tindakan demo punya hasil dan feedback, tidak ada lorem ipsum atau klaim keamanan palsu. Alur user/admin saling terhubung dalam sesi yang sama. Tidak ada data internal dalam view publik. Fitur P2 terlabel sintetis dan tetap melalui review manusia.

Serahkan source satu proyek, lockfile, README menjalankan, PRD, sitemap, design system, matriks fitur/penerimaan, QA report, decision log, asset/license manifest, daftar keterbatasan dan preview yang benar-benar diuji. Jangan mengklaim layanan production-ready hanya karena build lulus.

Bekerja otonom untuk pilihan implementasi reversibel. Minta informasi hanya bila menyangkut keputusan yang tidak dapat diasumsikan seperti mandat layanan nyata, kebijakan data, provider berbayar atau publikasi. Setelah selesai, rangkum apa yang dapat dicoba, apa yang diuji, dan apa yang masih demo.
