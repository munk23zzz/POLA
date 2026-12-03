# Skill desain dan motion POLA

Dipasang 3 Desember 2026 menggunakan helper resmi skill-installer dengan tujuan **project-local** `.agents/skills`, bukan direktori global pengguna. Dapat digunakan saat proyek ini dibuka pada sesi/giliran agent berikutnya; `AGENTS.md` menunjukkan lokasi file agar IDE yang mendukung instruksi proyek dapat menemukannya. Tidak perlu mengaktifkan plugin berbayar.

| Skill | Fungsi | Lokasi |
|---|---|---|
| emil-design-eng | Review kualitas interaksi, komponen dan aksesibilitas | [SKILL.md](../.agents/skills/emil-design-eng/SKILL.md) |
| animate | Memilih dan menerapkan motion dengan tujuan yang jelas | [SKILL.md](../.agents/skills/animate/SKILL.md) |

Sumber: [emilkowalski/skills](https://github.com/emilkowalski/skills), lisensi [MIT](https://github.com/emilkowalski/skills/blob/f2a50de0df80919bea4a498af1c7d2b38bce5ebf/LICENSE). Revision pin: `f2a50de0df80919bea4a498af1c7d2b38bce5ebf`. Tiap folder menyertakan LICENSE dan SOURCE.json. Installer hanya mengunduh berkas skill; tidak menjalankan skrip pihak ketiga atau memasang hook.

Penerapan untuk POLA: feedback pointer pada tombol, dialog skala ringan, status tanpa pergeseran layout, motion off untuk keyboard/reduced motion dan keluar cepat. Menggunakan CSS serta Web Animations API; tidak menambah runtime motion library untuk efek sederhana.

Skill merupakan panduan, bukan bukti bahwa semua fitur produksi sudah selesai. PRD dan proposal POLA tetap menjadi acuan utama. Rujukan opsional ke skill saudara dalam repositori upstream tidak berarti seluruh koleksi sudah dipasang; paket ini memuat dua skill di atas.
