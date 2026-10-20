// Pembersih teks untuk ringkasan & meta description (memperbaiki bug "&nbsp;" mentah di situs lama).

const NAMED_ENTITIES = {
  nbsp: " ", amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", ndash: "–", mdash: "—", hellip: "…",
  laquo: "«", raquo: "»", lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”", copy: "©", reg: "®",
};

/** Decode entitas HTML bernama & numerik. Entitas tak dikenal dibiarkan apa adanya. */
export function decodeEntities(text) {
  return String(text).replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z]+);/g, (whole, body) => {
    if (body[0] === "#") {
      const code = body[1] === "x" || body[1] === "X" ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10);
      return Number.isFinite(code) && code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : whole;
    }
    return Object.prototype.hasOwnProperty.call(NAMED_ENTITIES, body) ? NAMED_ENTITIES[body] : whole;
  });
}

/** HTML -> teks polos: buang script/style, strip tag, decode entitas, rapikan spasi. */
export function htmlToText(html) {
  const noScript = String(html).replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, " ");
  const noTags = noScript.replace(/<[^>]*>/g, " ");
  return decodeEntities(noTags).replace(/\s+/g, " ").trim();
}

/** Potong per kata (tidak memotong di tengah kata). Tambah "…" bila terpotong. */
export function truncateWords(text, maxChars = 160) {
  const clean = String(text).replace(/\s+/g, " ").trim();
  if (clean.length <= maxChars) return clean;
  const cut = clean.slice(0, maxChars + 1);
  const lastSpace = cut.lastIndexOf(" ");
  const base = (lastSpace > maxChars * 0.5 ? cut.slice(0, lastSpace) : clean.slice(0, maxChars)).replace(/[\s,.;:–—-]+$/, "");
  return `${base}…`;
}

/** Ringkasan aman dari HTML/Markdown-hasil-HTML (teks polos; tetap di-escape oleh template saat dirender). */
export function makeExcerpt(html, maxChars = 160) {
  return truncateWords(htmlToText(html), maxChars);
}

/** Slug URL: huruf kecil, tanpa diakritik, strip sebagai pemisah. */
export function slugify(text) {
  return String(text)
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " dan ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
