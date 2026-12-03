# Design upgrade v3 — ringkasan arah untuk implementer

Riset: 12 situs dibuka langsung (tangkap layar di `docs/refs/` dan `docs/refs/research-3h/`). Yang diambil hanya teknik, bukan tampilan yang ditempel.

## Yang dipelajari dan dipakai

| Sumber | Teknik yang diadopsi | Yang tidak dipakai |
|---|---|---|
| Mercury | satu permukaan hero yang kuat; CTA pil + isian sebaris | foto sinematik (tidak sesuai layanan sensitif) |
| Superhuman | judul 64–80 px, tracking rapat, produk mengambang di hero | gradasi ungu penuh layar |
| Vercel | monokrom, judul kiri besar, tombol sekunder bergaris tipis, baris logo | tema gelap penuh |
| Family | permukaan membulat dan lembut | **animasi masuk yang membuat konten sempat pudar** — jangan |
| Stripe | satu frasa bergradasi saja | garis pelangi di mana-mana |
| Headspace | bentuk 2D sederhana, hangat | saturasi tinggi |
| GOV.UK / NHS | kejelasan form, error summary, exit page | gaya "dokumen pemerintah" |
| Rauno Craft | detail hover/fokus/tekan yang presisi | — |

## Prinsip

1. Satu kanvas (`--paper`), putih hanya untuk kartu. Satu keluarga display (Instrument Serif) untuk H1; Inter untuk UI.
2. Satu sistem kontrol. Tidak ada radius baru di luar `--r-sm/--r-field/--r-md/--r-card/--r-panel/--r-pill`.
3. Gerak hemat: satu koreografi masuk per halaman, hover 160 ms, dialog 220 ms. `prefers-reduced-motion` mematikan semuanya.
4. Warna hanya dari token. Aksen: maroon = risiko/keluar, plum = kehadiran AI, success/info untuk status. Tidak ada gradasi baru kecuali satu frasa di hero.
5. Setiap halaman punya: kicker, H1 serif, satu kalimat pendukung, satu aksi utama yang jelas, dan satu aksi tenang.
6. Label memakai kalimat biasa (bukan HURUF KAPITAL SEMUA). Penomoran hanya untuk urutan nyata.
7. Keadaan harus lengkap: default, hover, fokus, aktif, nonaktif (dengan alasan), memuat, kosong, galat.

## Token baru (sudah ada di tokens.css)

`--space-1..9`, `--page-max`, `--prose-max`, `--section-gap`, `--type-hero/h1/h2/h3/body/ui/label`, `--shadow-1/2/3`, `--r-pill`, `--dur-instant/fast/base/slow/reveal`, `--ease-standard/enter`.

## Per area

**Portal (ChatPage.module.css, Reporting.module.css)** — percakapan, formulir, tinjau, penerimaan, pelacakan, bantuan, panduan, personalisasi, pemulihan.
- Percakapan: gelembung asisten kartu putih (radius 16, sudut kiri-bawah 4, `--shadow-1`), pengguna tinta; avatar plum; composer kartu dengan hint nonaktif; waktu pesan 12 px `--ink-mute`.
- Formulir: kartu putih ≤760 px, label 13 px `--ink-soft`, bantuan 13 px, galat di bawah field + ringkasan di atas, field 44 px.
- Penerimaan: nomor kasus sebagai blok mono/tabular, kode akses satu kali dengan peringatan; jangan pernah menaruh kode di URL.
- Pelacakan: timeline dengan garis 1 px dan titik status; status bukan warna saja.
- Bantuan/panduan: artikel 68ch, subjudul 20–22 px, daftar dengan jarak 8 px.

**Admin (AdminWorkspace.module.css, Workspace.module.css, layouts)**
- KPI: angka 30–34 px tabular, label 13 px, delta opsional, kartu radius 16, garis `--border-soft`.
- Tabel: header 12 px `--ink-soft` kalimat biasa, baris 14 px, garis `--border-soft`, hover `--surface-2`, baris terpilih memakai latar `--plum-wash` + garis kiri 2 px.
- Detail kasus: panel kanan 320–340 px, badge status teks + ikon, tab dengan indikator bawah 2 px tinta.
- Sidebar: item aktif memakai latar terang + garis kiri 2 px; ikon 18 px; jarak 4 px.
- Jangan menambah gradasi, jangan membuat semua kartu berbayang sama.

**Landing (HomePage)**
- Hero: judul serif besar, satu frasa italic; ornamen garis (bukan blob); CTA pil tinta + tautan tenang; kartu composer sebagai satu-satunya permukaan mengambang.
- Seksi proses: 3 langkah dengan garis penghubung 1 px, nomor italic serif, bukan tiga kartu identik.
- Footer: wordmark, tiga kolom tautan, baris meta prototipe; latar `--paper-deep`.
- Satu koreografi masuk (stagger 70 ms). Tidak ada parallax.

## Kriteria terima

- Tidak ada overflow horizontal di 320/375/390/768/1024/1440.
- Semua teks ≥4.5:1 (kecil) dan ≥3:1 (besar); `--gold` tidak untuk teks.
- `npm run typecheck`, `npm run build`, `npm test` hijau; `npm run test:e2e` tidak lebih buruk dari 29 lulus / 3 gagal (kegagalan lama: dialog keluar, nav admin mobile, label "Aduan").
- Tangkapan layar 1440/1024/390/320 untuk tiap halaman yang disentuh, disimpan di `docs/refs/v3/`.
- Tidak mengubah teks, `aria`, `role`, atau struktur DOM yang dipakai tes.
