// Pemberitahuan singkat (diumumkan pembaca layar lewat region aria-live).
export function toast(message) {
  const region = document.getElementById("toast-region");
  if (!region) return;
  const p = document.createElement("p");
  p.className = "toast";
  p.textContent = message; // textContent saja: pesan tidak pernah diperlakukan sebagai HTML
  region.append(p);
  while (region.children.length > 3) region.firstElementChild.remove();
  setTimeout(() => p.remove(), 5000);
}
