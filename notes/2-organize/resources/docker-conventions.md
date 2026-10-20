# Docker Conventions — DRAFT v0.1

> **Catatan:** project 001 memakai Docker untuk dev lokal saja (produksi: shared hosting statis, D-006). Terbukti di 001: image `node:24-bookworm-slim` dipin, bind mount `.:/app` + named volume `node_modules`, port `8000+NNN`, healthcheck, `npm ci` di Dockerfile, perintah `docker compose run --rm app <cmd>` untuk build/tes. Pola lain (DB, reverse proxy) belum teruji.
> Status: **draft** (2026-10-19). Difinalisasi setelah project #1 (TODO T-005). Boleh berubah; catat perubahan di `DECISIONS.md`.

## 1. Struktur wajib per project

```
projects/NNN-slug/
├── README.md
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── .env.example
└── (source code …)
```

## 2. Prinsip

1. **Satu perintah jalan:** `docker compose up --build`.
2. **Pin versi** base image (mis. `node:22-alpine`, bukan `latest`). Pilih versi stabil terkini saat project dibuat.
3. **Multi-stage build** jika ada langkah build (frontend/bundler) → image akhir hanya berisi hasil build + runtime.
4. **Non-root** user di image akhir jika memungkinkan.
5. **Konfigurasi lewat env.** Semua variabel terdokumentasi di `.env.example`. `.env` tidak pernah di-commit.
6. **Healthcheck** pada service utama.
7. **`.dockerignore`**: `node_modules`, `.git`, `.env`, `*.log`, artefak build lokal.
8. **Tanpa secret di image/Compose.** Gunakan `env_file`/environment dari `.env`.

## 3. Port

| Aturan | Nilai |
|---|---|
| Web utama host port | `8000 + NNN` (001 → 8001) |
| Service tambahan yang perlu di-expose | `9000 + NNN` |
| Service internal (DB, cache) | tidak di-expose ke host kecuali debugging |

Catat port di `PROJECT-INDEX.md` agar tidak bentrok antar project.

## 4. Compose — pola dasar

```yaml
services:
  web:
    build: .
    ports:
      - "${WEB_PORT:-8001}:80"
    env_file:
      - .env
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "wget", "-qO-", "http://localhost/"]
      interval: 30s
      timeout: 5s
      retries: 3
```

> Ini hanya ilustrasi pola; isi sebenarnya mengikuti stack tiap project.

## 5. Perintah harian

```bash
docker compose up --build        # build & jalan
docker compose up -d --build     # di background
docker compose logs -f           # lihat log
docker compose down              # stop & hapus container
docker compose down -v           # + hapus volume (hati-hati: data hilang)
docker compose ps                # status
```

## 6. Hal yang masih terbuka

- Stack default (static/Nginx, Node, PHP, dll.) — tergantung prompt.
- Apakah perlu reverse proxy bersama untuk semua project.
- Apakah perlu CI build image.
