// Cek Area Pengiriman: pilih kecamatan atau ketik nama daerah. Jawaban berupa teks yang sudah dirender server (data dari serviceAreas.json).
import { findArea } from "../../lib/area.js";
import { buildWaUrl, fillTemplate } from "../../lib/wa.js";

export function init() {
  const root = document.querySelector("[data-area-check]");
  const select = root.querySelector("[data-area-select]");
  const other = root.querySelector("[data-area-other]");
  const otherInput = other.querySelector("input");
  const inEl = root.querySelector("[data-area-in]");
  const outEl = root.querySelector("[data-area-out]");
  const { waNumber, waTemplate } = root.dataset;

  const regions = [];
  for (const o of select.options) {
    if (!o.dataset.regency) continue;
    let r = regions.find((x) => x.regency === o.dataset.regency);
    if (!r) regions.push((r = { regency: o.dataset.regency, districts: [] }));
    r.districts.push(o.value);
  }

  function update() {
    const isOther = select.value === "__lain";
    other.hidden = !isOther;
    const name = isOther ? otherInput.value.trim() : select.value;
    inEl.hidden = true;
    outEl.hidden = true;
    if (!name) return;
    const r = findArea(name, regions);
    const box = r.inArea ? inEl : outEl;
    for (const el of box.querySelectorAll("[data-area-name]")) el.textContent = r.district;
    for (const el of box.querySelectorAll("[data-area-regency]")) el.textContent = r.regency;
    const wa = box.querySelector("[data-area-wa]");
    wa.href = buildWaUrl(waNumber, fillTemplate(waTemplate, { daerah: r.district })) ?? "#";
    box.hidden = false;
  }

  select.addEventListener("change", update);
  otherInput.addEventListener("input", update);
  root.addEventListener("submit", (e) => e.preventDefault());
  root.hidden = false;
  update();
}
