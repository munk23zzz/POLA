# Snapshot — 3 Desember 2026

Titik simpan setelah pass tema terpadu. Dua bentuk simpanan:

1. **Git** di folder ini (dibuat pada snapshot ini): commit awal berisi seluruh
   sumber, tes, skrip, dan dokumentasi. `dist/`, `node_modules/`, `test-results/`
   diabaikan lewat `.gitignore`.
2. **Arsip** di `../pola-theme-v2-<tanggal>.tgz` (di luar folder proyek, tanpa
   `node_modules`/`dist`) untuk cadangan yang tidak bergantung pada git.

## Keadaan yang disimpan

- Tema: kanvas `--paper`, satu display serif untuk H1 (user dan admin), token
  semantik di `src/shared/styles/tokens.css`, lapisan bersama di
  `src/shared/styles/theme.css`.
- Halaman user dan admin memakai satu sistem kontrol dan bahasa kartu; rincian
  per berkas di `docs/THEME-PASS.md`.
- Reflow bersih di 320/375/390/768/1024/1440 untuk rute user dan admin.

## Hasil verifikasi saat snapshot

| Perintah | Hasil |
|---|---|
| `npm run typecheck` | exit 0 |
| `npm run build` | exit 0 |
| `npm test` | 12/12 |
| `npm run test:e2e` | 29 lulus, 3 gagal (kontrak tes lama, tanpa regresi baru) |

## Cara memulihkan

```sh
cd /home/munk/Downloads/POLA-FRONTEND-V4
tar xzf pola-theme-v2-<tanggal>.tgz -C pola-restore   # arsip
# atau, di folder proyek:
git log --oneline && git checkout <commit>
```

Cadangan sebelum pass tema (kode asli) tetap ada di
`../pola-src-backup-20261203-1728.tgz`.
