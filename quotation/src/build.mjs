// Generator quotation: data.mjs -> MD (folder quotation/) + HTML sumber PDF (quotation/build/).
// Jalankan lewat Docker (Node tidak dipasang di host): lihat build-pdf.ps1.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as D from "./data.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const buildDir = join(root, "build");
mkdirSync(buildDir, { recursive: true });

const rp = (n) => new Intl.NumberFormat("id-ID").format(n);
const sum = (arr, f = (x) => x) => arr.reduce((a, x) => a + f(x), 0);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const md = (s) => String(s).replace(/<\/?b>/g, "**").replace(/<\/?code>/g, "`").replace(/<[^>]+>/g, "");

const pageTotal = (p) => sum(p.features, (f) => f[1]);
// Isi tiap tipe: S = Starter (ringkas), A = statis penuh, B/C = + panel admin, E = B + toko online + marketing + SMO
const foundationOf = (tr) => (tr === "S" ? D.foundationS : D.foundation);
const technicalOf = (tr) => (tr === "S" ? D.technicalS : D.technical);
const pagesOf = (tr) => (tr === "S" ? D.pagesS : D.pages);
const rangeOf = (tr) => (pagesOf(tr).length === D.pages.length ? "P1–P12" : pagesOf(tr).map((p) => p.code).join(", "));
const pagesTotal = (tr) => sum(pagesOf(tr), pageTotal);
const hasAdmin = (tr) => tr === "B" || tr === "C" || tr === "E";
// Komponen backend/admin per tipe: B/E = Laravel + Filament (VPS), C = PHP ringan (shared hosting)
const backendOf = (tr) => tr === "C"
  ? { BE: D.backendC, AD: D.adminC, BT: D.backendTechC }
  : { BE: D.backend, AD: D.admin, BT: D.backendTech };
const adminTotal = (AD) => sum(AD.modules, (m) => m.price);
const itemsTotal = (X) => sum(X.items, (i) => i.price);
// Bagian khusus Tipe E (setelah keamanan backend): toko online (modul), keamanan pembayaran, marketing, SMO
const extrasE = [
  { kind: "modules", label: "Toko Online (O1–O9)", data: D.commerce },
  { kind: "items", label: "Keamanan & go-live pembayaran", short: "Keamanan & Go-Live Pembayaran", data: D.commerceTech },
  { kind: "items", label: "Digital marketing (setup + 3 bulan)", short: "Digital Marketing", data: D.marketing },
  { kind: "items", label: "Social Media Optimization — SMO (setup + 3 bulan)", short: "SMO", data: D.smo },
];
const extrasTotal = (X) => (X.kind === "modules" ? adminTotal(X.data) : itemsTotal(X.data));

function recap(track) {
  const rows = [
    ["Fondasi", sum(foundationOf(track).items, (i) => i.price)],
    [`Halaman & fitur website (${rangeOf(track)})`, pagesTotal(track)],
    ["Teknis, kualitas & go-live", itemsTotal(technicalOf(track))],
  ];
  if (hasAdmin(track)) {
    const { BE, AD, BT } = backendOf(track);
    rows.push(
      ["Backend & konversi ke website dinamis", itemsTotal(BE)],
      [`Panel admin (M1–M${AD.modules.length})`, adminTotal(AD)],
      ["Keamanan, operasional & pelatihan", itemsTotal(BT)],
    );
  }
  if (track === "E") for (const X of extrasE) rows.push([X.label, extrasTotal(X)]);
  const subtotal = sum(rows, (r) => r[1]);
  const price = subtotal - D.discount[track];
  const includeTotal = price + sum(D.hosting[track].include, (r) => r[1]);
  return { rows, subtotal, price, includeTotal };
}

// ---------- HTML ----------
const CSS = `
  @page { size: A4; margin: 16mm 15mm 18mm; }
  :root { --navy: #1b2a41; --steel: #5b6b7f; --line: #d7dde5; --soft: #f2f4f7; }
  * { box-sizing: border-box; }
  body { font-family: "Segoe UI", Arial, sans-serif; font-size: 9.6pt; color: #1f2933; line-height: 1.45; margin: 0; background: #fff; }
  header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 3px solid var(--navy); padding-bottom: 8px; margin-bottom: 12px; }
  header h1 { font-size: 19pt; margin: 0; color: var(--navy); letter-spacing: .3px; }
  header .sub { color: var(--steel); font-size: 10pt; }
  header .type { display: inline-block; background: var(--navy); color: #fff; font-weight: 700; font-size: 9pt; padding: 1px 8px; border-radius: 4px; margin-left: 6px; vertical-align: middle; }
  header .no { text-align: right; font-size: 9pt; color: var(--steel); }
  header .no b { color: var(--navy); font-size: 10.5pt; }
  .meta { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 10px; }
  .box { border: 1px solid var(--line); border-radius: 6px; padding: 8px 10px; }
  .box .lbl { font-size: 7.8pt; text-transform: uppercase; letter-spacing: .6px; color: var(--steel); margin-bottom: 2px; }
  .note { background: var(--soft); border-left: 3px solid var(--navy); padding: 6px 10px; margin: 8px 0 12px; font-size: 9pt; }
  h2 { font-size: 12.5pt; color: var(--navy); margin: 16px 0 6px; border-bottom: 1px solid var(--line); padding-bottom: 3px; }
  h3 { font-size: 10.5pt; color: var(--navy); margin: 12px 0 4px; }
  table { width: 100%; border-collapse: collapse; margin-bottom: 6px; page-break-inside: avoid; }
  th, td { padding: 4px 7px; border-bottom: 1px solid var(--line); vertical-align: top; text-align: left; }
  th { background: var(--navy); color: #fff; font-weight: 600; font-size: 8.8pt; }
  td.r, th.r { text-align: right; white-space: nowrap; width: 110px; }
  td.c { width: 34px; color: var(--steel); }
  td.layer { width: 105px; font-weight: 600; color: var(--navy); }
  tr.sec td { background: var(--soft); font-weight: 700; color: var(--navy); }
  tr.sub td { font-weight: 700; border-top: 1.5px solid var(--navy); }
  tr.grand td { font-weight: 700; background: var(--navy); color: #fff; font-size: 10.5pt; }
  .muted { color: var(--steel); font-size: 8.5pt; }
  .small { font-size: 8.3pt; color: var(--steel); }
  .opts { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; page-break-inside: avoid; }
  .opt { border: 1.5px solid var(--navy); border-radius: 8px; padding: 10px 12px; }
  .opt h3 { margin-top: 0; }
  .opt .price { font-size: 17pt; font-weight: 700; color: var(--navy); margin: 2px 0 6px; }
  .opt table td { font-size: 8.8pt; }
  ul, ol { margin: 4px 0 6px; padding-left: 18px; }
  li { margin-bottom: 2px; }
  .keep { page-break-inside: avoid; }
  .sign { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-top: 18px; page-break-inside: avoid; text-align: center; }
  .sign .space { height: 64px; }
  .sign .name { border-top: 1px solid #1f2933; padding-top: 4px; font-weight: 600; }
  .pb { page-break-before: always; }
  figure { margin: 0; page-break-inside: avoid; }
  figure img { display: block; width: 100%; border: 1px solid var(--line); border-radius: 4px; object-fit: cover; object-position: top; }
  figcaption { font-size: 7.8pt; color: var(--steel); margin-top: 2px; }
  .shots-main { display: grid; grid-template-columns: 3.3fr 1fr; gap: 8px; align-items: start; margin-bottom: 8px; }
  .shots-main figure:last-child img { max-height: 108mm; }
  .shots-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; align-items: start; margin-bottom: 8px; }
  .shots-2 img { max-height: 120mm; }
  .shots-1 { margin-bottom: 8px; }
  .shots-1 img { max-height: 125mm; object-fit: contain; }
  .shots-1.small img { max-height: 80mm; object-fit: cover; }
  .feats { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 10px; margin-top: 8px; }
  .feats img { max-height: 62mm; }
  .card { display: grid; grid-template-columns: 58mm 1fr; gap: 10px; border: 1px solid var(--line); border-radius: 8px; padding: 8px; margin-bottom: 8px; page-break-inside: avoid; }
  .card img { width: 100%; height: 38mm; object-fit: cover; object-position: top; border: 1px solid var(--line); border-radius: 4px; display: block; }
  .card h3 { margin: 0 0 2px; }
  .card p { margin: 0 0 4px; }
  .card ul { columns: 2; column-gap: 14px; margin: 0; font-size: 8.6pt; }
  .card .tot { text-align: right; font-weight: 700; color: var(--navy); margin-top: 4px; }
  .card.noimg { grid-template-columns: 1fr; }
  .mods { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  .mod { border: 1px solid var(--line); border-radius: 8px; padding: 7px 9px; page-break-inside: avoid; }
  .mod h4 { margin: 0 0 2px; color: var(--navy); font-size: 9.6pt; }
  .mod ul { font-size: 8.5pt; margin: 0; }
  .total-bar { display: flex; justify-content: space-between; background: var(--navy); color: #fff; font-weight: 700; padding: 6px 10px; border-radius: 6px; margin: 6px 0 4px; page-break-inside: avoid; }
  footer { margin-top: 14px; font-size: 8pt; color: var(--steel); text-align: center; }
`;

const img = (name) => `../screenshots/${name}.jpg`;
const fig = ([name, cap]) => `<figure><img src="${img(name)}" alt=""><figcaption>${esc(cap)}</figcaption></figure>`;

function htmlItemsTable(items, label) {
  return `<table>
  <tr><th>Kode</th><th>Item</th><th class="r">Harga (Rp)</th></tr>
${items.map((i) => `  <tr><td class="c">${i.code}</td><td>${esc(i.name)}</td><td class="r">${rp(i.price)}</td></tr>`).join("\n")}
  <tr class="sub"><td></td><td>Subtotal ${esc(label)}</td><td class="r">${rp(sum(items, (i) => i.price))}</td></tr>
</table>`;
}
function htmlItemsSummary(desc, items, label) {
  return `<p>${esc(desc)}</p>
<ul>${items.map((i) => `<li>${esc(i.name)}</li>`).join("")}</ul>
<div class="total-bar"><span>Subtotal ${esc(label)}</span><span>Rp ${rp(sum(items, (i) => i.price))}</span></div>`;
}

function htmlPageDetail(p, first) {
  const shots = p.layout === "main" ? `<div class="shots-main">${p.shots.map(fig).join("")}</div>`
    : p.layout === "2" ? `<div class="shots-2">${p.shots.map(fig).join("")}</div>`
    : `<div class="shots-1${p.small ? " small" : ""}">${p.shots.map(fig).join("")}</div>`;
  const feats = p.feats ? `<div class="feats">${p.feats.map(fig).join("")}</div>` : "";
  return `<div class="${first || p.samePage ? "" : "pb"}">
  <h3>${p.code}. ${esc(p.name)} <span class="muted">(${esc(p.count)})</span></h3>
  <p class="small">${esc(p.desc)}</p>
  ${shots}
  <table>
    <tr><th>Fitur</th><th class="r">Harga (Rp)</th></tr>
${p.features.map(([n, v]) => `    <tr><td>${esc(n)}</td><td class="r">${rp(v)}</td></tr>`).join("\n")}
    <tr class="sub"><td>Subtotal ${esc(p.name)}</td><td class="r">${rp(pageTotal(p))}</td></tr>
  </table>
  ${feats}
</div>`;
}
function htmlPageSummary(p) {
  return `<div class="card">
  <img src="${img(p.shots[0][0])}" alt="">
  <div>
    <h3>${p.code}. ${esc(p.name)} <span class="muted">(${esc(p.count)})</span></h3>
    <p>${esc(p.desc)}</p>
    <ul>${p.features.map(([n]) => `<li>${esc(n.replace(/ \(@ [^)]*\)/, ""))}</li>`).join("")}</ul>
    <div class="tot">Subtotal: Rp ${rp(pageTotal(p))}</div>
  </div>
</div>`;
}

function htmlAdmin(detail, AD, label = "Panel Admin") {
  if (detail) {
    return `<p>${esc(AD.desc)}</p>
<table>
  <tr><th>Kode</th><th>Modul &amp; fitur</th><th class="r">Harga (Rp)</th></tr>
${AD.modules.map((m) => `  <tr><td class="c">${m.code}</td><td><b>${esc(m.name)}</b><br><span class="small">${m.features.map(esc).join(" · ")}</span></td><td class="r">${rp(m.price)}</td></tr>`).join("\n")}
  <tr class="sub"><td></td><td>Subtotal ${label}</td><td class="r">${rp(adminTotal(AD))}</td></tr>
</table>`;
  }
  return `<p>${esc(AD.desc)}</p>
<div class="mods">
${AD.modules.map((m) => `  <div class="mod"><h4>${m.code}. ${esc(m.name)}</h4><ul>${m.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul></div>`).join("\n")}
</div>
<div class="total-bar"><span>Subtotal ${label}</span><span>Rp ${rp(adminTotal(AD))}</span></div>`;
}

function buildHtml(key) {
  const t = D.types[key];
  const tr = t.track;
  const { BE, AD, BT } = backendOf(tr);
  const r = recap(tr);
  const h = D.hosting[tr];
  let n = 0;
  const H2 = (title, pb = false) => `<h2${pb ? ' class="pb"' : ""}>${++n}. ${title}</h2>`;
  const parts = [];

  parts.push(`<header>
  <div><h1>PENAWARAN HARGA <span class="type">Tipe ${t.code}</span></h1><div class="sub">${esc(t.title)} — ${esc(t.subtitle)}</div></div>
  <div class="no">No. <b>${D.meta.number}-${key}</b><br>Tanggal: ${D.meta.date}<br>Berlaku s.d.: ${D.meta.validUntil}</div>
</header>
<div class="meta">
  <div class="box"><div class="lbl">Kepada</div><b>${esc(D.meta.client.name)}</b><br>${esc(D.meta.client.address)}</div>
  <div class="box"><div class="lbl">Dari</div><b>${esc(D.meta.from.name)}</b><br>${esc(D.meta.from.contact)}</div>
</div>
<div class="note">${D.intro[tr]} Harga dalam Rupiah, <b>belum termasuk pajak</b>.</div>`);

  // Tech stack
  parts.push(`${H2("Tech Stack")}
<table>
  <tr><th>Lapisan</th><th>Teknologi</th><th>Manfaat untuk klien</th></tr>
${D.techStack[tr].map(([l, tech, why]) => `  <tr><td class="layer">${l}</td><td>${tech}</td><td class="small">${why}</td></tr>`).join("\n")}
</table>
<p class="small">${D.techStack.note}</p>`);

  // Fondasi
  parts.push(`<div class="keep">${H2(esc(foundationOf(tr).title))}
${t.detail ? htmlItemsTable(foundationOf(tr).items, "Fondasi") : htmlItemsSummary("Persiapan, desain, dan komponen yang dipakai bersama oleh semua halaman.", foundationOf(tr).items, "Fondasi")}</div>`);

  // Halaman
  if (t.detail) {
    parts.push(`${H2("Per Halaman &amp; Fitur", true)}
<p class="muted">Setiap halaman disertai tangkapan layar dari website yang sudah berjalan (versi demo dengan data contoh, tampilan desktop 1280 px kecuali disebut lain).${hasAdmin(tr) ? ` Pada Tipe ${tr}, tampilan & fitur publik sama; isinya dikelola dari panel admin.` : ""}</p>
${pagesOf(tr).map((p, i) => htmlPageDetail(p, i === 0)).join("\n")}
<table><tr class="grand"><td>Subtotal Seluruh Halaman (${rangeOf(tr)})</td><td class="r">${rp(pagesTotal(tr))}</td></tr></table>`);
  } else {
    parts.push(`${H2("Halaman &amp; Fitur Website")}
<p class="muted">Gambar diambil dari website yang sudah berjalan (versi demo dengan data contoh).${hasAdmin(tr) ? ` Pada Tipe ${tr}, tampilan & fitur publik sama; isinya dikelola dari panel admin.` : ""}</p>
${pagesOf(tr).map(htmlPageSummary).join("\n")}
<div class="total-bar"><span>Subtotal Seluruh Halaman (${rangeOf(tr)})</span><span>Rp ${rp(pagesTotal(tr))}</span></div>`);
  }

  // Teknis
  parts.push(`<div class="keep">${H2(esc(technicalOf(tr).title), t.detail)}
${t.detail ? htmlItemsTable(technicalOf(tr).items, "Teknis") : htmlItemsSummary(technicalOf(tr).desc, technicalOf(tr).items, "Teknis")}</div>`);

  if (hasAdmin(tr)) {
    parts.push(`<div class="keep">${H2(esc(BE.title))}
${t.detail ? `<p>${esc(BE.desc)}</p>` + htmlItemsTable(BE.items, "Backend") : htmlItemsSummary(BE.desc, BE.items, "Backend")}</div>`);
    parts.push(`${H2(esc(AD.title), true)}
${htmlAdmin(t.detail, AD)}`);
    parts.push(`<div class="keep">${H2(esc(BT.title))}
${t.detail ? htmlItemsTable(BT.items, "Keamanan & Operasional") : htmlItemsSummary(BT.desc, BT.items, "Keamanan & Operasional")}</div>`);
  }

  if (tr === "E") {
    extrasE.forEach((X, i) => {
      if (X.kind === "modules") parts.push(`${H2(esc(X.data.title), true)}\n${htmlAdmin(t.detail, X.data, "Toko Online")}`);
      else parts.push(`<div class="keep">${H2(esc(X.data.title))}\n${t.detail ? `<p>${esc(X.data.desc)}</p>` + htmlItemsTable(X.data.items, X.short) : htmlItemsSummary(X.data.desc, X.data.items, X.short)}</div>`);
    });
  }

  // Rekap
  parts.push(`<div class="keep">${H2("Rekap Biaya Pengembangan", true)}
<table>
  <tr><th>Komponen</th><th class="r">Harga (Rp)</th></tr>
${r.rows.map(([l, v]) => `  <tr><td>${l}</td><td class="r">${rp(v)}</td></tr>`).join("\n")}
  <tr class="sub"><td>Subtotal pengembangan</td><td class="r">${rp(r.subtotal)}</td></tr>
  <tr><td>Diskon paket</td><td class="r">(${rp(D.discount[tr])})</td></tr>
  <tr class="grand"><td>Harga pengembangan</td><td class="r">${rp(r.price)}</td></tr>
</table></div>`);

  parts.push(`<div class="keep">${H2("Pilihan Paket")}
<div class="opts">
  <div class="opt">
    <h3>Opsi 1 — Exclude Hosting</h3>
    <div class="price">Rp ${rp(r.price)}</div>
    <table><tr><td>Pengembangan website lengkap</td><td class="r">${rp(r.price)}</td></tr></table>
    <ul class="muted">${h.exclude.map((x) => `<li>${x}</li>`).join("")}</ul>
  </div>
  <div class="opt">
    <h3>Opsi 2 — Include ${(tr === "B" || tr === "E") ? "Server" : "Hosting"} (tahun pertama)</h3>
    <div class="price">Rp ${rp(r.includeTotal)}</div>
    <table>
      <tr><td>Pengembangan website lengkap</td><td class="r">${rp(r.price)}</td></tr>
${h.include.map(([l, v]) => `      <tr><td>${l}</td><td class="r">${rp(v)}</td></tr>`).join("\n")}
    </table>
    <ul class="muted">${h.includeNotes.map((x) => `<li>${x}</li>`).join("")}</ul>
  </div>
</div></div>`);

  parts.push(`<div class="keep">${H2("Layanan Tambahan (opsional)")}
<table>
  <tr><th>Item</th><th class="r">Harga (Rp)</th></tr>
${D.addons[tr].map(([l, v]) => `  <tr><td>${esc(l)}</td><td class="r">${esc(v)}</td></tr>`).join("\n")}
</table></div>`);

  parts.push(`<div class="keep">${H2("Tidak Termasuk")}
<ul>${D.exclusions[tr].map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`);

  parts.push(`<div class="keep">${H2("Syarat &amp; Ketentuan")}
<ol>${D.terms[tr].map((x) => `<li>${x}</li>`).join("")}</ol>
<div class="sign">
  <div>Disetujui oleh,<div class="space"></div><div class="name">${esc(D.meta.client.name)}</div><div class="muted">Nama &amp; jabatan: ____________________</div></div>
  <div>Hormat kami,<div class="space"></div><div class="name">${esc(D.meta.from.name)}</div><div class="muted">&nbsp;</div></div>
</div></div>
<footer>${D.meta.number}-${key} · Penawaran Tipe ${t.code} · ${esc(t.title)} — ${esc(D.meta.client.name)}</footer>`);

  return `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<title>Penawaran Harga ${D.meta.number}-${key}</title>
<style>${CSS}</style>
</head>
<body>
${parts.join("\n\n")}
</body>
</html>
`;
}

// ---------- Markdown ----------
function buildMd(key) {
  const t = D.types[key];
  const tr = t.track;
  const { BE, AD, BT } = backendOf(tr);
  const r = recap(tr);
  const h = D.hosting[tr];
  let n = 0;
  const H2 = (title) => `## ${++n}. ${title}`;
  const L = [];
  const itemsDetail = (items, label) => [
    "| Kode | Item | Harga |", "|---|---|---:|",
    ...items.map((i) => `| ${i.code} | ${i.name} | ${rp(i.price)} |`),
    `| | **Subtotal ${label}** | **${rp(sum(items, (i) => i.price))}** |`,
  ];
  const itemsSummary = (desc, items, label) => [
    desc, "", ...items.map((i) => `- ${i.name}`), "", `**Subtotal ${label}: Rp ${rp(sum(items, (i) => i.price))}**`,
  ];

  L.push(`# Penawaran Harga — Tipe ${t.code}: ${t.title}`, "", `> ${t.subtitle}`, "",
    "| | |", "|---|---|",
    `| **No. Penawaran** | ${D.meta.number}-${key} |`,
    `| **Tanggal** | ${D.meta.date} |`,
    `| **Berlaku sampai** | ${D.meta.validUntil} (30 hari) |`,
    `| **Kepada** | ${D.meta.client.name} — ${D.meta.client.address} |`,
    `| **Dari** | ${D.meta.from.name} · ${D.meta.from.contact} |`,
    "", `> ${md(D.intro[tr])} Harga dalam Rupiah, **belum termasuk pajak**.`, "", "---", "");

  L.push(H2("Tech Stack"), "", "| Lapisan | Teknologi | Manfaat untuk klien |", "|---|---|---|",
    ...D.techStack[tr].map(([l, tech, why]) => `| **${l}** | ${md(tech)} | ${md(why)} |`), "", `_${D.techStack.note}_`, "");

  L.push(H2(foundationOf(tr).title), "", ...(t.detail ? itemsDetail(foundationOf(tr).items, "Fondasi")
    : itemsSummary("Persiapan, desain, dan komponen yang dipakai bersama oleh semua halaman.", foundationOf(tr).items, "Fondasi")), "");

  L.push(H2(t.detail ? "Per Halaman & Fitur" : "Halaman & Fitur Website"), "");
  for (const p of pagesOf(tr)) {
    L.push(`### ${p.code}. ${p.name} (${p.count})`, "", p.desc, "");
    if (t.detail) {
      L.push([...p.shots, ...(p.feats ?? [])].map(([s, c]) => `![${c}](screenshots/${s}.jpg)`).join(" "), "",
        "| Fitur | Harga |", "|---|---:|", ...p.features.map(([f, v]) => `| ${f} | ${rp(v)} |`),
        `| **Subtotal** | **${rp(pageTotal(p))}** |`, "");
    } else {
      L.push(`![${p.shots[0][1]}](screenshots/${p.shots[0][0]}.jpg)`, "",
        ...p.features.map(([f]) => `- ${f.replace(/ \(@ [^)]*\)/, "")}`), "", `**Subtotal: Rp ${rp(pageTotal(p))}**`, "");
    }
  }
  L.push(`**Subtotal Seluruh Halaman (${rangeOf(tr)}): Rp ${rp(pagesTotal(tr))}**`, "");

  L.push(H2(technicalOf(tr).title), "", ...(t.detail ? itemsDetail(technicalOf(tr).items, "Teknis")
    : itemsSummary(technicalOf(tr).desc, technicalOf(tr).items, "Teknis")), "");

  if (hasAdmin(tr)) {
    L.push(H2(BE.title), "", ...(t.detail ? [BE.desc, "", ...itemsDetail(BE.items, "Backend")]
      : itemsSummary(BE.desc, BE.items, "Backend")), "");
    L.push(H2(AD.title), "", AD.desc, "");
    if (t.detail) {
      L.push("| Kode | Modul & fitur | Harga |", "|---|---|---:|",
        ...AD.modules.map((m) => `| ${m.code} | **${m.name}** — ${m.features.join(" · ")} | ${rp(m.price)} |`),
        `| | **Subtotal Panel Admin** | **${rp(adminTotal(AD))}** |`, "");
    } else {
      for (const m of AD.modules) L.push(`**${m.code}. ${m.name}**`, ...m.features.map((f) => `- ${f}`), "");
      L.push(`**Subtotal Panel Admin: Rp ${rp(adminTotal(AD))}**`, "");
    }
    L.push(H2(BT.title), "", ...(t.detail ? itemsDetail(BT.items, "Keamanan & Operasional")
      : itemsSummary(BT.desc, BT.items, "Keamanan & Operasional")), "");
  }

  if (tr === "E") {
    for (const X of extrasE) {
      L.push(H2(X.data.title), "", X.data.desc, "");
      if (X.kind === "modules") {
        if (t.detail) {
          L.push("| Kode | Modul & fitur | Harga |", "|---|---|---:|",
            ...X.data.modules.map((m) => `| ${m.code} | **${m.name}** — ${m.features.join(" · ")} | ${rp(m.price)} |`),
            `| | **Subtotal ${X.short ?? "Toko Online"}** | **${rp(extrasTotal(X))}** |`, "");
        } else {
          for (const m of X.data.modules) L.push(`**${m.code}. ${m.name}**`, ...m.features.map((f) => `- ${f}`), "");
          L.push(`**Subtotal Toko Online: Rp ${rp(extrasTotal(X))}**`, "");
        }
      } else {
        L.push(...(t.detail ? itemsDetail(X.data.items, X.short) : [...X.data.items.map((i) => `- ${i.name}`), "", `**Subtotal ${X.short}: Rp ${rp(extrasTotal(X))}**`]), "");
      }
    }
  }

  L.push("---", "", H2("Rekap Biaya Pengembangan"), "", "| Komponen | Harga |", "|---|---:|",
    ...r.rows.map(([l, v]) => `| ${l} | ${rp(v)} |`),
    `| **Subtotal pengembangan** | **${rp(r.subtotal)}** |`,
    `| Diskon paket | (${rp(D.discount[tr])}) |`,
    `| **Harga pengembangan** | **${rp(r.price)}** |`, "");

  L.push(H2("Pilihan Paket"), "", `### Opsi 1 — Exclude Hosting: **Rp ${rp(r.price)}**`, "", ...h.exclude.map((x) => `- ${md(x)}`), "",
    `### Opsi 2 — Include ${(tr === "B" || tr === "E") ? "Server" : "Hosting"} (tahun pertama): **Rp ${rp(r.includeTotal)}**`, "",
    "| Item | Harga |", "|---|---:|", `| Pengembangan website lengkap | ${rp(r.price)} |`,
    ...h.include.map(([l, v]) => `| ${md(l)} | ${rp(v)} |`), `| **Total** | **${rp(r.includeTotal)}** |`, "",
    ...h.includeNotes.map((x) => `- ${md(x)}`), "");

  L.push(H2("Layanan Tambahan (opsional)"), "", "| Item | Harga |", "|---|---:|", ...D.addons[tr].map(([l, v]) => `| ${l} | ${v} |`), "");
  L.push(H2("Tidak Termasuk"), "", ...D.exclusions[tr].map((x) => `- ${x}`), "");
  L.push(H2("Syarat & Ketentuan"), "", ...D.terms[tr].map((x, i) => `${i + 1}. ${md(x)}`), "");
  L.push("---", "", "**Persetujuan**", "", "| Disetujui oleh (Klien) | Hormat kami |", "|---|---|",
    `| <br><br><br>( ______________________ )<br>${D.meta.client.name} | <br><br><br>( ${D.meta.from.name} )<br>&nbsp; |`, "");

  L.push("---", "", "## Lampiran Internal — Catatan untuk Bahri (jangan dikirim ke klien)", "",
    "> Bagian ini **tidak** ada di PDF. Hapus sebelum mengirim file MD ke klien.", "",
    "- **File ini dihasilkan otomatis** dari `quotation/src/data.mjs`. Jangan edit MD/HTML langsung — ubah data, lalu jalankan `powershell -File quotation/src/build-pdf.ps1` (MD + HTML + PDF semua tipe ikut diperbarui).",
    "- **Dasar assessment halaman:** project `projects/001-inti-niaga-baja` per 2026-10-24 — 12 template, 49 halaman, 28 produk / 79 varian, 7 kategori, 4 artikel.",
    ...(tr === "E" ? [
      "- **Belum dibangun.** Tipe E = Tipe B (Laravel + Filament, VPS) + toko online + digital marketing + SMO. Waktu kerja di atas (± 14–16 minggu) adalah usulan; belum diuji. Harga marketing/SMO adalah **usulan harga Bahri** (bukan data pasar terverifikasi) — sesuaikan dengan tarif nyata dan kemampuan eksekusi (konten, iklan) sebelum dikirim.",
      "- **Saran payment gateway (dicek 2026-10-26 di halaman resmi, harga bisa berubah):** **Midtrans** paling ringan untuk mulai — tanpa biaya setup/bulanan, bayar per transaksi sukses (VA Rp 4.000; QRIS 0,7%; GoPay 2%; kartu 2,9% + Rp 2.000; PPN tidak termasuk kecuali QRIS/GoPay/ShopeePay), **akun sandbox gratis otomatis saat daftar** dengan simulator (kartu uji, QRIS, VA, minimarket). Pustaka PHP resmi tersedia. Alternatif: **Duitku** (sandbox terpisah `sandbox.duitku.com`; VA Rp 1.500–5.000 tergantung bank, QRIS ShopeePay 0,7%) dan **Xendit** (tanpa biaya setup/bulanan; VA Rp 4.000, kartu 2,9% + Rp 2.000; mode uji tidak sempat diverifikasi dari dokumen resmi).",
      "- **Yang BELUM terverifikasi:** syarat dokumen/KYC & lama aktivasi akun produksi tiap penyedia; domain persis Snap.js untuk CSP (umumnya `app.sandbox.midtrans.com` / `app.midtrans.com` — cek di dokumentasi saat implementasi); apakah kategori bisnis besi/bangunan dikenai tarif khusus. Jangan menjanjikan tanggal aktivasi ke klien.",
      "- **Catatan domain toko besi:** harga besi berubah harian dan pesanan sering partai besar dengan truk/penentuan ongkir manual. Checkout online paling cocok untuk **eceran/aksesoris/pesanan kecil**; partai besar tetap lewat WhatsApp/Daftar Penawaran (sudah dijelaskan di intro). Pertimbangkan kunci harga + masa berlaku pembayaran singkat.",
      "- **Keamanan:** gunakan alur Snap/redirect agar data kartu tidak menyentuh server; verifikasi signature webhook; idempotensi; jangan simpan kunci server di repo. Mode sandbox: jangan membayar dengan uang asli (peringatan dokumentasi Midtrans: referensi QRIS/VA sandbox bisa cocok dengan akun nyata).",
      "- **Sumber:** https://midtrans.com/pricing · https://docs.midtrans.com/docs/testing-payment-on-sandbox · https://docs.duitku.com/api/en/ · https://duitku.com/?p=722 · https://help.xendit.co/hc/en-us/articles/360039086452-What-are-the-pricing-for-Xendit-products",
    ] : tr === "S" ? [
      "- **Cakupan:** Tipe S = versi paling hemat dari website statis yang sudah jadi (49 halaman). Hanya 16 halaman (7 template: Beranda, Katalog, Detail Produk × 10, Tentang, Kontak, Privasi, 404). Fitur yang dibuang tercantum di Tidak Termasuk; pengerjaan sebenarnya sebagian besar pemangkasan data/halaman dari kode yang sudah ada, jadi margin masih sehat. Screenshot diambil dari versi lengkap (diberi catatan di intro).",
      "- **Harga hosting/domain** di Opsi 2 sama dengan Tipe A (perkiraan); cek harga provider terkini sebelum kirim.",
    ] : tr === "B" ? [
      "- **Panel admin belum dibangun.** Ruang lingkup mengikuti prompt asli (`notes/1-capture/prompts/001-inti-niaga-baja-company-profile.md`, `<admin_cms>`) dan roadmap evolusi Fase B. Estimasi roadmap: 8–10 sesi kerja. Versi Laravel/Filament dipastikan dari dokumentasi resmi saat mulai; fitur yang ternyata berbayar (mis. 2FA) tidak dijanjikan.",
      "- **Harga VPS** di Opsi 2 perkiraan (VPS lokal 2 vCPU/4 GB ± Rp 200–300 rb/bulan); cek harga provider terkini sebelum kirim.",
    ] : tr === "C" ? [
      "- **Panel admin belum dibangun.** Tipe C = PHP 8 + MySQL tanpa framework berat supaya jalan di shared hosting murah; ruang lingkup = versi ringkas `<admin_cms>` di prompt asli. Risiko: keamanan ditangani manual (PDO, CSRF, password_hash, HTML Purifier) → wajib tes keamanan X1. Alternatif bila mau framework: Laravel juga bisa jalan di shared hosting (tanpa Redis/queue worker).",
      "- **Harga hosting/domain** di Opsi 2 perkiraan (shared hosting PHP+MySQL ± Rp 50–100 rb/bulan); cek harga provider terkini sebelum kirim.",
    ] : [
      "- **Harga hosting/domain** di Opsi 2 perkiraan; cek harga provider terkini (Niagahoster, Rumahweb, Domainesia, dll.) sebelum kirim.",
    ]),
    "- **Isian yang masih kosong:** No. WhatsApp & email pengirim; nama penanda tangan klien.",
    "- **Screenshot:** dibuat ulang dengan `powershell -File quotation/src/capture-screenshots.ps1` (dev server harus jalan).", "");
  return L.join("\n");
}

const base = D.meta.number.replace(/\//g, "-");
for (const key of Object.keys(D.types)) {
  writeFileSync(join(root, `${base}-${key}.md`), buildMd(key));
  writeFileSync(join(buildDir, `${base}-${key}.html`), buildHtml(key));
  const r = recap(D.types[key].track);
  console.log(`${key}: subtotal ${rp(r.subtotal)} | harga ${rp(r.price)} | include ${rp(r.includeTotal)}`);
}
