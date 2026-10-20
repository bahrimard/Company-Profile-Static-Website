// Kalkulator berat teoritis. Semua perhitungan di browser (tanpa server). Masukan divalidasi di lib/weights.js.
import { calcWeight } from "../../lib/weights.js";
import { formatDecimal } from "../../lib/format.js";
import { buildWaUrl, fillTemplate } from "../../lib/wa.js";

const $ = (s, r = document) => r.querySelector(s);
const kg = (n) => `${formatDecimal(n, 2)} kg`;

const DESCRIBE = {
  bar: (v) => `Besi beton D${v.d} mm × ${v.length} m × ${v.qty} batang`,
  hollow: (v) => `Hollow ${v.a} × ${v.b} × ${v.t} mm × ${v.length} m × ${v.qty} batang`,
  pipe: (v) => `Pipa Ø${v.od} × ${v.t} mm × ${v.length} m × ${v.qty} batang`,
  plate: (v) => `Plat tebal ${v.t} mm, ${v.w} × ${v.l} m × ${v.qty} lembar`,
};
const UNIT = { bar: "batang", hollow: "batang", pipe: "batang", plate: "lembar" };

export function init() {
  const form = $("[data-calc]");
  const shapeSel = $("[data-calc-shape]", form);
  const groups = [...form.querySelectorAll("[data-shape-group]")];
  const result = $("[data-calc-result]");
  const errorEl = $("[data-calc-error]");
  const wa = $("[data-calc-wa]");
  const { waNumber, waTemplate } = form.dataset;

  function showGroup() {
    for (const g of groups) {
      const on = g.dataset.shapeGroup === shapeSel.value;
      g.hidden = !on;
      for (const i of g.querySelectorAll("input")) i.disabled = !on;
    }
  }

  function values() {
    const out = {};
    for (const i of form.querySelectorAll("input:not(:disabled)")) out[i.name] = i.value.trim();
    return out;
  }

  function compute() {
    const shape = shapeSel.value;
    const v = values();
    const r = calcWeight(shape, v);
    errorEl.hidden = r.ok;
    result.hidden = !r.ok;
    if (!r.ok) { errorEl.textContent = r.error; wa.removeAttribute("href"); return; }
    const unit = UNIT[shape];
    $("[data-r-piece]", result).textContent = `${kg(r.kgPerPiece)} per ${unit}`;
    $("[data-r-total]", result).textContent = kg(r.total);
    $("[data-r-ton]", result).textContent = `${formatDecimal(r.total / 1000, 3)} ton`;
    const desc = `${DESCRIBE[shape](v)} (± ${kg(r.total)} teoritis)`;
    wa.href = buildWaUrl(waNumber, fillTemplate(waTemplate, { hitungan: desc })) ?? "#";
  }

  shapeSel.addEventListener("change", () => { showGroup(); compute(); });
  form.addEventListener("input", compute);
  form.addEventListener("submit", (e) => { e.preventDefault(); compute(); });
  form.hidden = false;
  const fallback = document.querySelector("[data-calc-nojs]");
  if (fallback) fallback.hidden = true;
  showGroup();
  compute();
}
