# LEARNINGS — Distill

> Intisari pelajaran dari tiap project. Kalau satu pelajaran butuh uraian panjang, buat catatan sendiri dari `../templates/learning-note.md` dan tautkan di sini.
> Gunakan progressive summarization: tulis ringkasan 1–2 kalimat yang bisa dipahami tanpa membaca sisanya.

| ID | Tanggal | Project | Pelajaran (1–2 kalimat) | Kategori | Catatan lengkap |
|---|---|---|---|---|---|
| L-001 | 2026-10-19 | 001 | Warna brand oranye `#F07E1F` hanya 2,7:1 dengan teks putih (gagal WCAG AA); pakai teks navy gelap di atas oranye (6,0:1) dan oranye lebih gelap untuk teks di latar putih (4,8:1). Hitung kontras sebelum mengunci token. | Desain | — |
| L-002 | 2026-10-19 | 001 | Audit situs lama bukan cuma daftar URL: cek juga kebocoran info (PHP warning menampilkan path server), panel admin publik, dan data kontak yang berbeda dari data baru. | Proses | [audit](../2-organize/projects/001-inti-niaga-baja-audit-situs-lama.md) |
| L-008 | 2026-10-20 | 001 | Uji `.htaccess` di Apache nyata (container `httpd:2.4` + `AllowOverride All`) menangkap masalah yang tak terlihat di unit test; pasang skenario dua mode (pra-rilis/produksi) dan periksa header + redirect via `HttpWebRequest` tanpa auto-redirect. | Proses | `scripts/verify-htaccess.ps1` |
| L-009 | 2026-10-20 | 001 | Skor Best Practices Lighthouse anjlok pada uji http (is-on-https, COOP) padahal bukan masalah kode; uji lewat `http://localhost` (secure context) di jaringan container yang sama. Cache immutable butuh nama file ber-hash — esbuild + hash isi menyelesaikannya tanpa mengelola versi manual. | Performa | D-013 |
| L-010 | 2026-10-20 | 001 | Template `eleventyComputed` men-escape sekali, lalu layout men-escape lagi → `&amp;amp;`. Pakai `\| safe` di nilai terhitung dan escape tunggal di layout. Pagination Eleventy hanya memasukkan halaman pertama ke `collections.all` kecuali `addAllPagesToCollections: true` (sitemap). | Tooling | — |
| L-004 | 2026-10-19 | 001 | `Set-Content -Encoding UTF8` di Windows PowerShell 5.1 menambah BOM sehingga `package.json` gagal di-parse Node. Tulis file lewat tool Write/Edit atau .NET `UTF8Encoding($false)`. | Tooling | — |
| L-005 | 2026-10-19 | 001 | `npm audit` bisa melaporkan celah pada dependensi build yang tidak punya versi tambalan (rantai `braces`); solusi praktis: pin versi lebih lama + `npm audit fix --package-lock-only`, lalu catat alasannya. | Tooling | D-009 |
| L-006 | 2026-10-19 | 001 | Foto di situs klien sering gambar internet/stok (merek pihak lain) — periksa visual satu per satu sebelum dipakai ulang; beri status `ok/review/no` per gambar. | Proses | D-010 |
| L-007 | 2026-10-19 | 001 | Jangan pernah pakai angka warna "perkiraan" dari prompt: sampling piksel logo asli menunjukkan navy dan oranye berbeda; ukur dulu baru kunci token. | Desain | `scripts/sample-logo-colors.mjs` |
| L-003 | 2026-10-19 | 001 | Assessment prompt sebelum eksekusi menangkap bentrokan besar (Laravel vs shared hosting/statis, Docker vs hosting) sebelum ada kode yang terbuang. | Proses | — |

**Kategori:** Docker · Frontend · Backend · Desain · Proses · Tooling · Lainnya
