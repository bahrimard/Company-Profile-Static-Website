# CLAUDE.md — Inti Niaga Baja (versi dinamis)

> Dibaca AI di awal setiap sesi. Baca habis sebelum melakukan apa pun.
> Dibuat dari paket handoff repo statis pada 2026-10-25. Perbarui saat kondisi berubah.

## 1. Ini repo apa?

Versi **dinamis** (backoffice + situs publik berbasis data) dari website company profile **PT. Inti Niaga Baja**, milik Bahri (portfolio + calon proyek klien).
Prinsip: *konten dikelola lewat admin, tampil di situs publik, arsitektur fleksibel* — bisa monolit sampai microservices dengan frontend terpisah. **Stack belum dipilih**; jangan berasumsi Laravel atau framework lain.
Versi statis (sudah selesai, siap go-live) ada di repo terpisah `bahrimard/Company-Profile-Static-Website`; demo: https://inti-niaga-baja-demo.pages.dev.

**Konteks lengkap, keputusan, dan urutan kerja:** [`docs/handoff/MASTER-PROMPT.md`](docs/handoff/MASTER-PROMPT.md). Peta data & kontrak URL: [`docs/handoff/DATA-MODEL.md`](docs/handoff/DATA-MODEL.md).

## 2. ATURAN KERAS

1. **DILARANG auto commit, push, merge, rebase, pull, buka PR, ubah remote.** Selalu minta konfirmasi eksplisit Bahri di chat. Persetujuan sekali tidak berlaku untuk aksi berikutnya. Pesan commit **tanpa** trailer `Co-Authored-By`.
1a. **Branch & commit** ikut [`docs/GIT-CONVENTIONS.md`](docs/GIT-CONVENTIONS.md): branch `<jenis>-001/<deskripsi>` (mis. `feature-001/create-login`), commit `<type>(001): <ringkasan>`. Jangan kerja langsung di `main`.
2. **Jangan taruh secret** di file ter-commit. Pakai `.env` (di-ignore) + `.env.example`. Jangan tampilkan token/kredensial di chat.
3. **Jangan hapus/timpa file** tanpa melihat isinya dan tanpa konfirmasi untuk yang berisiko.
4. **Docker wajib untuk development lokal** (`docker compose up --build` menyalakan semua komponen). Jangan install runtime bahasa (PHP, Node, Python, Go…) di host.
5. **Biaya nol:** hanya paket open source; tanpa plugin/layanan berbayar.
6. `docs/legacy/` dan `seed/legacy-static/` = **read-only** (salinan dari repo statis).
7. **Jangan menulis kode aplikasi sebelum pola arsitektur & stack (MASTER-PROMPT §5.1) dijawab Bahri.**

## 3. Cara kerja bersama

- Bahasa: **Bahasa Indonesia santai** (Bahri pakai "gw/lu"). Dokumen & UI: Indonesia; kode & nama file: Inggris.
- Bahri suka: "assess dulu jangan langsung eksekusi", "kasih rekomendasi terbaik", "atur aja" → nilai dulu, beri rekomendasi tegas + alasan, ambil default yang baik, jangan menumpuk pertanyaan.
- Kerja bertahap; tiap tahap selesai → laporan + berhenti menunggu lampu hijau.
- Setiap selesai kerja bermakna, update: `TODO.md`, `HANDOFF.md`, `docs/CHANGELOG.md`; keputusan → `docs/DECISIONS.md`.

## 4. Jebakan di laptop Bahri (Windows 11)

- PowerShell 5.1 `Set-Content -Encoding UTF8` menambah **BOM** → merusak file JSON/konfigurasi (`package.json`, `composer.json`, dll.). Tulis file lewat tool Write/Edit.
- Jangan menulis karakter U+2028/U+2029 mentah lewat tool Write (merusak JS); bentuk dari `String.fromCharCode`.
- Docker Desktop harus berjalan (Rancher Desktop juga terpasang tapi mati). Container lain milik Bahri (mis. `kirana-deployment-*`) **jangan disentuh**.
- Pakai port yang tidak bentrok dengan project lain Bahri (repo statis memakai 8001).

## 5. Status saat ini

Lihat [`HANDOFF.md`](HANDOFF.md) (dibuat di Tahap 0). Saat repo dibuat: **belum ada kode**; langkah pertama = MASTER-PROMPT §12.
