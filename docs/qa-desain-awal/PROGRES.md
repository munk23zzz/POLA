# Progres — Desain Awal POLA (frontend)

> **Pembaruan 4 Desember 2026.** Rujukan peran, rute staf dan hasil uji di bawah mencatat versi sebelum migrasi. Untuk keputusan akses aktif dan bukti yang masih perlu dikumpulkan, gunakan [panduan Pelapor + Petugas](../DUA-PERAN.md).

Terakhir diperbarui: 4 Desember 2026 · worktree `pola-desain-awal` · branch `desain-awal-rapi`

## Ringkasan status

| Tahap | Status | Bukti utama |
|---|---|---|
| 0 — peta alur & baseline | Selesai | `baseline/browser.log`, `screens/`, matriks di bawah |
| 1 — kendali pelapor sebelum bercerita | Selesai | gerbang chat, 3 pilihan, Bantuan + Keluar Cepat, contoh nada sintetis |
| 2 — tinjauan, struk, akses kembali | Selesai | consent wajib, transkrip mati, kirim ganda ditahan, reload/Back diuji |
| 3 — petugas & kelengkapan | Selesai | header kasus konsisten, permintaan 1–3, jawaban/dibatalkan, status publik |
| 4 — bukti, temuan, agregat | Selesai | tautan N-001/E-001 v1, klaim tanpa dukungan ditahan, ambang <5 |
| 5 — uji terpadu & serah terima | Selesai | typecheck 0 · unit 12/12 · E2E 47/47 · build subpath diuji |

Perintah terakhir:

```bash
npm run typecheck          # exit 0
npm test                   # 12 passed (2 files)
npx playwright test        # 47 passed (1.5m)
VITE_BASE=/POLA/ npm run build
```

Build diuji dari server lokal yang melayani `/POLA/` dengan fallback SPA:
beranda, deep link `/POLA/user/chat`, kirim pesan, dan reload pada subpath
memuat aset `/POLA/assets/...` dengan benar.

## Matriks kebutuhan proposal → kondisi UI

| Kebutuhan (proposal) | Rute/peran | Kondisi saat ini | Status |
|---|---|---|---|
| Portal empatik, narasi bebas, tanpa istilah hukum | `/user`, `/user/chat` | Gerbang menjelaskan simulasi sebelum mengetik; narasi bebas; chip boleh dilewati | Teruji UI |
| Personalisasi opsional, tidak mengubah akses | `/user/personalisasi` | 4 persona; copy menyatakan tidak mengubah akses/pemeriksaan | Teruji UI |
| Klarifikasi kontekstual yang dapat dilewati; “belum diketahui” | `/user/chat`, `/user/lapor/tinjau` | Chip “Lewati pertanyaan”, waktu/lokasi kosong menjadi “Belum diketahui” | Teruji UI |
| Enam indikator komunikasi untuk adaptasi internal | `/user/chat` (Kontrol demo) | Enam contoh nada sintetis; tidak ada deteksi, label, atau skor; default netral | Simulasi terbatas (tanpa model) |
| Bukti opsional, tanpa memblokir cerita | composer, tinjauan | Maks 5 foto/10 MB, preview lokal; aduan tetap bisa dikirim tanpa foto | Teruji UI |
| Tinjau & konfirmasi sebelum registrasi | `/user/lapor/tinjau` | Persetujuan wajib; transkrip opt-in default mati; kirim ganda ditahan | Teruji UI |
| Status terverifikasi (referensi + kode) | `/user/riwayat`, `/user/aduan/:ref` | Referensi saja ditolak; pasangan benar membuka status; kode acak 24 hex | Teruji UI |
| Keluar aman & halaman netral | Keluar Cepat → `/user/informasi-umum` | Sekali klik; sesi berakhir; Back tidak menampilkan cerita | Teruji UI |
| Antrean, detail, penugasan/rujukan, audit | `/admin`, `/admin/penugasan`, `/admin/audit` | Antrean per peran; alasan + kapasitas penugasan; jejak lokal | Teruji UI (memori) |
| Case Intelligence: risiko, kronologi, konflik, belum diketahui | `/admin/aduan/:ref` | Catatan “Perlu ditinjau petugas” dengan sumber N-001; tanpa klasifikasi otomatis | Simulasi terbatas |
| Completeness Gate (1–3 pertanyaan) | panel tindakan → pelacakan | Maks 3 pertanyaan; pelapor dapat menjawab “belum diketahui”; status permintaan: menunggu/dijawab/dibatalkan | Teruji UI |
| Tindak lanjut & status dari petugas | `/admin/aduan/:ref/tindak-lanjut`, detail | Status hanya berubah lewat tindakan petugas + alasan; penutupan butuh konfirmasi | Teruji UI |
| Bukti berversi & temuan tertaut sumber | `/admin/temuan`, `/admin/aduan/:ref/bukti` | Klaim menampilkan kutipan, versi, tautan N-001/E-001 v1; tanpa dukungan/versi usang → penerimaan dinonaktifkan | Teruji UI |
| Agregat berizin, ambang <5, bukan kausalitas | `/admin/intelijen` | Tiga keadaan: kelompok ditahan, belum cukup dukungan, tanpa pola; penjelasan alternatif | Teruji UI |
| Admin teknis tidak membaca kasus | `/admin/aduan/:ref` (teknis) | “Akses dibatasi”; tidak ada cuplikan kasus di DOM | Teruji UI (guard frontend) |
| Safety agent, RBAC server, Identity Vault, RAG, n8n, dataset 300+ | — | Tidak ada backend/model; UI menyatakan batas demo | Di luar frontend |

## Perubahan yang dikerjakan

- **Gerbang chat** (`ChatPage.tsx` + `ChatPage.module.css`): penjelasan simulasi,
  tiga pilihan nyata (lanjut simulasi, formulir tanpa asisten, Bantuan), Keluar
  Cepat, catatan “bukan layanan darurat”, dan contoh nada respons sintetis
  (takut/cemas/marah/sedih/tertekan/bingung) tanpa deteksi emosi.
- **Store demo menjadi memori tab** (`DemoStoreProvider.tsx`): tidak ada cerita,
  foto, atau kode akses yang tersimpan di `localStorage`; fixture sintetis
  dimuat ulang setiap reload.
- **Tinjauan** (`ReviewPage.tsx`): “Belum diketahui”, salinan batas sesi sebelum
  mengirim, dan pengunci `sending` agar klik ganda tidak menggandakan aduan.
- **Struk** (`ReceiptPage.tsx`): salinan akurat tentang masa berlaku sesi dan
  tautan “Lihat aduan ini di ruang petugas (demo)”.
- **Header kasus bersama** (`CaseHeader.tsx`): dipakai detail, analisis, dan
  tindak lanjut sehingga referensi/status tidak hilang saat pindah bagian.
- **Pelengkapan** (`SupplementPanel.tsx`): status permintaan menunggu / dijawab /
  dibatalkan.
- **Temuan** (`IntelligencePages.tsx`): tautan sumber N-001 dan E-001 v1;
  ambang agregat hanya menahan seluruh tampilan bila semua kelompok <5.
- **Bukti** (`EvidencePanel.tsx`): foto sesi dipisahkan dari contoh E-001 v1;
  tidak ada hash atau klaim keaslian palsu.
- **Identitas merek** (`src/assets/logo-mark.png`, `UserLayout.tsx`,
  `AdminLayout.tsx`, `UserFooter.module.css`, favicon): simbol logo dari berkas sumber
  dipotong 1:1 dengan latar transparan, wordmark POLA kapital, favicon 32/64/180.
- **Palet** (`tokens.css`, `Primitives.module.css`): ungu logo `#5B2E91`,
  magenta `#C9356B`/`#E14B7E`, tinta `#241247`; tombol primer dan gelembung
  pengguna solid tanpa gradasi. Warna perhatian memakai rose `#B83065`
  (bukan emas), focus ring ungu `#7B3FA0`, dan semantik sukses digeser ke
  teal `#2F6B5F` agar menyatu dengan ungu.
- **Formulir aduan** (`ReportFormPage.tsx` + `Reporting.module.css`):
  bilah progres langkah, kepala kartu berikon, panel panduan samping,
  rail langkah dengan garis penghubung dan status selesai, serta navigasi
  kartu yang tetap di kaki tanpa menutupi field. Untuk layar ≥1366×780
  ditambahkan kolom kanan “Setelah dikirim” agar ruang tidak kosong.
- **Copy publik** ditulis ulang tanpa kata “demo/simulasi/prototipe/fiktif”;
  badge “Demo” dihapus, referensi kasus menjadi `POLA-2026…`, alat uji
  disembunyikan pada build produksi, dan FAQ/bantuan memakai bahasa layanan.
- **Shell `/user/chat`** (`ChatPage.tsx`): header global disembunyikan;
  sidebar memuat logo POLA, navigasi (Cara melapor, Bantuan, Personalisasi),
  Riwayat, kendali percakapan, dan Keluar Cepat. Di ponsel sidebar menjadi
  bilah atas dua baris dengan nav yang dapat digeser.
- **Gerbang chat** (`ChatPage.tsx`): tata letak dua kolom — pilihan cara
  bercerita di kiri, panel “Yang akan terjadi” + privasi + peringatan
  layanan darurat di kanan; konten dipusatkan vertikal, dan versi ponsel
  menumpuk dengan panel setelah pilihan.
- **Tes**: `tests/desain-awal.spec.ts` (11 tes alur, termasuk gerbang, sesi,
  nada sintetis, temuan tertahan, dan struk → antrean petugas), penyesuaian
  spesifikasi lama untuk gerbang chat, dan satu tes unit pembatalan permintaan.

## Keputusan & batas yang perlu diketahui

1. **Penyimpanan lokal terbatas.** Aduan yang sudah dikirim disimpan di
   perangkat (localStorage) agar dapat dibuka kembali dengan nomor dan kode.
   Draf percakapan, foto, dan transkrip yang tidak disertakan tidak disimpan.
   Keluar Cepat menghapus salinan lokal. Untuk produksi, penyimpanan harus
   dipindahkan ke backend dengan kontrol akses dan retensi.
2. **Kontinuitas lintas peran** bekerja dalam satu browser karena data lokal
   dibagi antar-tab; perangkat lain tidak melihat aduan yang sama.
3. **Safety** masih berupa anotasi fixture “Perlu ditinjau petugas”; tidak ada
   skor risiko, alert, atau klasifikasi otomatis.
4. **Uji formatif belum dijalankan.** Lembar tugas tersedia terpisah; angka
   partisipan/capaian belum boleh diklaim.

## Pekerjaan lanjutan (di luar frontend)

- Backend FastAPI/PostgreSQL/Redis, OIDC/RBAC server, audit persisten,
  Identity Vault, object storage + hash bukti.
- Tujuh tanggung jawab agen + RAG/n8n, evaluasi recall/F1/latensi, dataset
  300+ dan kurasi 30–40 kasus.
- Uji formatif 4 pelapor + 4 petugas, telaah ahli anak/PDP, dan pilot berizin.
- Deployment (tidak dijalankan pada sesi ini): cukup `VITE_BASE=/POLA/ npm run build`
  lalu terbitkan `dist/` ke Pages setelah persetujuan.
