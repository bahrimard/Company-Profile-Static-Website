# CLAUDE.md — Konteks & Aturan Main untuk Claude

> File ini dibaca Claude di awal setiap sesi. Baca habis sebelum melakukan apa pun.
> Terakhir diperbarui: 2026-10-19

## 1. Ini folder apa?

`portfolio/company-profile/` adalah **workspace personal improvement** milik Bahri (mardiansyah.bahri@speconnect.co.id).
Tujuannya: membangun **banyak portfolio project bertema "Company Profile"** (website profil perusahaan) untuk melatih skill, dengan setiap project **dijalankan lewat Docker**.

- Folder ini = **wadah/monorepo** untuk banyak project. Bukan satu aplikasi tunggal.
- Setiap project lahir dari **prompt yang disediakan Bahri**. Prompt disimpan apa adanya di `notes/1-capture/prompts/`.
- Bahri juga memakai folder ini untuk belajar & dokumentasi: catatan dikelola dengan **CODE Framework** (Capture → Organize → Distill → Express) dari *Building a Second Brain* (Tiago Forte).

## 2. ATURAN KERAS (tidak boleh dilanggar)

1. **DILARANG auto commit, auto push, auto merge.** Selalu minta konfirmasi eksplisit dari Bahri di chat *sebelum* menjalankan `git commit`, `git push`, `git merge`, `git rebase`, `git pull`, buka PR, atau sinonimnya. Persetujuan sekali tidak berlaku untuk aksi berikutnya.
1b. **DILARANG menghapus branch** — lokal maupun remote, termasuk opsi "delete branch after merge" saat merge PR/MR. Branch lama dibiarkan setelah di-merge. Hapus **hanya** bila Bahri sendiri yang meminta, dan **wajib konfirmasi ulang** (sebut nama branch + lokal/remote) lalu tunggu jawaban "ya"/"yes" sebelum dieksekusi (D-023).
2. **Git repo sudah di-init** (branch `main`, remote `origin` = `https://github.com/bahrimard/Company-Profile-Static-Website.git`) atas arahan Bahri. Commit pertama sudah di-push. **Jangan ubah remote** tanpa konfirmasi.
2a. **PAT GitHub** ada di `C:\Users\mardi\Documents\bahri\.env` (`GITHUB_PAT`, di luar repo). Jangan dibaca/ditampilkan tanpa perlu, jangan ditaruh di remote URL, `.git/config`, file repo, atau output chat. Hanya dipakai saat push yang sudah dikonfirmasi (lihat `notes/DECISIONS.md` D-005).
3. **Jangan hapus / timpa file** tanpa melihat isinya dulu dan tanpa konfirmasi untuk yang berisiko.
4. **Jangan taruh secret** (password, token, API key) di file apa pun yang ter-commit. Pakai `.env` (di-ignore) + `.env.example`.
5. **Docker wajib untuk development lokal** setiap project (lihat §5). Target produksi boleh berbeda: **001-inti-niaga-baja** = website statis untuk shared hosting, produksi tanpa Docker (D-006). Jangan install Node/tool di host; jalankan lewat container.

## 3. Cara kerja bersama

- Bahasa komunikasi: **Bahasa Indonesia santai** (Bahri pakai "gw/lu"). Istilah teknis boleh Inggris. Dokumen di repo: Indonesia, kode & nama file: Inggris.
- **Git:** branch `<jenis>-<kode>/<deskripsi>` (mis. `feature-001/create-login`), commit `<type>(<kode>): <ringkasan>` (mis. `feat(001): …`, `chore(ws): …`); `<kode>` = nomor project atau `ws`. Detail: `notes/2-organize/resources/git-conventions.md` (D-021).
- **Handoff per project:** paket serah terima di `handoff/NNN-slug-<tujuan>/` (indeks `handoff/README.md`), satu folder per project/tujuan.
- Saat Bahri memberi prompt project baru: ikuti alur di `notes/WORKFLOW.md` §2 (simpan prompt → buat brief → daftarkan di PROJECT-INDEX → baru ngoding).
- Setiap selesai kerja yang bermakna, **update 3 hal**: `TODO.md` (status item), `HANDOFF.md` (posisi terakhir), `notes/CHANGELOG.md` (apa yang berubah).
- Jika ada keputusan teknis penting → catat di `notes/DECISIONS.md`.
- Jika ada pelajaran/insight → tambah ke `notes/3-distill/LEARNINGS.md`.
- Kalau ragu soal keputusan yang memang hak Bahri, tanya — kalau ada default yang masuk akal, pilih, lalu sebutkan.

## 4. Peta singkat

Peta lengkap (semua file + deskripsi) ada di [README.md](README.md). Ringkasnya:

| Lokasi | Isi |
|---|---|
| `README.md` | Pintu masuk + peta file |
| `CLAUDE.md` | File ini |
| `TODO.md` | Daftar action item + atribut |
| `HANDOFF.md` | Titik lanjut kerja (baca ini dulu saat resume) |
| `projects/` | Semua project (satu folder per project, masing-masing ber-Docker) |
| `notes/` | Semua catatan MD detail, disusun per CODE + PARA |

## 5. Konvensi project (ringkas — detail di `notes/2-organize/resources/docker-conventions.md`, berlaku untuk project berbasis Docker)

- Lokasi: `projects/NNN-slug/` (NNN = nomor urut 3 digit, mis. `001-nama-project`).
- Wajib ada di tiap project: `README.md`, `Dockerfile`, `docker-compose.yml`, `.dockerignore`, `.env.example`.
- Port host dialokasikan per project agar tidak bentrok (aturan di conventions; registry di `notes/2-organize/projects/PROJECT-INDEX.md`).
- Satu perintah harus cukup untuk menjalankan: `docker compose up --build`.
- Status konvensi ini: **draft** — dikonfirmasi/disesuaikan saat prompt project pertama datang.

## 6. Status saat ini

Lihat [HANDOFF.md](HANDOFF.md) untuk posisi terkini. Per 2026-10-19: scaffolding selesai, git + remote terpasang & ter-push. **Project 001 (Inti Niaga Baja, website statis)**: **Tahap 1–6 selesai** (49 halaman, 84 tes lulus, `.htaccess` terverifikasi di Apache nyata, Lighthouse mobile 100×4, dokumen deploy/migrasi/go-live + daftar DUMMY + alat rilis). **Sisa = go-live**, menunggu **data asli, domain final, foto, dan keputusan commit** dari Bahri. Alat (butuh Docker): `scripts/package-release.ps1`, `verify-live.ps1`, `verify-htaccess.ps1`, `lighthouse.ps1`. Penanda DUMMY dibalik ke `"dummy": false` (bukan dihapus). Master prompt untuk AI lain: `notes/2-organize/projects/001-inti-niaga-baja-master-prompt.md`. Jangan menulis literal U+2028/2029 lewat tool Write (merusak file JS) — bentuk dari `String.fromCharCode`. Perintah: `cd projects/001-inti-niaga-baja && docker compose run --rm app npm test|run build`. Docker Desktop harus berjalan. Bahasa kode/identifier: Inggris; UI & dokumen: Indonesia. Hanya WhatsApp 0877-8252-1990 yang data ASLI; sisanya DUMMY (`dummy: true`). Jangan commit `img-source/`; PowerShell `Set-Content -Encoding UTF8` menambah BOM (merusak JSON) — gunakan tool Write/Edit.
