// Pembangun data terstruktur schema.org (JSON-LD). Murni: menerima data, mengembalikan objek.
// Serialisasi ke <script> memakai safeJson (escape <, >, &, pemisah baris Unicode) agar data tidak bisa keluar dari tag.

const DAY = { Mo: "Monday", Tu: "Tuesday", We: "Wednesday", Th: "Thursday", Fr: "Friday", Sa: "Saturday", Su: "Sunday" };
const AVAILABILITY = { tersedia: "https://schema.org/InStock", inden: "https://schema.org/PreOrder", habis: "https://schema.org/OutOfStock" };

// U+2028/U+2029 dibentuk dari kode karakter agar file sumber tidak memuat karakter pemisah baris mentah
const LS = new RegExp(String.fromCharCode(0x2028), "g");
const PS = new RegExp(String.fromCharCode(0x2029), "g");

/** JSON aman untuk disisipkan di dalam <script type="application/ld+json">. */
export function safeJson(obj) {
  return JSON.stringify(obj)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(LS, "\\u2028")
    .replace(PS, "\\u2029");
}

export const ldScript = (obj) => `<script type="application/ld+json">${safeJson(obj)}</script>`;

const clean = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined && v !== null && v !== "" && !(Array.isArray(v) && v.length === 0)));

/** HardwareStore (subtipe LocalBusiness). NAP diambil dari satu sumber: site.json. */
export function localBusinessLd({ site, areas, baseUrl, logoUrl, imageUrl }) {
  const a = site.address;
  const wa = site.contact.whatsapp;
  return clean({
    "@context": "https://schema.org",
    "@type": "HardwareStore",
    "@id": `${baseUrl}/#toko`,
    name: site.name,
    legalName: site.legalName,
    description: site.positioning,
    url: `${baseUrl}/`,
    logo: logoUrl,
    image: imageUrl,
    telephone: site.contact.phone.tel,
    email: site.contact.email.value,
    foundingDate: String(site.foundingYear),
    address: { "@type": "PostalAddress", streetAddress: a.street, addressLocality: a.district, addressRegion: a.province, postalCode: a.postalCode, addressCountry: a.country },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    openingHoursSpecification: site.hours.rules.map((r) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: r.days.map((d) => DAY[d]), opens: r.opens, closes: r.closes })),
    areaServed: areas.regions.flatMap((r) => r.districts.map((d) => ({ "@type": "AdministrativeArea", name: `${d}, ${r.regency}` }))),
    contactPoint: [{ "@type": "ContactPoint", contactType: "sales", telephone: `+${wa.number}`, availableLanguage: "id", name: wa.label }],
    sameAs: Object.values(site.social).map((s) => s.url),
  });
}

/** crumbs: [{label, url?}] — item terakhir (halaman ini) memakai currentPath. */
export function breadcrumbLd(crumbs, baseUrl, currentPath) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: `${baseUrl}${c.url ?? currentPath}` })),
  };
}

/**
 * Product. `offers` HANYA dibuat bila semua varian punya harga DAN tidak ada yang DUMMY
 * (harga contoh tidak boleh masuk data terstruktur yang bisa diindeks Google).
 */
export function productLd({ product, site, baseUrl, imageUrl }) {
  const priced = product.variants.filter((v) => v.price !== null);
  const realPrices = priced.length === product.variants.length && !product.dummy && product.variants.every((v) => !v.dummy);
  const prices = priced.map((v) => v.price);
  const stocks = product.variants.map((v) => v.stock);
  const availability = stocks.includes("tersedia") ? AVAILABILITY.tersedia : stocks.includes("inden") ? AVAILABILITY.inden : AVAILABILITY.habis;
  return clean({
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    category: product.categoryName,
    image: imageUrl,
    url: `${baseUrl}${product.url}`,
    brand: product.brand ? { "@type": "Brand", name: product.brand } : undefined,
    sku: product.variants.length === 1 ? product.variants[0].sku : undefined,
    additionalProperty: product.extraSpecs?.map((s) => ({ "@type": "PropertyValue", name: s.label, value: s.value })),
    offers: realPrices
      ? { "@type": "AggregateOffer", priceCurrency: "IDR", lowPrice: Math.min(...prices), highPrice: Math.max(...prices), offerCount: product.variants.length, availability, seller: { "@type": "Organization", name: site.legalName } }
      : undefined,
  });
}

export function articleLd({ title, description, date, url, site, baseUrl, imageUrl }) {
  const org = { "@type": "Organization", name: site.legalName, url: `${baseUrl}/` };
  return clean({
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished: date,
    dateModified: date,
    mainEntityOfPage: url,
    image: imageUrl,
    inLanguage: "id-ID",
    author: org,
    publisher: { ...org, logo: { "@type": "ImageObject", url: `${baseUrl}/assets/img/favicon-512.png` } },
  });
}
