import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizeWaNumber, formatWaDisplay, fillTemplate, buildWaUrl, buildQuoteMessage } from "../src/lib/wa.js";
import { formatRupiah, formatDecimal, formatDateId } from "../src/lib/format.js";
import { decodeEntities, htmlToText, truncateWords, makeExcerpt, slugify } from "../src/lib/text.js";

test("normalisasi nomor WA: semua format masukan menghasilkan 628xx", () => {
  const expected = "6287782521990";
  for (const input of ["087782521990", "0877-8252-1990", "+62 877-8252-1990", "6287782521990", "62 877 8252 1990", "87782521990", "620877 8252 1990", " 0877.8252.1990 "]) {
    assert.equal(normalizeWaNumber(input), expected, `input: ${input}`);
  }
});

test("normalisasi nomor WA: menolak masukan tidak valid", () => {
  for (const input of ["", "abc", null, undefined, "12345", "0211234567", "+1 202 555 0100", "0877", "087782521990123456", {}, []]) {
    assert.equal(normalizeWaNumber(input), null, `input: ${JSON.stringify(input)}`);
  }
});

test("format tampilan nomor WA", () => {
  assert.equal(formatWaDisplay("6287782521990"), "0877-8252-1990");
  assert.equal(formatWaDisplay("+62 811 8888 6089"), "0811-8888-6089");
  assert.equal(formatWaDisplay("bukan nomor"), "");
});

test("fillTemplate mengganti placeholder dan mengosongkan yang tak dikenal", () => {
  const t = "Halo, saya tertarik dengan {produk} ukuran {varian} sebanyak {jumlah} {satuan}. {tidakada}";
  assert.equal(fillTemplate(t, { produk: "Hollow", varian: "40 x 40", jumlah: 10, satuan: "batang" }), "Halo, saya tertarik dengan Hollow ukuran 40 x 40 sebanyak 10 batang.");
});

test("buildWaUrl meng-encode pesan penuh (termasuk karakter berbahaya)", () => {
  const url = buildWaUrl("0877-8252-1990", 'Halo & "hai" <b>x</b>?\nBaris 2 #1 50% 100%');
  assert.ok(url.startsWith("https://wa.me/6287782521990?text="));
  const text = url.split("?text=")[1];
  assert.ok(!/[ &"<>#\n]/.test(text), "tidak boleh ada karakter mentah");
  assert.equal(decodeURIComponent(text), 'Halo & "hai" <b>x</b>?\nBaris 2 #1 50% 100%');
  assert.equal(buildWaUrl("salah", "x"), null);
  assert.equal(buildWaUrl("0877-8252-1990"), "https://wa.me/6287782521990");
});

test("buildQuoteMessage: bernomor, dan dipangkas sebelum melewati batas karakter", () => {
  const items = Array.from({ length: 30 }, (_, i) => ({ name: `Besi Hollow Kotak ${i + 1}`, variant: "40 x 40 x 1,2 mm", qty: i + 1, unit: "batang" }));
  const full = buildQuoteMessage(items.slice(0, 2), { location: "Cisoka" });
  assert.match(full.text, /1\. Besi Hollow Kotak 1 \(40 x 40 x 1,2 mm\) - 1 batang/);
  assert.match(full.text, /2\. Besi Hollow Kotak 2/);
  assert.match(full.text, /Lokasi proyek: Cisoka/);
  assert.equal(full.truncated, false);
  const cut = buildQuoteMessage(items, { maxChars: 600 });
  assert.equal(cut.truncated, true);
  assert.ok(cut.text.length <= 600);
  assert.ok(cut.included > 0 && cut.included < 30);
});

test("format Rupiah, desimal, dan tanggal Indonesia", () => {
  assert.equal(formatRupiah(1250000), "Rp 1.250.000");
  assert.equal(formatRupiah(500), "Rp 500");
  assert.equal(formatRupiah(null), "");
  assert.equal(formatDecimal(0.75), "0,75");
  assert.equal(formatDecimal(1.2), "1,2");
  assert.equal(formatDecimal(6), "6");
  assert.equal(formatDecimal(1234.5), "1.234,5");
  assert.equal(formatDateId("2026-02-16"), "16 Februari 2026");
  assert.equal(formatDateId("2026-10-08"), "8 Oktober 2026");
  assert.equal(formatDateId("bukan tanggal"), "");
});

test("teks: entitas HTML (&nbsp; dll.) didecode dan tag dibuang", () => {
  assert.equal(decodeEntities("A&nbsp;B &amp; C &#8211; D &#x2013; E &tidakada; F"), "A B & C – D – E &tidakada; F");
  assert.equal(htmlToText("<p>&nbsp;Kalau Anda   perhatikan,</p><script>alert(1)</script><p>pembangunan <b>marak</b></p>"), "Kalau Anda perhatikan, pembangunan marak");
  assert.ok(!makeExcerpt("<p>&nbsp;Halo&nbsp;dunia</p>").includes("&nbsp;"));
});

test("truncateWords memotong per kata dan tidak membuat kata terpotong", () => {
  const out = truncateWords("Pembangunan infrastruktur dan hunian sedang menjamur di berbagai daerah", 30);
  assert.ok(out.endsWith("…"));
  assert.ok(out.length <= 31);
  assert.equal(out, "Pembangunan infrastruktur dan…");
  assert.equal(truncateWords("pendek", 30), "pendek");
});

test("slugify", () => {
  assert.equal(slugify("Pusat Distributor Besi, Baja, & Material Konstruksi"), "pusat-distributor-besi-baja-dan-material-konstruksi");
  assert.equal(slugify("  Kanal C 0,75 mm  "), "kanal-c-0-75-mm");
});
