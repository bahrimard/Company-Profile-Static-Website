import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

const run = (args, env = {}) => spawnSync("node", args, { encoding: "utf8", env: { ...process.env, ...env } });
const json = (f) => JSON.parse(readFileSync(new URL(`../src/_data/${f}`, import.meta.url), "utf8"));

test("validasi data lulus (skema, SKU unik, gambar, redirect tanpa rantai)", () => {
  const r = run(["scripts/validate-data.mjs"]);
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.match(r.stdout, /Validasi data: OK/);
});

// Tes ini konsisten di KEDUA keadaan: demo (masih ada DUMMY -> ditolak) dan siap rilis (bersih -> lolos).
test("gate go-live: ditolak selama masih ada DUMMY/gambar review/catatan; lolos bila semuanya bersih", () => {
  const r = run(["scripts/check-dummy.mjs", "--launch"], { SITE_URL: "https://contoh.co.id" });
  const list = run(["scripts/check-dummy.mjs"], { SITE_URL: "https://contoh.co.id" }).stdout;
  const left = /Catatan: /.test(list);
  if (left) {
    assert.equal(r.status, 1, "harus gagal bila masih ada sisa");
    assert.match(r.stderr, /DITOLAK/);
  } else {
    assert.equal(r.status, 0, r.stderr);
    assert.match(r.stdout, /Gate go-live: LOLOS/);
  }
});

test("gate go-live: SITE_URL placeholder (.local/.test/localhost) ikut menolak", () => {
  for (const url of ["https://niagabajacisoka.local", "https://situs.test", "http://localhost:8001"]) {
    const r = run(["scripts/check-dummy.mjs", "--launch"], { SITE_URL: url });
    assert.equal(r.status, 1);
    assert.match(r.stderr, /placeholder/, url);
  }
});

test("nomor WhatsApp utama = nomor resmi (ASLI) dan tidak pernah ditandai DUMMY", () => {
  const site = json("site.json");
  assert.equal(site.contact.whatsapp.dummy, false);
  assert.equal(site.contact.whatsapp.number, "6287782521990");
});

test("data kontak/produk: flag dummy selalu boolean, harga selalu bertanggal (berlaku untuk data contoh MAUPUN data asli)", () => {
  const site = json("site.json");
  for (const k of [site.contact.phone, site.contact.email, site.address, site.geo, site.hours]) assert.equal(typeof k.dummy, "boolean");
  const products = json("products.json");
  assert.ok(products.length >= 1);
  assert.ok(products.every((p) => typeof p.dummy === "boolean" && p.variants.every((v) => typeof v.dummy === "boolean")));
  const variants = products.flatMap((p) => p.variants);
  assert.ok(variants.every((v) => v.price === null || v.priceUpdatedAt), "harga wajib punya tanggal pembaruan");
  assert.ok(variants.every((v) => v.price !== null || v.priceUpdatedAt === null), "tanpa harga -> tanpa tanggal");
});

test("galeri tidak berisi foto produk; foto 'no' tidak dipakai di mana pun", () => {
  const images = new Map(json("images.json").items.map((i) => [i.id, i]));
  for (const g of json("gallery.json")) assert.notEqual(images.get(g.image)?.kind, "produk", g.id);
  const banned = new Set([...images.values()].filter((i) => i.use === "no").map((i) => i.id));
  const used = JSON.stringify([json("products.json"), json("gallery.json")]);
  for (const id of banned) assert.ok(!used.includes(`"${id}"`), `${id} dipakai padahal use=no`);
});

test("testimoni: flag dummy boolean (true = nama fiktif) dan tidak ada data rating/ulasan terstruktur", () => {
  const t = json("testimonials.json");
  assert.ok(t.length >= 1);
  assert.ok(t.every((x) => typeof x.dummy === "boolean" && x.quote && x.name));
  assert.ok(!JSON.stringify(t).match(/rating|bintang/i));
});

test("redirect: URL lama yang terdata terpetakan dan tujuan hanya path internal", () => {
  const { rules } = json("redirects.json");
  const need = ["/index.php", "/about.php", "/booking.php", "/gallery.php", "/blog.php", "/contact.php", "/blog-single.php"];
  for (const p of need) assert.ok(rules.some((r) => r.from === p), `${p} belum dipetakan`);
  assert.equal(rules.find((r) => r.from === "/booking.php").to, "/daftar-penawaran/");
  assert.ok(rules.every((r) => r.to.startsWith("/") && !r.to.startsWith("//") && !r.to.includes("://")));
  assert.equal(rules.filter((r) => r.from === "/blog-single.php").length, 4);
});
