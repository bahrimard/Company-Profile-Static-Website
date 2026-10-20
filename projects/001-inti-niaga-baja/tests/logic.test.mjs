import { test } from "node:test";
import assert from "node:assert/strict";
import { barWeight, hollowWeight, pipeWeight, plateWeight, calcWeight } from "../src/lib/weights.js";
import { createStore, sanitizeItem, QUOTE_KEY } from "../src/lib/quote-store.js";
import { pickNumber } from "../src/lib/rotation.js";
import { isAllowedMapUrl } from "../src/lib/map-url.js";
import { normalize, parseFilters, toQuery, matches, paginate } from "../src/lib/catalog-filter.js";
import { findArea } from "../src/lib/area.js";

const near = (a, b, eps = 0.01) => assert.ok(Math.abs(a - b) <= eps, `${a} vs ${b}`);

// ── Kalkulator berat ──────────────────────────────────────────────────────────
test("berat besi beton: D13 × 12 m ≈ 12,5 kg; total dikalikan jumlah", () => {
  const r = barWeight({ d: 13, length: 12, qty: 10 });
  assert.equal(r.ok, true);
  near(r.kgPerM, 1.0427, 0.001);
  near(r.kgPerPiece, 12.51, 0.01);
  near(r.total, 125.1, 0.1);
});

test("berat hollow: 40×40×1,2 mm × 6 m ≈ 8,77 kg; menerima koma desimal", () => {
  const r = hollowWeight({ a: "40", b: "40", t: "1,2", length: "6", qty: "1" });
  assert.equal(r.ok, true);
  near(r.kgPerPiece, 8.77, 0.01);
});

test("berat pipa & plat", () => {
  near(pipeWeight({ od: 60.3, t: 2.9, length: 6, qty: 1 }).kgPerPiece, (Math.PI * 57.4 * 2.9 * 7.85 * 6) / 1000, 0.001);
  near(plateWeight({ t: 6, w: 1.22, l: 2.44, qty: 1 }).kgPerPiece, 140.2, 0.1);
  near(plateWeight({ t: 6, w: 1.22, l: 2.44, qty: 3 }).total, 420.7, 0.2);
});

test("kalkulator menolak masukan tidak masuk akal / berbahaya", () => {
  const bad = [
    barWeight({ d: 0, length: 12, qty: 1 }), barWeight({ d: 13, length: -1, qty: 1 }), barWeight({ d: 13, length: 12, qty: 1.5 }),
    barWeight({ d: "abc", length: 12, qty: 1 }), barWeight({ d: 13, length: 12, qty: 1e9 }), barWeight({ d: Infinity, length: 12, qty: 1 }),
    hollowWeight({ a: 40, b: 40, t: 25, length: 6, qty: 1 }), pipeWeight({ od: 20, t: 12, length: 6, qty: 1 }),
    plateWeight({ t: 6, w: 5, l: 2, qty: 1 }), calcWeight("__proto__", {}), calcWeight("toString", {}), barWeight({}),
  ];
  for (const r of bad) { assert.equal(r.ok, false); assert.ok(typeof r.error === "string" && r.error.length > 5); }
});

// ── Penyimpanan Daftar Penawaran ──────────────────────────────────────────────
function fakeStorage(initial = {}) {
  const m = new Map(Object.entries(initial));
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => void m.set(k, String(v)), _m: m };
}

test("quote store: tambah, naikkan jumlah, ubah, hapus, kosongkan", () => {
  const st = createStore(fakeStorage());
  assert.equal(st.add("HK-40x40-1.2", 2).reason, "added");
  assert.equal(st.add("HK-40x40-1.2", 3).reason, "updated");
  assert.deepEqual(st.items(), [{ sku: "HK-40x40-1.2", qty: 5 }]);
  assert.equal(st.setQty("HK-40x40-1.2", 0), true);
  assert.equal(st.items()[0].qty, 1);
  assert.equal(st.setQty("HK-40x40-1.2", 1e12), true);
  assert.equal(st.items()[0].qty, 99999);
  st.add("WF-150x75x5x7");
  st.remove("HK-40x40-1.2");
  assert.deepEqual(st.items().map((i) => i.sku), ["WF-150x75x5x7"]);
  st.clear();
  assert.equal(st.count(), 0);
});

test("quote store: batas jumlah item dan penolakan masukan tidak valid", () => {
  const st = createStore(fakeStorage(), { maxItems: 3 });
  for (const s of ["A1", "A2", "A3"]) assert.equal(st.add(s).ok, true);
  const r = st.add("A4");
  assert.deepEqual([r.ok, r.reason, r.count], [false, "limit", 3]);
  assert.equal(st.add("A1").reason, "updated", "item yang sudah ada tetap boleh ditambah jumlahnya");
  for (const bad of ["", "<img src=x onerror=alert(1)>", "../../etc", "a b", "x".repeat(41), null, undefined, 42]) assert.equal(st.add(bad).reason, "invalid", String(bad));
  assert.equal(st.add("OK1", 0).reason, "invalid");
  assert.equal(st.add("OK1", 1.5).reason, "invalid");
});

test("quote store: data rusak/jahat di storage dibuang saat dibaca", () => {
  const evil = JSON.stringify([
    { sku: "GOOD-1", qty: 2 }, { sku: "<script>alert(1)</script>", qty: 1 }, { sku: "GOOD-1", qty: 9 },
    { sku: "NEG", qty: -5 }, { sku: "FLOAT", qty: 1.2 }, "string", null, { qty: 3 }, { sku: "__proto__", qty: 1 }, { sku: "GOOD-2", qty: "7" },
  ]);
  const st = createStore(fakeStorage({ [QUOTE_KEY]: evil }));
  assert.deepEqual(st.items(), [{ sku: "GOOD-1", qty: 2 }, { sku: "__proto__", qty: 1 }, { sku: "GOOD-2", qty: 7 }].filter((i) => sanitizeItem(i)));
  assert.equal(createStore(fakeStorage({ [QUOTE_KEY]: "{bukan json" })).count(), 0);
  assert.equal(createStore(fakeStorage({ [QUOTE_KEY]: '{"a":1}' })).count(), 0);
});

test("quote store: tetap jalan di memori bila storage tidak ada atau melempar error", () => {
  const none = createStore(null);
  assert.equal(none.persistent, false);
  none.add("MEM-1", 2);
  assert.deepEqual(none.items(), [{ sku: "MEM-1", qty: 2 }]);
  const boom = { getItem() { throw new Error("SecurityError"); }, setItem() { throw new Error("QuotaExceededError"); } };
  const st = createStore(boom);
  assert.doesNotThrow(() => st.add("MEM-2", 1));
  assert.deepEqual(st.items(), [{ sku: "MEM-2", qty: 1 }]);
  assert.equal(st.persistent, false);
  assert.doesNotThrow(() => st.setMeta({ location: "Cisoka", note: "x" }));
  assert.equal(st.meta().location, "Cisoka");
});

test("quote store: meta (lokasi & catatan) dipangkas panjangnya", () => {
  const st = createStore(fakeStorage());
  st.setMeta({ location: "L".repeat(500), note: "N".repeat(900) });
  assert.equal(st.meta().location.length, 100);
  assert.equal(st.meta().note.length, 300);
});

// ── Rotasi WA, URL peta, filter katalog, area ─────────────────────────────────
test("rotasi WA: mode primary selalu nomor utama; round-robin bergiliran dan aman terhadap pool tak valid", () => {
  assert.deepEqual(pickNumber({ mode: "primary", primary: "0877-8252-1990", pool: ["0811 1111 2222"], counter: 5 }), { number: "6287782521990", nextCounter: 5 });
  const base = { mode: "round-robin", primary: "087782521990", pool: ["0811 1111 2222", "salah", { number: "+62 812 3333 4444" }] };
  const seq = [];
  let c = 0;
  for (let i = 0; i < 4; i++) { const r = pickNumber({ ...base, counter: c }); seq.push(r.number); c = r.nextCounter; }
  assert.deepEqual(seq, ["6287782521990", "62811111122" + "22", "6281233334444", "6287782521990"].map((x) => x));
  assert.equal(pickNumber({ mode: "round-robin", primary: "087782521990", pool: [], counter: 0 }).number, "6287782521990");
});

test("URL peta: hanya embed resmi Google Maps", () => {
  assert.equal(isAllowedMapUrl("https://www.google.com/maps/embed?pb=!1m18!1m12"), true);
  for (const bad of ["", null, "javascript:alert(1)", "http://www.google.com/maps/embed?pb=1", "https://evil.com/maps/embed", "https://www.google.com.evil.com/maps/embed", "https://www.google.com/maps/embedx@evil.com", "https://user:pw@www.google.com/maps/embed", "https://www.google.com/maps?q=1", '<iframe src="https://www.google.com/maps/embed"></iframe>']) assert.equal(isAllowedMapUrl(bad), false, String(bad));
});

test("filter katalog: normalisasi, parameter URL berdaftar-putih, pencocokan, pagination", () => {
  assert.equal(normalize("  Béşi   HOLLOW "), "besi hollow");
  const cats = ["pipa-besi-hollow", "baja-ringan"];
  assert.deepEqual(parseFilters("?q=Hollow&kategori=pipa-besi-hollow&stok=inden&hal=2", cats), { q: "hollow", kategori: "pipa-besi-hollow", stok: "inden", page: 2 });
  assert.deepEqual(parseFilters("?kategori='; DROP TABLE x;--&stok=<b>&hal=-4&q=" + "a".repeat(200), cats), { q: "a".repeat(60), kategori: "", stok: "", page: 1 });
  assert.equal(toQuery({ q: "", kategori: "", stok: "", page: 1 }), "");
  assert.equal(toQuery({ q: "besi", kategori: "baja-ringan", stok: "", page: 3 }), "?q=besi&kategori=baja-ringan&hal=3");
  const item = { name: "Besi Hollow Kotak (Persegi)", category: "pipa-besi-hollow", stock: "tersedia" };
  assert.equal(matches(item, { q: "hollow kotak", kategori: "", stok: "" }), true);
  assert.equal(matches(item, { q: "hollow spandek", kategori: "", stok: "" }), false);
  assert.equal(matches(item, { q: "", kategori: "baja-ringan", stok: "" }), false);
  assert.equal(matches(item, { q: "", kategori: "", stok: "habis" }), false);
  assert.deepEqual(paginate(50, 2, 24), { pages: 3, current: 2, start: 24, end: 48 });
  assert.deepEqual(paginate(5, 9, 24), { pages: 1, current: 1, start: 0, end: 5 });
  assert.deepEqual(paginate(0, 1, 24), { pages: 1, current: 1, start: 0, end: 0 });
});

test("cek area: kecamatan terdaftar vs di luar area", () => {
  const regions = [{ regency: "Kabupaten Tangerang", districts: ["Cisoka", "Cikupa"] }, { regency: "Kabupaten Serang", districts: ["Cikande"] }];
  assert.deepEqual(findArea("cikande", regions), { inArea: true, district: "Cikande", regency: "Kabupaten Serang" });
  assert.equal(findArea(" CISOKA ", regions).inArea, true);
  assert.equal(findArea("Pandeglang", regions).inArea, false);
  assert.equal(findArea("", regions).inArea, false);
  assert.equal(findArea("<script>", regions).inArea, false);
});
