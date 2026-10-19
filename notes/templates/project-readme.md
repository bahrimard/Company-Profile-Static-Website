# <Nama Project>

> Satu kalimat: apa ini dan untuk siapa.

## Cara menjalankan

```bash
cp .env.example .env
docker compose up --build
```

Buka: http://localhost:80NN

## Konfigurasi

| Variabel | Fungsi | Default |
|---|---|---|
| `WEB_PORT` | Port host | `80NN` |

## Struktur

| Path | Fungsi |
|---|---|
| `Dockerfile` | |
| `docker-compose.yml` | |
| `src/` | |

## Perintah berguna

```bash
docker compose logs -f
docker compose down
```

## Catatan

- Brief & catatan: `notes/2-organize/projects/NNN-slug.md`
- Status & keputusan: lihat `HANDOFF.md` dan `notes/DECISIONS.md` di root workspace
