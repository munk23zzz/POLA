# Matriks fitur V4

> **Pembaruan 4 Desember 2026.** Rujukan peran, rute staf dan hasil uji di bawah mencatat versi sebelum migrasi. Untuk keputusan akses aktif dan bukti yang masih perlu dikumpulkan, gunakan [panduan Pelapor + Petugas](DUA-PERAN.md).

Status “kode” berarti diimplementasikan, bukan klaim telah lulus browser QA.

| Fitur / sumber | Route | Peran | State / bukti uji | Status |
|---|---|---|---|---|
| Portal dan chat, Lampiran A | /user, /user/chat | Pelapor | script, gagal/retry, draft; pola/proposal E2E | Kode dipertahankan dan diperluas persona |
| Personalisasi, Lampiran A | /user/personalisasi | Pelapor | 4 ikon, motion; v4-workspace E2E | Kode |
| Form, review, receipt, Lampiran A | /user/lapor/* | Pelapor | validation/consent/transkrip unit | Unit lulus; browser tertahan |
| Recovery/tracking, Lampiran A | /user/riwayat, /user/aduan/:reference | Pelapor terverifikasi demo | kode, lock, status; pola E2E | Kode |
| Kelengkapan, P1 | /user/aduan/:reference/lengkapi | Pelapor | jawab/cancel unit | Unit lulus |
| Queue dan review, Lampiran B | /admin, /admin/aduan/:reference | Petugas/supervisor | search/filter/sort/page, review unit | Kode + unit |
| Evidence, Lampiran B | /admin/aduan/:reference/bukti | Petugas/supervisor | preview lokal + E-001 sintetis | Kode; verifikasi produksi belum ada |
| Case Analysis, 4.2 | /admin/aduan/:reference/analisis | Petugas/supervisor | ekstraksi field / gagal provider demo | Kode, deterministik |
| Follow-up, P1 | /admin/aduan/:reference/tindak-lanjut | Petugas/supervisor | owner/due/catat/selesai | Kode internal |
| Penugasan dan eskalasi, Lampiran B | /admin/penugasan, /admin/eskalasi | Supervisor | assign + scope tenant unit | Unit lulus |
| Findings/Verification, P2 | /admin/temuan, /admin/aduan/POLA-DEMO-2026/temuan | Supervisor | unsupported/stale/review/revisi unit | Kode fixture SYN-001 |
| Agregat/RCA, P2 | /admin/intelijen | Supervisor | suppression unit; table alternatif | Kode fixture |
| Audit, P0 | /admin/audit | Sesuai scope | tindakan, aktor, alasan, cari | Kode in-memory |
| SOP, usulan UI | /admin/sop | Petugas/supervisor | cari/accordion | Katalog baca |
| Akun/config, usulan UI | /admin/pengguna, /admin/pengaturan | Admin teknis | toggle akun, jam, flag P2 | Simulasi; bukan account enforcement |
| Responsif/a11y, target | Semua | Semua | 6 viewport pada v4-workspace E2E, suite lama axe | Tes tersedia; belum dieksekusi browser |
| API/replay/stale multi-klien, master prompt | Adapter produksi | Berizin | Belum ada API | Belum diimplementasikan |
| Consent AI, autentikasi, storage aman | Backend/AI produksi | Berizin | Di luar demo lokal | Belum diimplementasikan |

Scope data: 12 fixture unik termasuk satu lintas tenant yang tidak tampil pada antrean operasional; angka di UI mengikuti scope aktif. Tidak ada klaim seluruh fitur master prompt selesai atau production-ready.
