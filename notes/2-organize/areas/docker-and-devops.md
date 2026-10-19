# Area: Docker & DevOps

## Tujuan

Terbiasa membungkus setiap aplikasi dalam container yang reproducible: build, run, konfigurasi, dan debug.

## Standar yang dijaga

- Satu perintah menjalankan project: `docker compose up --build`.
- Image kecil dan aman: base image terpin, multi-stage bila relevan, jalan sebagai non-root bila memungkinkan.
- Konfigurasi lewat env; secret tidak pernah ter-commit.
- Healthcheck untuk service utama.

## Checklist skill (centang seiring belajar)

- [ ] Dockerfile multi-stage
- [ ] Compose dengan beberapa service (app + db/cache)
- [ ] Volume & network
- [ ] Healthcheck & `depends_on` dengan kondisi
- [ ] `.dockerignore` yang benar
- [ ] Build cache & ukuran image
- [ ] Reverse proxy (mis. Nginx/Caddy/Traefik) untuk beberapa project
- [ ] Deploy ke server/VPS

## Terkait

- Konvensi konkret: [../resources/docker-conventions.md](../resources/docker-conventions.md)
- [personal-improvement.md](personal-improvement.md)
