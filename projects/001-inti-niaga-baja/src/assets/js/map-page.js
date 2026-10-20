// Peta Google dimuat hanya setelah tombol ditekan (privasi + performa). URL harus embed resmi Google Maps.
import { isAllowedMapUrl } from "../../lib/map-url.js";

export function init() {
  const box = document.querySelector("[data-map]");
  const btn = box.querySelector("[data-map-load]");
  const src = box.dataset.mapSrc ?? "";
  if (!btn || !isAllowedMapUrl(src)) return; // tanpa URL valid: tampilkan tautan "Buka di Google Maps" saja
  btn.hidden = false;
  btn.addEventListener("click", () => {
    const frame = document.createElement("iframe");
    frame.src = src;
    frame.title = "Peta lokasi Inti Niaga Baja";
    frame.loading = "lazy";
    frame.referrerPolicy = "no-referrer-when-downgrade";
    frame.className = "block h-80 w-full border-0";
    box.replaceChildren(frame);
  });
}
