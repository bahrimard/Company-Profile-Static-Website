# PROJECT-INDEX — Registry Project (PARA: Projects)

> Satu baris per project. Update setiap status berubah. Nomor & port **tidak dipakai ulang**.
> Aturan port (draft): host port = `8000 + NNN` (mis. 001 → 8001). Service tambahan (DB dll.) tidak di-expose ke host kecuali perlu, atau pakai `9000 + NNN`.

**Status:** `PLANNED` · `BUILDING` · `DONE` · `PARKED` · `ARCHIVED`

| No | Slug | Judul | Status | Port | Stack | Dibuat | Prompt | Brief | Kode |
|---|---|---|---|---|---|---|---|---|---|
| 001 | inti-niaga-baja | Inti Niaga Baja — Company Profile + Katalog (statis, fase 1) | READY FOR GO-LIVE PREP (Tahap 1–6 selesai; menunggu data asli & domain) | 8001 (dev lokal saja; produksi: shared hosting statis) | Eleventy 3.1.7 + Tailwind 4.3.0 + JS vanilla, Node 24 (Docker lokal) | 2026-10-19 | [prompt](../../1-capture/prompts/001-inti-niaga-baja-company-profile.md) | [brief](001-inti-niaga-baja.md) | [kode](../../../projects/001-inti-niaga-baja/) |

## Template baris

```
| 001 | nama-slug | Judul | PLANNED | 8001 | stack | YYYY-MM-DD | [prompt](../../1-capture/prompts/001-nama-slug.md) | [brief](001-nama-slug.md) | [kode](../../../projects/001-nama-slug/) |
```

## Brief per project

Taruh sebagai `NNN-slug.md` di folder ini (kerangka: `../../templates/project-brief.md`).
