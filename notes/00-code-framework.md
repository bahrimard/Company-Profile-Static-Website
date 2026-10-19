# CODE Framework di Workspace Ini

Sumber: *Building a Second Brain* — Tiago Forte. CODE = **C**apture, **O**rganize, **D**istill, **E**xpress.
Intinya: jangan cuma mengerjakan project, tapi ubah setiap project menjadi **pengetahuan yang bisa dipakai ulang** dan **output yang bisa ditunjukkan**.

## Peta CODE → folder

| Langkah | Pertanyaan | Folder | Isi di sini |
|---|---|---|---|
| **C**apture | Apa yang menarik perhatian / perlu disimpan? | `1-capture/` | `INBOX.md` (catatan cepat), `IDEAS.md`, `prompts/` (prompt project dari Bahri, verbatim) |
| **O**rganize | Di mana ini berguna paling dekat? (bukan "topiknya apa") | `2-organize/` | PARA: lihat di bawah |
| **D**istill | Apa intisari yang paling penting? | `3-distill/` | `LEARNINGS.md` + catatan pelajaran dengan *progressive summarization* |
| **E**xpress | Apa yang bisa saya tunjukkan / bagikan? | `4-express/` | `EXPRESS-PIPELINE.md`: case study, post, demo per project |

## PARA (tahap Organize)

Diorganisir berdasarkan **actionability** — dari paling actionable ke paling tidak:

| Huruf | Arti | Definisi (Forte) | Contoh di sini |
|---|---|---|---|
| **P**rojects | Usaha jangka pendek dengan tujuan & tenggat | Punya hasil akhir jelas | `2-organize/projects/` — brief tiap project portfolio + `PROJECT-INDEX.md` |
| **A**reas | Tanggung jawab berkelanjutan tanpa tenggat | Standar yang dijaga | `areas/personal-improvement.md`, `areas/docker-and-devops.md` |
| **R**esources | Topik/minat sebagai referensi | Bahan pendukung | `resources/docker-conventions.md` |
| **A**rchive | Yang tidak aktif lagi | Disimpan, bukan dibuang | `archive/ARCHIVE-LOG.md` |

> Perhatikan: kode project sendiri ada di `../projects/`, sedangkan **catatan tentang** project ada di `2-organize/projects/`. Keduanya dihubungkan lewat nomor project (`NNN`).

## Siklus per project

```
Prompt dari Bahri
   │  CAPTURE   simpan verbatim → 1-capture/prompts/NNN-slug.md
   ▼
   │  ORGANIZE  buat brief → 2-organize/projects/NNN-slug.md ; daftar di PROJECT-INDEX
   ▼
   │  (bangun)  kode + Docker → ../projects/NNN-slug/
   ▼
   │  DISTILL   tulis pelajaran → 3-distill/LEARNINGS.md (atau catatan sendiri)
   ▼
      EXPRESS   rencanakan/tulis output → 4-express/EXPRESS-PIPELINE.md
```

## Prinsip yang dipakai

1. **Capture sedikit saja** — simpan yang resonan, bukan semuanya.
2. **Organize berdasar aksi**, bukan topik — taruh di folder yang paling dekat dengan hal yang sedang dikerjakan.
3. **Progressive summarization** — di catatan pelajaran, tandai berlapis: teks biasa → **tebal** → ==highlight== → ringkasan 1–2 kalimat di atas.
4. **Intermediate packets** — pecah pekerjaan jadi potongan kecil yang bisa dipakai ulang (komponen, snippet Docker, template).
5. **Express sering** — output kecil yang dipublikasi lebih bernilai daripada sempurna tapi tidak pernah selesai.

## Kapan memindah antar tahap

- Item di `INBOX.md` > 7 hari → proses: pindah ke PARA yang tepat atau hapus.
- Project selesai → catat pelajaran (Distill), rencanakan output (Express), lalu pindahkan brief ke `archive/` dan catat di `ARCHIVE-LOG.md`.
