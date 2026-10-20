// Validasi URL embed peta: hanya Google Maps embed resmi (cegah iframe ke sumber lain atau skema berbahaya).
const PREFIX = "https://www.google.com/maps/embed";

export function isAllowedMapUrl(value) {
  if (typeof value !== "string" || !value.startsWith(PREFIX)) return false;
  try {
    const u = new URL(value);
    return u.protocol === "https:" && u.hostname === "www.google.com" && u.pathname === "/maps/embed" && !u.username && !u.password;
  } catch {
    return false;
  }
}
