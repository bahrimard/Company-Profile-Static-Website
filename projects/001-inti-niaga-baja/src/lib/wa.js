// Utilitas WhatsApp. Fungsi murni tanpa dependensi Node: dipakai saat build (Eleventy) DAN di browser.

/**
 * Normalisasi nomor Indonesia ke format wa.me (628xxxxxxxx, tanpa +, spasi, atau strip).
 * Menerima: 08xx, +62 8xx, 62 8xx, 8xx (tanpa 0), 620 8xx (nol ekstra setelah 62).
 * @param {unknown} input
 * @returns {string|null} nomor ter-normalisasi, atau null jika tidak valid
 */
export function normalizeWaNumber(input) {
  if (typeof input !== "string" && typeof input !== "number") return null;
  let d = String(input).replace(/\D+/g, "");
  if (!d) return null;
  if (d.startsWith("620")) d = "62" + d.slice(3);
  else if (d.startsWith("62")) d = d;
  else if (d.startsWith("0")) d = "62" + d.slice(1);
  else if (d.startsWith("8")) d = "62" + d;
  else return null;
  // Seluler Indonesia: 628 + 8 s.d. 11 digit
  return /^628\d{8,11}$/.test(d) ? d : null;
}

/**
 * Format tampilan: 6287782521990 -> 0877-8252-1990
 * @param {string} normalized hasil normalizeWaNumber
 * @returns {string}
 */
export function formatWaDisplay(normalized) {
  const n = normalizeWaNumber(normalized);
  if (!n) return "";
  const local = "0" + n.slice(2);
  return [local.slice(0, 4), local.slice(4, 8), local.slice(8)].filter(Boolean).join("-");
}

/**
 * Ganti placeholder {nama} pada template. Placeholder tak dikenal diganti string kosong.
 * Hanya teks biasa (bukan HTML); hasilnya selalu di-encode saat menjadi URL.
 * @param {string} template
 * @param {Record<string, string|number|null|undefined>} vars
 */
export function fillTemplate(template, vars) {
  return String(template)
    .replace(/\{([a-zA-Z_]+)\}/g, (_, key) => {
      const v = vars[key];
      return v === undefined || v === null ? "" : String(v);
    })
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

/**
 * Bangun link click-to-chat. Pesan di-URL-encode penuh.
 * @param {string} number nomor mentah atau ter-normalisasi
 * @param {string} message
 * @returns {string|null}
 */
export function buildWaUrl(number, message = "") {
  const n = normalizeWaNumber(number);
  if (!n) return null;
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${n}${text}`;
}

/**
 * Susun pesan Daftar Penawaran bernomor. Berhenti sebelum melewati batas karakter.
 * @param {{name:string, variant?:string, qty:number, unit?:string}[]} items
 * @param {{intro?:string, location?:string, note?:string, maxChars?:number}} opts
 * @returns {{text:string, included:number, truncated:boolean}}
 */
export function buildQuoteMessage(items, opts = {}) {
  const { intro = "Halo Inti Niaga Baja, saya mau minta penawaran untuk:", location = "", note = "", maxChars = 1500 } = opts;
  const footer = [location ? `Lokasi proyek: ${location}` : "", note ? `Catatan: ${note}` : "", "Mohon info harga dan ketersediaannya. Terima kasih."]
    .filter(Boolean)
    .join("\n");
  const lines = [];
  let included = 0;
  for (const [i, it] of items.entries()) {
    const line = `${i + 1}. ${it.name}${it.variant ? ` (${it.variant})` : ""} - ${it.qty}${it.unit ? ` ${it.unit}` : ""}`;
    const candidate = [intro, ...lines, line, footer].join("\n");
    if (candidate.length > maxChars) break;
    lines.push(line);
    included++;
  }
  return { text: [intro, ...lines, footer].join("\n"), included, truncated: included < items.length };
}
