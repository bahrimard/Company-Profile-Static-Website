// Konfigurasi dari environment saat build (lihat .env.example). Tidak ada secret.
const siteUrl = (process.env.SITE_URL ?? "https://niagabajacisoka.local").replace(/\/+$/, "");

export default {
  siteUrl,
  siteHost: new URL(siteUrl).host,
  // false = pra-rilis: halaman noindex + banner internal; true = build produksi (gate DUMMY aktif)
  launched: process.env.SITE_LAUNCHED === "true",
  buildDate: new Date().toISOString().slice(0, 10),
};
