// Cek area layanan pengiriman: pencocokan nama kecamatan terhadap data serviceAreas (tanpa DOM).
import { normalize } from "./catalog-filter.js";

/** @returns {{inArea:boolean, district:string, regency:string}} */
export function findArea(name, regions) {
  const n = normalize(name);
  if (n) {
    for (const r of regions) {
      for (const d of r.districts) if (normalize(d) === n) return { inArea: true, district: d, regency: r.regency };
    }
  }
  return { inArea: false, district: String(name ?? "").slice(0, 60), regency: "" };
}
