import { readFileSync } from "node:fs";
import sanitizeHtml from "sanitize-html";
import { buildAssets } from "./scripts/assets.mjs";
import { buildWaUrl, fillTemplate } from "./src/lib/wa.js";
import { formatRupiah, formatDecimal, formatDateId } from "./src/lib/format.js";
import { makeExcerpt } from "./src/lib/text.js";
import { ldScript, localBusinessLd, breadcrumbLd, productLd, articleLd } from "./src/lib/jsonld.js";

const readJson = (f) => JSON.parse(readFileSync(f, "utf8"));
const escAttr = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escRegex = (s) => String(s).replace(/[.+*?^${}()|[\]\\]/g, "\\$&");

// Hanya tag/atribut aman untuk isi artikel (konten dari repo, tetap disanitasi sebagai pertahanan berlapis)
const ARTICLE_SANITIZE = {
  allowedTags: ["h2", "h3", "h4", "p", "ul", "ol", "li", "strong", "em", "b", "i", "a", "blockquote", "br", "hr"],
  allowedAttributes: { a: ["href", "rel"] },
  allowedSchemes: ["http", "https", "mailto", "tel"],
  allowProtocolRelative: false,
  transformTags: { a: (tag, attribs) => ({ tagName: "a", attribs: { ...attribs, rel: "noopener noreferrer" } }) },
};

export default function (eleventyConfig) {
  // Aset statis yang disalin apa adanya (CSS/JS dibangun & di-hash oleh scripts/assets.mjs)
  eleventyConfig.addPassthroughCopy({ "src/assets/img": "assets/img" });
  eleventyConfig.addPassthroughCopy({ "src/assets/icons.svg": "assets/icons.svg" });
  eleventyConfig.addPassthroughCopy({ "src/assets/ill": "assets/ill" });
  // Font self-host (tanpa CDN). Hanya subset latin yang dipakai.
  eleventyConfig.addPassthroughCopy({
    "node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2": "assets/fonts/inter-latin-wght-normal.woff2",
    "node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-600-normal.woff2": "assets/fonts/barlow-condensed-latin-600-normal.woff2",
    "node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-700-normal.woff2": "assets/fonts/barlow-condensed-latin-700-normal.woff2",
  });

  eleventyConfig.addWatchTarget("src/assets/css/");
  eleventyConfig.addWatchTarget("src/assets/js/");
  eleventyConfig.addWatchTarget("src/assets/icons.svg");
  eleventyConfig.addWatchTarget("src/assets/ill/");
  eleventyConfig.addWatchTarget("src/lib/");

  let manifest = { css: "/assets/css/main.css", js: "/assets/js/site.js", icons: "/assets/icons.svg" };
  let imageCatalog = new Map();
  let imageSizes = {};
  let illustrations = {};
  eleventyConfig.on("eleventy.before", async ({ directories }) => {
    manifest = await buildAssets(directories.output);
    imageCatalog = new Map(readJson("src/_data/images.json").items.map((i) => [i.id, i]));
    imageSizes = readJson("src/_data/imageSizes.json");
    illustrations = readJson("src/_data/illustrations.json");
  });
  eleventyConfig.addGlobalData("assets", () => manifest);

  // ── Filter ─────────────────────────────────────────────────────────────────
  eleventyConfig.addFilter("rupiah", formatRupiah);
  eleventyConfig.addFilter("decimal", formatDecimal);
  eleventyConfig.addFilter("dateId", formatDateId);
  eleventyConfig.addFilter("dateIso", (d) => (d instanceof Date ? d.toISOString().slice(0, 10) : String(d).slice(0, 10)));
  eleventyConfig.addFilter("excerpt", (html, max = 160) => makeExcerpt(html, max));
  eleventyConfig.addFilter("sanitize", (html) => sanitizeHtml(String(html), ARTICLE_SANITIZE));
  eleventyConfig.addFilter("waUrl", (number, message = "") => buildWaUrl(number, message));
  eleventyConfig.addFilter("fillTpl", (tpl, vars) => fillTemplate(tpl, vars));
  eleventyConfig.addFilter("absUrl", (path, base) => `${String(base).replace(/\/+$/, "")}${path}`);
  eleventyConfig.addFilter("byDateDesc", (arr) => [...arr].sort((a, b) => b.date - a.date));
  eleventyConfig.addFilter("take", (arr, n) => (Array.isArray(arr) ? arr.slice(0, n) : []));
  // Pola RewriteRule per-direktori (.htaccess): tanpa "/" depan, karakter regex di-escape
  eleventyConfig.addFilter("htaccessPath", (p) => escRegex(String(p).replace(/^\//, "")));
  eleventyConfig.addFilter("htaccessDir", (p) => `${escRegex(String(p).replace(/^\/+|\/+$/g, ""))}(/.*)?`);
  eleventyConfig.addFilter("regexEscape", escRegex);

  // ── Shortcode ──────────────────────────────────────────────────────────────
  // {% icon "u-phone", "w-5 h-5" %}  -> ikon dari sprite (dekoratif; beri label teks di sekitarnya)
  eleventyConfig.addShortcode("icon", (id, cls = "") => `<svg class="icon ${id.startsWith("i-") ? "icon-profile " : ""}${escAttr(cls)}" aria-hidden="true" focusable="false"><use href="${escAttr(manifest.icons)}#${escAttr(id)}"></use></svg>`);

  // {% illo "hollow", "", "Ilustrasi besi hollow", "(min-width: 64rem) 22vw, 50vw", "lazy", "" %}
  // Ilustrasi produk (WebP ber-hash hasil scripts/build-illustrations.mjs): pengganti sementara foto produk.
  // alt kosong = dekoratif (diabaikan pembaca layar); isi alt bila gambarnya bermakna sendiri.
  eleventyConfig.addShortcode("illo", (id, cls = "", alt = "", sizes = "(min-width: 64rem) 22vw, 50vw", loading = "lazy", priority = "") => {
    const m = illustrations[id];
    if (!m) throw new Error(`Ilustrasi "${id}" tidak ada (jalankan npm run illustrations)`);
    const file = (w) => `/assets/ill/ill-${id}-${w}.${m.hash}.webp`;
    const srcset = m.widths.map((w) => `${file(w)} ${w}w`).join(", ");
    return `<img src="${file(m.widths.at(-1))}" srcset="${srcset}" sizes="${escAttr(sizes)}" width="${m.width}" height="${m.height}" alt="${escAttr(alt)}" class="illo ${escAttr(cls)}" loading="${loading}" decoding="async"${priority ? ` fetchpriority="${priority}"` : ""}>`;
  });

  // {% img "p-bondek", "", "(min-width: 48rem) 33vw, 50vw", "rounded", "lazy" %}
  // Menghasilkan <img> responsif (srcset WebP ber-hash) dengan width/height tetap agar tidak ada CLS.
  eleventyConfig.addShortcode("img", (id, alt = "", sizes = "100vw", cls = "", loading = "lazy", priority = "") => {
    const meta = imageSizes[id];
    const cat = imageCatalog.get(id);
    if (!meta || !cat) throw new Error(`Gambar "${id}" tidak ada di images.json / belum diolah (npm run images)`);
    if (cat.use === "no") throw new Error(`Gambar "${id}" berstatus 'no' dan tidak boleh dipakai`);
    const widths = meta.widths;
    const largest = widths.at(-1);
    const file = (w) => `/assets/img/${id}-${w}.${meta.hash}.webp`;
    const srcset = widths.map((w) => `${file(w)} ${w}w`).join(", ");
    const h = Math.round((meta.height / meta.width) * largest);
    const text = alt || cat.alt;
    return `<img src="${file(largest)}" srcset="${srcset}" sizes="${escAttr(sizes)}" width="${largest}" height="${h}" alt="${escAttr(text)}" class="${escAttr(cls)}" loading="${loading}" decoding="async"${priority ? ` fetchpriority="${priority}"` : ""}>`;
  });

  // Data terstruktur (JSON-LD): objek dibangun di src/lib/jsonld.js; serialisasi aman untuk <script>
  eleventyConfig.addShortcode("ldLocal", (site, areas, env, og) => ldScript(localBusinessLd({ site, areas, baseUrl: env.siteUrl, logoUrl: env.siteUrl + "/assets/img/favicon-512.png", imageUrl: env.siteUrl + og.default })));
  eleventyConfig.addShortcode("ldBreadcrumb", (crumbs, env, currentPath) => ldScript(breadcrumbLd(crumbs, env.siteUrl, currentPath)));
  eleventyConfig.addShortcode("ldProduct", (product, site, env, og) => ldScript(productLd({ product, site, baseUrl: env.siteUrl, imageUrl: og.products[product.slug] ? env.siteUrl + og.products[product.slug] : env.siteUrl + og.default })));
  eleventyConfig.addShortcode("ldArticle", (title, summary, date, path, site, env, og) => ldScript(articleLd({ title, description: summary, date: String(date instanceof Date ? date.toISOString() : date).slice(0, 10), url: env.siteUrl + path, site, baseUrl: env.siteUrl, imageUrl: env.siteUrl + og.default })));

  return {
    dir: { input: "src", output: "dist", includes: "_includes", data: "_data" },
    templateFormats: ["njk", "md", "html"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
