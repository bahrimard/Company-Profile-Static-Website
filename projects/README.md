# projects/

Tempat semua project portfolio. **Satu folder = satu project**, masing-masing berdiri sendiri dan dijalankan lewat Docker.

## Penamaan

`NNN-slug/` — `NNN` nomor urut 3 digit (001, 002, …), `slug` huruf kecil-dengan-strip.
Contoh: `001-nama-project/`

## Isi wajib tiap project (berbasis Docker)

> **001-inti-niaga-baja** memakai Docker hanya untuk dev lokal (`Dockerfile`, `docker-compose.yml`, `.dockerignore`, `.env.example`, `README.md` + `package.json`); produksinya statis di shared hosting (upload `dist/`).

| File | Fungsi |
|---|---|
| `README.md` | Apa ini, cara jalan, port, struktur (kerangka: `notes/templates/project-readme.md`) |
| `Dockerfile` | Image aplikasi |
| `docker-compose.yml` | Orkestrasi service; `docker compose up --build` harus cukup |
| `.dockerignore` | Kecualikan `node_modules`, `.env`, `.git`, dll. |
| `.env.example` | Contoh variabel env (tanpa secret asli) |

## Sebelum membuat project baru

1. Prompt sudah tersimpan di `notes/1-capture/prompts/`.
2. Brief sudah dibuat di `notes/2-organize/projects/`.
3. Project sudah didaftarkan di `notes/2-organize/projects/PROJECT-INDEX.md` (dapat nomor & port).

Detail: [notes/WORKFLOW.md](../notes/WORKFLOW.md), konvensi: [notes/2-organize/resources/docker-conventions.md](../notes/2-organize/resources/docker-conventions.md).

## Daftar project

| No | Project | Status |
|---|---|---|
| 001 | [inti-niaga-baja](001-inti-niaga-baja/README.md) (statis) | Tahap 1–6 selesai; menunggu data asli, domain final, dan foto untuk go-live |
