# Review Admin POLA V4 — penilaian dan perbaikan

> **Pembaruan 4 Desember 2026.** Rujukan peran, rute staf dan hasil uji di bawah mencatat versi sebelum migrasi. Untuk keputusan akses aktif dan bukti yang masih perlu dikumpulkan, gunakan [panduan Pelapor + Petugas](DUA-PERAN.md).

Tanggal: 4 Desember 2026 · Lingkup: 10 rute admin pada 3 peran demo (petugas, supervisor, admin teknis).

## Metode

- Tangkapan 1440×1000 untuk setiap rute; 390 untuk antrean; 1024/768/390 untuk uji luapan.
- `scripts/admin-audit.mjs`: axe-core (wcag2a/2aa/21aa/22aa), hitung `h1`, breadcrumb, luapan horizontal.
- Pemeriksaan manual: hierarki, kepadatan, konsistensi header, label demo, perilaku tabel.

## Skor (penilaian, bukan sertifikasi)

| Halaman | Skor | Catatan |
|---|---|---|
| Antrean aduan | 8/10 | KPI + tabel jelas; kolom bukti dulu berisi "0 lampiran/0 pelengkapan" berulang |
| Detail aduan | 7/10 | Tiga zona bagus; dua lapis tab dan default status berisiko |
| Penugasan | 8/10 | Form + kapasitas tim seimbang; tanpa riwayat penugasan |
| Perlu perhatian | 7/10 | Empty/state jelas; aksi massal belum ada |
| Intelijen agregat | 7.5/10 | Setelah perbaikan: satu bar + "4 kategori ditahan" |
| Review temuan | 7.5/10 | Konsisten; keterkaitan bukti–temuan masih tipis |
| Jejak aktivitas | 7/10 | Empty state jelas; tanpa filter aktor/tanggal |
| Pedoman & SOP | 8/10 | Kini punya ringkasan satu baris; isi masih draft |
| Pengguna | 6.5/10 | Fungsi simulasi status; tanpa tambah/ubah peran |
| Pengaturan | 6.5/10 | Form tipis; kini ditambah blok Lingkungan read-only |

## Yang diperbaiki pada pass ini

1. **Breadcrumb salah konteks** — dulu semua halaman menulis "Operasional / Antrean aduan". Kini mengikuti rute (Penugasan, Jejak aktivitas, Intelijen agregat, dst.).
2. **Empat label demo di satu layar** — kicker "Operasional demo", pil "Sesi sementara · Data sintetis", "Lingkungan demo", dan "Data demo" pada antrean. Kini: topbar "Lingkungan demo" + satu pil "Data sintetis" per halaman.
3. **Judul bergaya slogan** — "Orang yang tepat. Langkah yang jelas.", "Jaga batasnya.", "Ruang kerja yang terarah." menghambat pemindaian. Kini H1 = nama tugas (Penugasan, Pengguna, Pengaturan, Intelijen agregat, Review temuan, Jejak aktivitas, Pedoman & SOP); deskripsi tetap.
4. **Antrean**: slogan pembuka dan blok "Sesi simulasi aktif" dihapus; badge jadi "9 aduan · 8 aktif · 1 ditutup" sehingga rekonsiliasi dengan KPI (2+3+1+2=8 aktif).
5. **Kolom "Informasi tersedia"** yang selalu "0 lampiran / 0 pelengkapan" diganti "Bukti & kelengkapan" dengan satu status ringkas ("Tanpa bukti") dan kontras 4.9:1 (sebelumnya 2.4:1, dilaporkan axe).
6. **Detail**: tab "Ringkasan & review" → "Review aduan", "Ruang bukti" → "Verifikasi bukti" (menghapus dua tab bernama Ringkasan); ringkasan cerita dua baris ditambahkan di bawah referensi agar konteks terbaca sebelum detail.
7. **Intelijen**: baris "Ditahan" berulang (4 dari 5) diganti satu baris "4 kategori lain ditahan karena berisi <5 aduan"; tabel data mengikuti.
8. **SOP**: kartu 82 px berisi judul saja kini menampilkan ringkasan satu baris di summary.
9. **Pengaturan**: blok "Lingkungan" read-only (mode data, backend, retensi, versi) supaya halaman tidak terasa kosong tanpa mengklaim fitur.
10. **Tes**: `tests/v4-workspace.spec.ts` menyesuaikan H1 baru. Hasil: **36/36 e2e lulus**, axe **0 pelanggaran di 10 rute**, luapan **0** pada 1024/768/390.

## Masih perlu keputusan (belum diubah)

- **Dua lapis tab di detail** (Review/Bukti/Analisis/Tindak lanjut lalu Ringkasan/Lampiran/Pelengkapan/Riwayat). Bisa disederhanakan: hapus tab "Verifikasi bukti" level atas, biarkan "Lampiran" di dalam review.
- **Default status berisiko**: pada kasus "Perlu dilengkapi", pilihan status sudah terisi "Dalam tindak lanjut". Sebaiknya placeholder "Pilih status" + validasi, atau default ke status saat ini.
- **Tidak ada kolom usia/SLA** di antrean. Untuk triase, "Masuk" (relatif) lebih penting daripada kolom bukti.
- **Pemilih peran adalah alat demo, bukan otorisasi** — sudah dinyatakan di UI; jangan dianggap kontrol keamanan.
- **Jejak aktivitas** hanya pencarian teks; filter aktor/tanggal dan ekspor read-only belum ada.
- **Pengguna** tidak bisa menambah akun/mengubah peran; sesuai batas demo, tetapi perlu kalimat eksplisit "di luar lingkup demo".
- **Pengaturan** reset saat reload; konsisten dengan label, tetapi bisa membingungkan saat presentasi.
- **Sidebar**: catatan keamanan 3 baris memakan ruang; kandidat dipindah ke tooltip/footer.
- **Label "Operasional"** pada breadcrumb tidak menambah informasi; bisa diganti "Ruang petugas".

## Bagian yang sebaiknya tidak ada

- Slogan sebagai H1 di halaman operasional (sudah dihapus).
- Pil "Sesi simulasi aktif" di antrean (sudah dihapus; status sesi sudah ada di sidebar).
- Baris "Ditahan" berulang di distribusi status (sudah diringkas).

## Bagian yang seharusnya ada

- Usia aduan / SLA dan penanda "belum ditugaskan" di antrean.
- Aksi cepat "Tugaskan" dari baris antrean untuk supervisor.
- Ringkasan satu baris pada baris tabel (sudah ada), plus penanda bukti terverifikasi.
- Filter dan ekspor read-only pada Jejak aktivitas.
- Konfirmasi/diff sebelum menyimpan perubahan status pada detail.

## Pembersihan chrome demo (permintaan lanjutan)

Dihapus dari workspace admin:

- Pil "Data demo" di header admin dan chip "Lingkungan demo" di topbar (duplikat).
- Badge "Data sintetis" pada setiap kop halaman.
- **Pemilih peran di sidebar** — peran kini ditentukan saat masuk lewat gerbang `/admin/masuk`; sidebar menampilkan pengguna aktif (Nadia/Rina/Bima) tanpa kontrol ganti peran.
- Label "demo/simulasi" pada tombol dan salinan: "Simulasikan nonaktif" → "Nonaktifkan", "Simpan konfigurasi demo" → "Simpan konfigurasi", "Jam operasional simulasi" → "Jam operasional", "Unit pendampingan demo" → "Unit pendampingan", "Asisten AI demo" → "Asisten AI", "Aduan demo ditutup" → "Aduan ditutup", tag "P2 demo" dihapus.
- Nada halaman (kicker "Operasional demo", "Sesi sementara · Data sintetis", slogan) tetap dihapus dari pass sebelumnya.

Satu baris kejujuran tersisa di kaki sidebar: "Data sintetis · bukan layanan produksi" — agar demo tidak diklaim sebagai sistem produksi.

Catatan: referensi aduan seperti `POLA-DEMO-2026` tetap memakai kata DEMO karena itu nilai data, bukan label antarmuka.
