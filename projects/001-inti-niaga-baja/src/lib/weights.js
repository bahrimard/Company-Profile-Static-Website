// Kalkulator berat teoritis baja. Fungsi murni (build + browser). Massa jenis baja 7,85 g/cm³.
// Hasil hanya PERKIRAAN teoritis; berat nyata bergantung toleransi pabrik.

export const STEEL_DENSITY = 7.85; // kg per dm³ = g/cm³

const LIMITS = {
  bar: { d: [6, 50] },
  rect: { a: [10, 300], b: [10, 300], t: [0.5, 20] },
  pipe: { od: [10, 500], t: [0.5, 30] },
  plate: { t: [0.5, 100], w: [0.1, 3], l: [0.1, 12] },
  common: { length: [0.1, 24], qty: [1, 100000] },
};

const num = (v) => (typeof v === "number" ? v : typeof v === "string" && v.trim() !== "" ? Number(v.trim().replace(",", ".")) : NaN);
const inRange = (v, [min, max]) => Number.isFinite(v) && v >= min && v <= max;

/** @returns {{ok:true, kgPerM:number, kgPerPiece:number, total:number, pieces:number} | {ok:false, error:string}} */
function finish(kgPerM, length, qty) {
  const kgPerPiece = kgPerM * length;
  return { ok: true, kgPerM, kgPerPiece, total: kgPerPiece * qty, pieces: qty };
}

const fail = (error) => ({ ok: false, error });

/** Besi beton (polos/ulir): kg/m = 0,00617 × d² */
export function barWeight(input) {
  const d = num(input.d), length = num(input.length), qty = num(input.qty);
  if (!inRange(d, LIMITS.bar.d)) return fail(`Diameter harus antara ${LIMITS.bar.d[0]} dan ${LIMITS.bar.d[1]} mm.`);
  if (!inRange(length, LIMITS.common.length)) return fail("Panjang harus antara 0,1 dan 24 m.");
  if (!Number.isInteger(qty) || !inRange(qty, LIMITS.common.qty)) return fail("Jumlah batang harus bilangan bulat 1–100.000.");
  return finish(0.00617 * d * d, length, qty);
}

/** Hollow persegi / persegi panjang: kg/m = (2(a+b) − 4t) × t × 7,85 / 1000 */
export function hollowWeight(input) {
  const a = num(input.a), b = num(input.b), t = num(input.t), length = num(input.length), qty = num(input.qty);
  if (!inRange(a, LIMITS.rect.a) || !inRange(b, LIMITS.rect.b)) return fail("Sisi hollow harus antara 10 dan 300 mm.");
  if (!inRange(t, LIMITS.rect.t)) return fail("Tebal harus antara 0,5 dan 20 mm.");
  if (t >= Math.min(a, b) / 2) return fail("Tebal terlalu besar untuk ukuran sisi tersebut.");
  if (!inRange(length, LIMITS.common.length)) return fail("Panjang harus antara 0,1 dan 24 m.");
  if (!Number.isInteger(qty) || !inRange(qty, LIMITS.common.qty)) return fail("Jumlah batang harus bilangan bulat 1–100.000.");
  return finish(((2 * (a + b) - 4 * t) * t * STEEL_DENSITY) / 1000, length, qty);
}

/** Pipa bulat: kg/m = π × (OD − t) × t × 7,85 / 1000 */
export function pipeWeight(input) {
  const od = num(input.od), t = num(input.t), length = num(input.length), qty = num(input.qty);
  if (!inRange(od, LIMITS.pipe.od)) return fail("Diameter luar harus antara 10 dan 500 mm.");
  if (!inRange(t, LIMITS.pipe.t)) return fail("Tebal harus antara 0,5 dan 30 mm.");
  if (t >= od / 2) return fail("Tebal terlalu besar untuk diameter tersebut.");
  if (!inRange(length, LIMITS.common.length)) return fail("Panjang harus antara 0,1 dan 24 m.");
  if (!Number.isInteger(qty) || !inRange(qty, LIMITS.common.qty)) return fail("Jumlah batang harus bilangan bulat 1–100.000.");
  return finish((Math.PI * (od - t) * t * STEEL_DENSITY) / 1000, length, qty);
}

/** Plat/lembaran: kg = t(mm) × lebar(m) × panjang(m) × 7,85. Dilaporkan per lembar (kgPerM = berat per meter panjang). */
export function plateWeight(input) {
  const t = num(input.t), w = num(input.w), l = num(input.l), qty = num(input.qty);
  if (!inRange(t, LIMITS.plate.t)) return fail("Tebal harus antara 0,5 dan 100 mm.");
  if (!inRange(w, LIMITS.plate.w)) return fail("Lebar harus antara 0,1 dan 3 m.");
  if (!inRange(l, LIMITS.plate.l)) return fail("Panjang harus antara 0,1 dan 12 m.");
  if (!Number.isInteger(qty) || !inRange(qty, LIMITS.common.qty)) return fail("Jumlah lembar harus bilangan bulat 1–100.000.");
  const kgPerPiece = t * w * l * STEEL_DENSITY;
  return { ok: true, kgPerM: t * w * STEEL_DENSITY, kgPerPiece, total: kgPerPiece * qty, pieces: qty };
}

export const SHAPES = { bar: barWeight, hollow: hollowWeight, pipe: pipeWeight, plate: plateWeight };

/** Hitung berdasarkan bentuk. Bentuk tidak dikenal ditolak. */
export function calcWeight(shape, input) {
  if (!Object.prototype.hasOwnProperty.call(SHAPES, shape)) return fail("Jenis material tidak dikenal.");
  return SHAPES[shape](input);
}
