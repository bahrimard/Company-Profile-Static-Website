# CHANGELOG

> Riwayat perubahan workspace, terbaru di atas. Format: tanggal → apa yang berubah → file terkait.
> Catatan: bukan git log; ini ringkasan manusiawi.

## 2026-10-19
### Ditambahkan
- Folder `portfolio/company-profile/` beserta `projects/` dan `notes/`.
- Root: `README.md` (dengan peta file), `CLAUDE.md`, `TODO.md`, `HANDOFF.md`.
- `notes/`: `README`, `00-code-framework`, `WORKFLOW`, `DECISIONS`, `CHANGELOG`, `GLOSSARY`.
- `notes/1-capture/`: `INBOX`, `IDEAS`, `prompts/_TEMPLATE`.
- `notes/2-organize/`: `PROJECT-INDEX`, `areas/*` (2 file), `resources/docker-conventions` (draft), `archive/ARCHIVE-LOG`.
- `notes/3-distill/LEARNINGS`, `notes/4-express/EXPRESS-PIPELINE`.
- `notes/templates/`: `project-brief`, `project-readme`, `adr`, `learning-note`.

- `.gitignore` root.
- Git repo di-init (`main`) + remote `origin` GitHub (atas arahan Bahri).

- Commit pertama (scaffolding) atas persetujuan Bahri; identitas git lokal diset.

### Catatan
- Push ke `origin/main` berhasil setelah rebase di atas 4 commit remote (konflik `README.md` → versi workspace; versi template remote tersimpan di history). Tanpa force-push.
- Belum ada project di `projects/`.
