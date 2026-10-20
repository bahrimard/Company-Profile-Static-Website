// Validasi semua data (src/_data/*.json + front matter artikel). Build GAGAL bila ada error.
// Pakai: npm run validate
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { normalizeWaNumber, formatWaDisplay } from "../src/lib/wa.js";
import { isAllowedMapUrl } from "../src/lib/map-url.js";

const DATA = "src/_data";
const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);
const load = (f) => JSON.parse(readFileSync(join(DATA, f), "utf8"));

const STOCK = ["tersedia", "inden", "habis"];
const UNITS = ["batang", "lembar", "meter", "kg", "roll", "dus", "buah"];
const ISO = /^\d{4}-\d{2}-\d{2}$/;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const isStr = (v) => typeof v === "string" && v.trim() !== "";

// ── site.json ────────────────────────────────────────────────────────────────
const site = load("site.json");
for (const k of ["name", "legalName", "tagline", "positioning"]) if (!isStr(site[k])) err(`site.${k} wajib diisi`);
const wa = site.contact?.whatsapp;
const waNorm = normalizeWaNumber(wa?.number);
if (!waNorm) err("site.contact.whatsapp.number tidak valid");
else if (wa.number !== waNorm) err(`site.contact.whatsapp.number harus sudah ter-normalisasi (${waNorm}), bukan "${wa.number}"`);
else if (wa.display !== formatWaDisplay(waNorm)) err(`site.contact.whatsapp.display harus "${formatWaDisplay(waNorm)}"`);
if (!["primary", "round-robin"].includes(site.contact?.whatsappMode)) err("site.contact.whatsappMode harus primary | round-robin");
for (const [i, n] of (site.contact?.whatsappPool ?? []).entries()) if (!normalizeWaNumber(n?.number)) err(`site.contact.whatsappPool[${i}].number tidak valid`);
if (site.contact?.whatsappMode === "round-robin" && !(site.contact.whatsappPool ?? []).length) err("mode round-robin butuh whatsappPool berisi minimal 1 nomor");
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(site.contact?.email?.value ?? "")) err("site.contact.email.value tidak valid");
for (const [name, s] of Object.entries(site.social ?? {})) if (!/^https:\/\//.test(s.url ?? "")) err(`site.social.${name}.url harus https://`);
const geo = site.geo;
if (!(geo && Math.abs(geo.lat) <= 90 && Math.abs(geo.lng) <= 180)) err("site.geo.lat/lng tidak valid");
const embed = site.map?.embedUrl;
if (embed !== null && embed !== undefined && !isAllowedMapUrl(embed)) err("site.map.embedUrl harus null atau berawalan https://www.google.com/maps/embed (kode iframe mentah ditolak)");
const hhmm = /^([01]\d|2[0-3]):[0-5]\d$/;
for (const [i, r] of (site.hours?.rules ?? []).entries()) if (!hhmm.test(r.opens) || !hhmm.test(r.closes)) err(`site.hours.rules[${i}] jam tidak valid`);
if (!isStr(site.address?.full) || !isStr(site.address?.district)) err("site.address.full & district wajib");
if (!(site.quote?.maxItems > 0 && site.quote?.maxMessageChars > 200)) err("site.quote.maxItems/maxMessageChars tidak valid");
for (const k of ["general", "product", "quoteIntro", "area", "calc"]) if (!isStr(site.waTemplates?.[k])) err(`site.waTemplates.${k} wajib`);

// ── kategori ─────────────────────────────────────────────────────────────────
const categories = load("categories.json");
const catSlugs = new Set();
for (const c of categories) {
  if (!SLUG.test(c.slug ?? "")) err(`kategori slug tidak valid: ${c.slug}`);
  if (catSlugs.has(c.slug)) err(`slug kategori ganda: ${c.slug}`);
  catSlugs.add(c.slug);
  for (const k of ["name", "summary", "description", "icon"]) if (!isStr(c[k])) err(`kategori ${c.slug}: ${k} wajib`);
}

// ── gambar ───────────────────────────────────────────────────────────────────
const imagesCatalog = load("images.json").items;
const imageIds = new Map();
for (const im of imagesCatalog) {
  if (imageIds.has(im.id)) err(`id gambar ganda: ${im.id}`);
  imageIds.set(im.id, im);
  if (!["ok", "review", "no"].includes(im.use)) err(`gambar ${im.id}: use harus ok | review | no`);
  if (!isStr(im.alt)) err(`gambar ${im.id}: alt wajib (aksesibilitas)`);
  if (existsSync("img-source") && !existsSync(join("img-source", im.file))) err(`gambar ${im.id}: file tidak ada di img-source/${im.file}`);
}
let sizes = {};
if (existsSync(join(DATA, "imageSizes.json"))) sizes = load("imageSizes.json");
else warn("imageSizes.json belum ada — jalankan: npm run images");
const useImage = (id, where) => {
  const im = imageIds.get(id);
  if (!im) return err(`${where}: gambar "${id}" tidak ada di images.json`);
  if (im.use === "no") err(`${where}: gambar "${id}" berstatus 'no' (tidak boleh dipakai)`);
  if (existsSync(join(DATA, "imageSizes.json")) && !sizes[id]) err(`${where}: gambar "${id}" belum diolah (npm run images)`);
};

// ── produk ───────────────────────────────────────────────────────────────────
const products = load("products.json");
const slugs = new Set();
const skus = new Set();
let variantCount = 0;
for (const p of products) {
  const w = `produk ${p.slug}`;
  if (!SLUG.test(p.slug ?? "")) err(`${w}: slug tidak valid`);
  if (slugs.has(p.slug)) err(`${w}: slug ganda`);
  slugs.add(p.slug);
  if (!isStr(p.name)) err(`${w}: name wajib`);
  if (!catSlugs.has(p.category)) err(`${w}: kategori "${p.category}" tidak ada`);
  if (!isStr(p.description)) err(`${w}: description wajib`);
  if (typeof p.dummy !== "boolean") err(`${w}: flag dummy (boolean) wajib`);
  for (const id of p.images ?? []) useImage(id, w);
  if (!Array.isArray(p.variants) || p.variants.length === 0) err(`${w}: minimal 1 varian`);
  for (const v of p.variants ?? []) {
    variantCount++;
    const vw = `${w} / ${v.sku}`;
    if (!isStr(v.sku)) err(`${vw}: sku wajib`);
    if (skus.has(v.sku)) err(`${vw}: SKU ganda`);
    skus.add(v.sku);
    if (!isStr(v.size)) err(`${vw}: size wajib`);
    if (!UNITS.includes(v.unit)) err(`${vw}: unit "${v.unit}" tidak dikenal (${UNITS.join(", ")})`);
    if (!STOCK.includes(v.stock)) err(`${vw}: stock harus ${STOCK.join(" | ")}`);
    if (v.price !== null && !(Number.isInteger(v.price) && v.price > 0)) err(`${vw}: price harus null atau bilangan bulat > 0`);
    if (v.price !== null && !ISO.test(v.priceUpdatedAt ?? "")) err(`${vw}: priceUpdatedAt (YYYY-MM-DD) wajib bila ada harga`);
    if (v.price === null && v.priceUpdatedAt) err(`${vw}: priceUpdatedAt harus null bila harga kosong`);
    for (const k of ["thickness", "length", "weight"]) if (v[k] !== null && !(typeof v[k] === "number" && v[k] > 0)) err(`${vw}: ${k} harus null atau angka > 0`);
    if (typeof v.dummy !== "boolean") err(`${vw}: flag dummy wajib`);
  }
}
const featured = products.filter((p) => p.featured && p.active).length;
if (featured < 4) warn(`produk unggulan hanya ${featured} (disarankan ≥ 4)`);
for (const c of categories) if (!products.some((p) => p.category === c.slug)) warn(`kategori ${c.slug} belum punya produk`);

// ── lainnya ──────────────────────────────────────────────────────────────────
const services = load("services.json");
for (const s of services) {
  for (const k of ["id", "title", "text", "icon"]) if (!isStr(s[k])) err(`layanan ${s.id}: ${k} wajib`);
  for (const cs of s.categorySlugs ?? []) if (!catSlugs.has(cs)) err(`layanan ${s.id}: kategori "${cs}" tidak ada`);
}
for (const [i, a] of load("advantages.json").entries()) if (!isStr(a.title) || !isStr(a.text) || typeof a.dummy !== "boolean") err(`advantages[${i}] tidak lengkap`);
for (const t of load("testimonials.json")) if (!isStr(t.quote) || !isStr(t.name) || typeof t.dummy !== "boolean") err(`testimoni ${t.id}: wajib quote, name, dan flag dummy (true = nama fiktif; false hanya untuk testimoni pelanggan nyata yang memberi izin)`);
for (const g of load("gallery.json")) {
  useImage(g.image, `galeri ${g.id}`);
  if (!["toko", "pengiriman", "proyek"].includes(g.category)) err(`galeri ${g.id}: category harus toko | pengiriman | proyek`);
  if (g.category && imageIds.get(g.image)?.kind === "produk") err(`galeri ${g.id}: foto produk tidak boleh di galeri (perbaikan situs lama)`);
}
const areas = load("serviceAreas.json");
if (!areas.regions?.every((r) => isStr(r.regency) && r.districts?.length)) err("serviceAreas.regions tidak valid");

// ── redirect: satu lompatan, tujuan internal saja ───────────────────────────
const { rules } = load("redirects.json");
const keyOf = (r) => `${r.from}?${r.query ?? ""}`;
const fromKeys = new Set();
const fromPaths = new Set(rules.map((r) => r.from));
for (const r of rules) {
  if (fromKeys.has(keyOf(r))) err(`redirect ganda: ${keyOf(r)}`);
  fromKeys.add(keyOf(r));
  if (!/^\/(?!\/)[^\s]*$/.test(r.to) || /[\\\r\n]/.test(r.to) || r.to.includes("://")) err(`redirect ${keyOf(r)}: tujuan "${r.to}" harus path internal (cegah open redirect)`);
  if (fromPaths.has(r.to) && !r.query && r.to !== "/") err(`redirect ${keyOf(r)} -> ${r.to}: tujuan adalah sumber redirect lain (rantai)`);
  if (r.to === r.from && !r.query) err(`redirect ${keyOf(r)}: mengarah ke dirinya sendiri`);
}

// ── artikel (front matter sederhana) ────────────────────────────────────────
const articleDir = "src/artikel/posts";
const COVERS = new Set(["i-wf", "i-rebar", "i-hollow", "i-cchannel", "i-roof", "i-ridge", "i-electrode", "i-truck", "i-calc", "i-stock", "i-price", "i-sni"]);
const articleSlugs = new Set();
for (const f of readdirSync(articleDir).filter((n) => n.endsWith(".md"))) {
  const src = readFileSync(join(articleDir, f), "utf8");
  const m = /^---\r?\n([\s\S]*?)\r?\n---/.exec(src);
  if (!m) { err(`artikel ${f}: front matter tidak ada`); continue; }
  const fm = Object.fromEntries(m[1].split(/\r?\n/).filter((l) => /^[A-Za-z]+:\s/.test(l)).map((l) => { const i = l.indexOf(":"); return [l.slice(0, i), l.slice(i + 1).trim().replace(/^"|"$/g, "")]; }));
  if (!isStr(fm.title)) err(`artikel ${f}: title wajib`);
  if (!SLUG.test(fm.slug ?? "")) err(`artikel ${f}: slug tidak valid`);
  if (fm.slug && f !== `${fm.slug}.md`) err(`artikel ${f}: nama file harus sama dengan slug (${fm.slug}.md)`);
  if (articleSlugs.has(fm.slug)) err(`artikel ${f}: slug ganda`);
  articleSlugs.add(fm.slug);
  if (!ISO.test(fm.date ?? "")) err(`artikel ${f}: date (YYYY-MM-DD) wajib`);
  if (!COVERS.has(fm.cover)) err(`artikel ${f}: cover harus salah satu ikon profil (${[...COVERS].join(", ")})`);
  if (!isStr(fm.summary) || fm.summary.length > 170) err(`artikel ${f}: summary wajib (maks. 170 karakter; dipakai untuk meta description)`);
  if (fm.image) err(`artikel ${f}: 'image' tidak dipakai lagi; pakai 'cover' (ilustrasi SVG). Gambar AI tidak dipakai (D-011)`);
  if (/&nbsp;|<[a-z][^>]*>/i.test(src.slice(m[0].length))) warn(`artikel ${f}: ada entitas/tag HTML mentah di isi`);
}
for (const r of rules) {
  if (r.to.startsWith("/artikel/") && r.to !== "/artikel/") {
    const slug = r.to.replace(/^\/artikel\/|\/$/g, "");
    if (!articleSlugs.has(slug)) err(`redirect ${keyOf(r)} -> ${r.to}: artikel "${slug}" tidak ada`);
  }
}

// ── hasil ────────────────────────────────────────────────────────────────────
console.log(`Data: ${categories.length} kategori, ${products.length} produk, ${variantCount} varian, ${imagesCatalog.length} gambar, ${articleSlugs.size} artikel, ${rules.length} aturan redirect.`);
for (const w of warnings) console.warn(`  ⚠ ${w}`);
if (errors.length) {
  console.error(`\n${errors.length} ERROR:`);
  for (const e of errors) console.error(`  ✖ ${e}`);
  process.exit(1);
}
console.log("Validasi data: OK");
