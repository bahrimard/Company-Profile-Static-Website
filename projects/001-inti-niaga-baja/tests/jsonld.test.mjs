import { test } from "node:test";
import assert from "node:assert/strict";
import { safeJson, ldScript, productLd, articleLd, breadcrumbLd } from "../src/lib/jsonld.js";

const site = { legalName: "PT. Contoh" };
// Pemisah baris Unicode dibentuk dari kode karakter (hindari karakter mentah di file sumber)
const LS = String.fromCharCode(0x2028);
const PS = String.fromCharCode(0x2029);

test("safeJson: data tidak bisa keluar dari tag <script> dan JSON tetap valid", () => {
  const evil = { name: "</script><script>alert(1)</script>", note: "a & b <b>", sep: `x${LS}y${PS}z` };
  const s = safeJson(evil);
  assert.ok(!/[<>&]/.test(s) && !s.includes(LS) && !s.includes(PS), s);
  assert.deepEqual(JSON.parse(s), evil);
  assert.ok(ldScript(evil).startsWith('<script type="application/ld+json">') && ldScript(evil).endsWith("</script>"));
  assert.equal((ldScript(evil).match(/<\/script>/g) ?? []).length, 1);
});

const base = { name: "Hollow", description: "d", categoryName: "Pipa", url: "/produk/hollow/", brand: null, extraSpecs: [], dummy: false };
const v = (price, stock = "tersedia", dummy = false) => ({ sku: `S${price}`, price, stock, dummy });

test("Product: offers hanya bila semua varian punya harga dan tidak ada yang DUMMY", () => {
  const real = productLd({ product: { ...base, variants: [v(1000), v(3000)] }, site, baseUrl: "https://x.id", imageUrl: "https://x.id/i.jpg" });
  assert.equal(real.offers.lowPrice, 1000);
  assert.equal(real.offers.highPrice, 3000);
  assert.equal(real.offers.priceCurrency, "IDR");
  assert.equal(real.offers.availability, "https://schema.org/InStock");
  assert.equal(productLd({ product: { ...base, variants: [v(1000), v(null)] }, site, baseUrl: "https://x.id" }).offers, undefined, "harga kosong sebagian -> tanpa offers");
  assert.equal(productLd({ product: { ...base, dummy: true, variants: [v(1000)] }, site, baseUrl: "https://x.id" }).offers, undefined, "produk DUMMY -> tanpa offers");
  assert.equal(productLd({ product: { ...base, variants: [v(1000, "tersedia", true)] }, site, baseUrl: "https://x.id" }).offers, undefined, "varian DUMMY -> tanpa offers");
  assert.equal(productLd({ product: { ...base, variants: [v(1000, "habis")] }, site, baseUrl: "https://x.id" }).offers.availability, "https://schema.org/OutOfStock");
});

test("Article & Breadcrumb: bentuk dasar benar", () => {
  const a = articleLd({ title: "T", description: "D", date: "2026-02-16", url: "https://x.id/a/", site, baseUrl: "https://x.id", imageUrl: "https://x.id/o.jpg" });
  assert.equal(a.datePublished, "2026-02-16");
  assert.equal(a.publisher.name, "PT. Contoh");
  const b = breadcrumbLd([{ label: "Beranda", url: "/" }, { label: "Halaman" }], "https://x.id", "/halaman/");
  assert.deepEqual(b.itemListElement.map((e) => e.item), ["https://x.id/", "https://x.id/halaman/"]);
});
