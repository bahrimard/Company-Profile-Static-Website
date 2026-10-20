// Format angka & tanggal Indonesia. Fungsi murni (build + browser).

const MONTHS_ID = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

/** 1250000 -> "Rp 1.250.000" ; null/NaN -> "" */
export function formatRupiah(value) {
  if (value === null || value === undefined || !Number.isFinite(Number(value))) return "";
  const n = Math.round(Number(value));
  const sign = n < 0 ? "-" : "";
  return `${sign}Rp ${String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
}

/** 0.75 -> "0,75" ; 1.2 -> "1,2" ; 6 -> "6" */
export function formatDecimal(value, maxDigits = 2) {
  if (value === null || value === undefined || !Number.isFinite(Number(value))) return "";
  const rounded = Number(Number(value).toFixed(maxDigits));
  const [int, frac] = String(rounded).split(".");
  const intWithDots = int.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return frac ? `${intWithDots},${frac}` : intWithDots;
}

/** "2026-02-16" -> "16 Februari 2026" (dihitung sebagai UTC agar tidak bergeser zona waktu) */
export function formatDateId(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso));
  if (!m) return "";
  const month = Number(m[2]);
  if (month < 1 || month > 12) return "";
  return `${Number(m[3])} ${MONTHS_ID[month - 1]} ${m[1]}`;
}
