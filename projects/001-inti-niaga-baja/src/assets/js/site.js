// Titik masuk JS. Modul vanilla, tanpa framework, tanpa inline script (CSP: script-src 'self').
// Dibundel esbuild (scripts/assets.mjs). Fitur dimuat sesuai elemen di halaman lewat dynamic import
// (literal agar bisa dipecah jadi chunk terpisah) sehingga halaman lain tetap ringan.
import { updateBadge } from "./badge.js";
import { initWaEvents, initWaRotation } from "./wa-page.js";

const has = (sel) => document.querySelector(sel) !== null;
const run = (promise, name) => promise.then((m) => m.init()).catch((e) => console.error(`Gagal memuat fitur ${name}`, e));

updateBadge();
initWaEvents();
initWaRotation();

if (has("[data-catalog-filter]")) run(import("./catalog-page.js"), "katalog");
if (has("[data-quote-add]")) run(import("./product-page.js"), "produk");
if (has("[data-quote-root]")) run(import("./quote-page.js"), "penawaran");
if (has("[data-calc]")) run(import("./calc-page.js"), "kalkulator");
if (has("[data-area-check]")) run(import("./area-page.js"), "cek area");
if (has("[data-map]")) run(import("./map-page.js"), "peta");
