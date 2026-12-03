# V3 — tindak lanjut audit QA (3 Des 2026)

Audit independen: `docs/qa-v3/REPORT.md` (23 temuan: 0 blocker, 5 high, 8 medium, 10 low; 16 pelanggaran axe). Di bawah ini yang dikerjakan pada pass perbaikan, dan yang sengaja belum.

## Diperbaiki dan diverifikasi ulang

| Temuan | Perbaikan | Bukti |
|---|---|---|
| V3-QA-02 header 10 px dua baris | `AccessibilityLayout.module.css`: teks 12 px, `white-space: nowrap` untuk Kunci riwayat & Keluar Cepat | 390 px: tombol 44 px tinggi, `scrollWidth == clientWidth`; 768 px: 758/758 |
| V3-QA-03 "Riwayat" jadi ikon 17×44 | `ResponsiveLayout.module.css`: `font-size: 13px`, `min-height: 44px`, gap 8 | terukur 13 px, target 44 px |
| V3-QA-04 tabel admin terpotong | `AdminWorkspace.module.css`: kolom pertama `sticky`, petunjuk "Geser untuk melihat kolom lain" di ≤900 px, `overscroll-behavior-x: contain` | 390 px: dokumen 390/390, tabel bergulir di dalam wadah |
| V3-QA-05 nama aksesibel logo | `UserLayout.tsx`: `aria-label="pola. Demo — beranda"`; `AdminLayout.tsx`: `"pola. Admin — ruang kerja"` | `tests/ux-audit.spec.ts` (axe WCAG 2.2 AA) lulus |
| V3-QA-07 chat tanpa H1 | `ChatPage.tsx`: `<h1 class="sr-only">Percakapan dengan asisten POLA</h1>` | axe `page-has-heading-one` hilang, ux-audit lulus |
| V3-QA-08 landmark ganda & aria terlarang | `StaffSidebar`/`CaseActionPanel`: `aria-label` pada `aside`; `.staff-tabs` diberi `role="group"` | axe `landmark-unique` tidak lagi muncul di detail |
| V3-QA-10 menu admin 34 px, Escape mati | `StaffSidebar.tsx`: handler Escape menutup + mengembalikan fokus; `AdminWorkspace.module.css`: tautan menu `min-height: 44px` | terukur 44 px |
| Duplikasi label "Bukti" (bagian dari QA-01) | Tab rute `Bukti` → `Ruang bukti`, sehingga tidak lagi bentrok dengan tab dokumen | detail kasus |
| V3-QA-16 theme-color | `index.html`: `#faf8f3` | — |

Setelah perbaikan: `typecheck` 0, `build` 0, unit 12/12, e2e **29 lulus / 3 gagal** (tiga kegagalan lama, tanpa regresi baru), `tests/ux-audit.spec.ts` 5/5 (termasuk axe di 7 rute).

## Belum dikerjakan (jujur, bukan "selesai")

- **V3-QA-01 (high):** header + tab rute hilang di `/analisis` dan `/tindak-lanjut`. Perlu layout rute `:ref/*` bersama; bukan perbaikan CSS.
- **V3-QA-06:** ukuran H1 antar-halaman (27–50 px) belum diseragamkan ke `--type-h1`; override per halaman masih ada.
- **V3-QA-09:** teks nonaktif 3.45–3.53:1 di formulir/riwayat.
- **V3-QA-11/12:** kartu formulir 523 px di 768 dan rail chat 186 px di 768.
- **V3-QA-13:** breadcrumb admin masih statis "Operasional / Antrean aduan".
- **V3-QA-14/15/17/18/19/20/21/22/23:** alasan nonaktif via CSS `::before`, pil pecah di 320, format tanggal `mm/dd/yyyy`, judul penerimaan (tes mengunci teksnya), jumlah KPI vs tabel, inline style, H1 berupa kode referensi, target sentuh <44 px, auto-scroll galat chat.
- **staff.spec:105 / v4-workspace.spec:7 / pola.spec:145** tetap gagal karena kontrak tes lama (menu mobile di balik toggle, label "Aduan" tidak ada, dialog tanpa tombol "Keluar Cepat"), bukan karena tema.
