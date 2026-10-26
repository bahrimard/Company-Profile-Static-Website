// Membuat sprite ilustrasi produk baja (kebutuhan prototyping) -> shared/ill.svg
// Teknik: profil penampang di-"extrude" dengan menumpuk salinan bergeser (belakang gelap -> depan terang).
// Jalankan (Node di Docker): docker run --rm -v "<folder project>:/p" -w /p/mockups node:24-bookworm-slim node build-ill.mjs
// Lalu rasterisasi untuk situs: docker compose run --rm app npm run illustrations
import { writeFileSync, mkdirSync } from "node:fs";

const mix = (a, b, t) => {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [r1, g1, b1] = p(a), [r2, g2, b2] = p(b);
  const h = (n) => Math.round(n).toString(16).padStart(2, "0");
  return `#${h(r1 + (r2 - r1) * t)}${h(g1 + (g2 - g1) * t)}${h(b1 + (b2 - b1) * t)}`;
};

const STEEL = { back: "#4b5d75", mid: "#8394ab", front: "#e7edf4", edge: "#8795a9" };
const RED = { back: "#7a2410", mid: "#c14420", front: "#f0663a", edge: "#a03418" };

// Profil: front = path (evenodd) di koordinat lokal; at = posisi muka depan; vec = arah extrude
const defs = [];
function extrude({ front, at, vec, steps = 110, pal = STEEL, rule = "evenodd" }) {
  const sid = "s" + defs.length;
  defs.push(`<path id="${sid}" d="${front}" fill-rule="${rule}"/>`);
  const out = [];
  for (let i = steps; i >= 0; i--) {
    const t = i / steps; // 1 = paling belakang
    const dx = at[0] + vec[0] * t, dy = at[1] + vec[1] * t;
    const fill = i === 0 ? pal.front : mix(pal.mid, pal.back, t);
    const stroke = i === 0 ? pal.edge : "none";
    out.push(`<use href="#${sid}" x="${dx.toFixed(1)}" y="${dy.toFixed(1)}" fill="${fill}"${i === 0 ? ` stroke="${stroke}" stroke-width="1.2"` : ""}/>`);
  }
  return out.join("");
}

const V = [172, -72];
const shapes = {
  // Baja profil WF / H-Beam
  wf: extrude({ front: "M0 0H100V14H57V96H100V110H0V96H43V14H0Z", at: [78, 148], vec: V }),
  // Besi hollow kotak
  hollow: extrude({ front: "M0 0H96V96H0ZM14 14V82H82V14Z", at: [72, 138], vec: V }),
  // Pipa bulat
  pipe: extrude({ front: "M0 48a48 48 0 1 0 96 0a48 48 0 1 0-96 0ZM13 48a35 35 0 1 0 70 0a35 35 0 1 0-70 0Z", at: [72, 138], vec: V }),
  // Kanal C baja ringan
  cchannel: extrude({ front: "M0 0H52V16H44V9H9V81H44V74H52V90H0Z", at: [84, 150], vec: [176, -74] }),
  // Atap spandek (profil gelombang trapesium)
  roof: (() => {
    const pitch = 56, n = 3, top = [];
    for (let k = 0; k < n; k++) {
      const x = k * pitch;
      top.push([x, 34], [x + 10, 34], [x + 20, 0], [x + 36, 0], [x + 46, 34]);
    }
    top.push([n * pitch - 10, 34]);
    const pts = [...top, ...[...top].reverse().map(([x, y]) => [x, y + 5])];
    const d = "M" + pts.map(([x, y]) => `${x} ${y}`).join("L") + "Z";
    return extrude({ front: d, at: [54, 168], vec: [150, -66], pal: RED, steps: 170, rule: "nonzero" });
  })(),
  // Bundel besi beton ulir
  rebar: (() => {
    const bars = [[70, 214, 318, 100], [88, 236, 336, 122], [52, 236, 300, 122], [70, 258, 318, 144]];
    return bars.map(([x1, y1, x2, y2]) =>
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#4b5d75" stroke-width="20" stroke-linecap="round"/>` +
      `<line x1="${x1}" y1="${y1 - 3}" x2="${x2}" y2="${y2 - 3}" stroke="#cdd7e3" stroke-width="9" stroke-linecap="round"/>` +
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#5f7189" stroke-width="20" stroke-dasharray="2 9" opacity=".55"/>`
    ).join("");
  })(),
  // Baut / aksesoris
  bolt: (() => {
    const shaft = extrude({ front: "M0 14a14 14 0 1 0 28 0a14 14 0 1 0-28 0Z", at: [88, 132], vec: [170, -70], steps: 90 });
    const head = extrude({ front: "M20 0H60L80 34L60 68H20L0 34Z", at: [62, 112], vec: [28, -12], steps: 24 });
    return shaft + head;
  })(),
};

const sym = Object.entries(shapes)
  .map(([id, body]) => `<symbol id="${id}" viewBox="0 0 400 300"><ellipse cx="200" cy="268" rx="150" ry="9" fill="#0f172a" opacity=".10"/>${body}</symbol>`)
  .join("\n");

mkdirSync("shared", { recursive: true });
const out = `<svg xmlns="http://www.w3.org/2000/svg">\n<defs>${defs.join("")}</defs>\n${sym}\n</svg>\n`;
writeFileSync("shared/ill.svg", out);
console.log("shared/ill.svg", Object.keys(shapes).join(", "));
