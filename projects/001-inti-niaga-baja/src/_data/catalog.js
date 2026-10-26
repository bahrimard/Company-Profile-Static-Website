// Menggabungkan products.json + categories.json + images.json menjadi data siap-render.
// Semua string tampilan (harga, ukuran, stok) dihitung di sini supaya template tetap sederhana.
import { readFileSync } from "node:fs";
import { formatRupiah, formatDecimal, formatDateId } from "../lib/format.js";

const read = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), "utf8"));

const STOCK_LABEL = { tersedia: "Tersedia", inden: "Inden", habis: "Habis" };
const STOCK_RANK = { tersedia: 0, inden: 1, habis: 2 };
const UNIT_LABEL = { batang: "batang", lembar: "lembar", meter: "meter", kg: "kg", roll: "roll", dus: "dus", buah: "buah" };
// Ilustrasi produk (sprite src/assets/ill.svg) per ikon kategori; pipa memakai ilustrasi pipa bulat
const ILLO_BY_ICON = { wf: "wf", rebar: "rebar", hollow: "hollow", cchannel: "cchannel", roof: "roof", ridge: "roof", electrode: "bolt" };
const ILLO_BY_SLUG = [[/pipa/, "pipe"], [/kanal-(unp|cnp)/, "cchannel"], [/sekrup|baut/, "bolt"]];
const illoFor = (slug, icon) => ILLO_BY_SLUG.find(([re]) => re.test(slug))?.[1] ?? ILLO_BY_ICON[icon] ?? "wf";

export default function () {
  const categories = read("categories.json").sort((a, b) => a.order - b.order);
  const products = read("products.json");
  const images = new Map(read("images.json").items.map((i) => [i.id, i]));
  const catBySlug = new Map(categories.map((c) => [c.slug, c]));

  const enrichVariant = (v) => {
    const parts = [v.size];
    if (v.thickness !== null) parts.push(`tebal ${formatDecimal(v.thickness)} mm`);
    if (v.length !== null) parts.push(`${formatDecimal(v.length)} m`);
    return {
      ...v,
      label: parts.join(" · "),
      thicknessText: v.thickness !== null ? `${formatDecimal(v.thickness)} mm` : "",
      lengthText: v.length !== null ? `${formatDecimal(v.length)} m` : "",
      weightText: v.weight !== null ? `${formatDecimal(v.weight, 1)} kg` : "",
      priceText: v.price !== null ? formatRupiah(v.price) : "",
      priceDateText: v.priceUpdatedAt ? formatDateId(v.priceUpdatedAt) : "",
      stockLabel: STOCK_LABEL[v.stock],
      unitLabel: UNIT_LABEL[v.unit],
    };
  };

  const enriched = products
    .filter((p) => p.active !== false)
    .map((p) => {
      const category = catBySlug.get(p.category);
      const variants = p.variants.map(enrichVariant);
      const priced = variants.filter((v) => v.price !== null);
      const cheapest = priced.length ? priced.reduce((a, b) => (b.price < a.price ? b : a)) : null;
      const stockKey = variants.map((v) => v.stock).sort((a, b) => STOCK_RANK[a] - STOCK_RANK[b])[0];
      const sizes = [...new Set(variants.map((v) => v.size))];
      const photos = (p.images ?? []).map((id) => ({ id, alt: images.get(id)?.alt ?? p.name }));

      const chips = [];
      if (sizes.length === 1) chips.push(sizes[0]);
      else chips.push(`${sizes.length} ukuran`);
      const thicknesses = [...new Set(variants.map((v) => v.thicknessText).filter(Boolean))];
      if (thicknesses.length) chips.push(thicknesses.length === 1 ? `tebal ${thicknesses[0]}` : `tebal ${thicknesses[0]}–${thicknesses.at(-1)}`);
      else if (p.standard) chips.push(p.standard);
      const lengths = [...new Set(variants.map((v) => v.lengthText).filter(Boolean))];
      if (lengths.length === 1) chips.push(lengths[0]);

      return {
        ...p,
        url: `/produk/${p.slug}/`,
        categoryName: category.name,
        categoryUrl: `/kategori/${category.slug}/`,
        categoryIcon: `i-${category.icon}`,
        illo: illoFor(p.slug, category.icon),
        photos,
        hasPhoto: photos.length > 0,
        variants,
        cols: {
          thickness: variants.some((v) => v.thicknessText),
          length: variants.some((v) => v.lengthText),
          weight: variants.some((v) => v.weightText),
        },
        chips: chips.slice(0, 3),
        stockKey,
        stockLabel: STOCK_LABEL[stockKey],
        fromPriceText: cheapest ? `Mulai ${cheapest.priceText}/${cheapest.unitLabel}` : "",
        fromPriceDummy: Boolean(cheapest?.dummy),
        priceUpdatedText: cheapest?.priceDateText ?? "",
        searchText: `${p.name} ${p.brand ?? ""}`.toLowerCase(),
      };
    })
    .sort((a, b) => catBySlug.get(a.category).order - catBySlug.get(b.category).order || a.name.localeCompare(b.name, "id"));

  const byCategory = Object.fromEntries(categories.map((c) => [c.slug, enriched.filter((p) => p.category === c.slug)]));
  const withCounts = categories.map((c, i) => ({ ...c, illo: ILLO_BY_ICON[c.icon] ?? "wf", num: String(i + 1).padStart(2, "0"), url: `/kategori/${c.slug}/`, count: byCategory[c.slug].length, products: byCategory[c.slug] }));

  // Indeks ringan untuk validasi Daftar Penawaran di browser (sku -> info). Hanya produk aktif.
  const index = {};
  for (const p of enriched) {
    for (const v of p.variants) index[v.sku] = { slug: p.slug, name: p.name, label: v.label, unit: v.unitLabel, stock: v.stock, url: p.url };
  }

  return {
    index,
    categories: withCounts,
    products: enriched,
    featured: enriched.filter((p) => p.featured).slice(0, 8),
    related: (p) => enriched.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, 4),
  };
}
