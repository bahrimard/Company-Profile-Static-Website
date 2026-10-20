// Rotasi nomor WhatsApp (round-robin). Fitur disiapkan tetapi NONAKTIF: mode awal = "primary" (nomor utama saja).
import { normalizeWaNumber } from "./wa.js";

/**
 * Pilih nomor berikutnya.
 * @param {{mode:string, primary:string, pool:Array<string|{number:string}>, counter:number}} o
 * @returns {{number:string, nextCounter:number}} nomor ter-normalisasi
 */
export function pickNumber({ mode, primary, pool = [], counter = 0 }) {
  const main = normalizeWaNumber(primary);
  if (mode !== "round-robin") return { number: main, nextCounter: counter };
  const numbers = [main, ...pool.map((p) => normalizeWaNumber(typeof p === "string" ? p : p?.number))].filter(Boolean);
  const unique = [...new Set(numbers)];
  if (unique.length <= 1) return { number: main, nextCounter: counter };
  const c = Number.isInteger(counter) && counter >= 0 ? counter : 0;
  return { number: unique[c % unique.length], nextCounter: (c + 1) % unique.length };
}
