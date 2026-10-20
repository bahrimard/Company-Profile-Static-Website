// Filter kategori, filter stok, pencarian nama, dan pagination untuk /produk/ (peningkatan progresif:
// tanpa JS, seluruh produk tetap tampil per kategori).
import { parseFilters, toQuery, matches, paginate } from "../../lib/catalog-filter.js";

const PAGE_SIZE = 24;

export function init() {
  const form = document.querySelector("[data-catalog-filter]");
  const root = document.querySelector("[data-catalog]");
  if (!form || !root) return;

  const qInput = form.querySelector("[data-f-q]");
  const catSelect = form.querySelector("[data-f-kategori]");
  const stockSelect = form.querySelector("[data-f-stok]");
  const resetBtn = form.querySelector("[data-f-reset]");
  const countEl = document.querySelector("[data-catalog-count]");
  const emptyEl = document.querySelector("[data-catalog-empty]");
  const pager = document.querySelector("[data-catalog-pager]");
  const prevBtn = pager?.querySelector("[data-pager-prev]");
  const nextBtn = pager?.querySelector("[data-pager-next]");
  const pageLabel = pager?.querySelector("[data-pager-label]");

  const categorySlugs = [...catSelect.options].map((o) => o.value).filter(Boolean);
  const cards = [...root.querySelectorAll("[data-product]")].map((el) => ({ el, name: el.dataset.name ?? "", category: el.dataset.category ?? "", stock: el.dataset.stock ?? "" }));
  const sections = [...root.querySelectorAll("[data-category-section]")];
  const total = cards.length;

  let state = parseFilters(location.search, categorySlugs);

  function writeControls() {
    qInput.value = state.q;
    catSelect.value = state.kategori;
    stockSelect.value = state.stok;
  }

  function render({ push = false } = {}) {
    const found = cards.filter((c) => matches({ name: c.name, category: c.category, stock: c.stock }, state));
    const pg = paginate(found.length, state.page, PAGE_SIZE);
    state.page = pg.current;
    const visible = new Set(found.slice(pg.start, pg.end).map((c) => c.el));
    for (const c of cards) c.el.hidden = !visible.has(c.el);
    for (const s of sections) s.hidden = !s.querySelector("[data-product]:not([hidden])");

    const filtering = Boolean(state.q || state.kategori || state.stok);
    countEl.textContent = found.length === 0 ? "Tidak ada produk yang cocok." : filtering || pg.pages > 1 ? `Menampilkan ${pg.start + 1}–${pg.end} dari ${found.length} produk${filtering ? ` (total ${total})` : ""}.` : `${total} produk.`;
    emptyEl.hidden = found.length !== 0;
    if (pager) {
      pager.hidden = pg.pages <= 1;
      prevBtn.disabled = pg.current <= 1;
      nextBtn.disabled = pg.current >= pg.pages;
      pageLabel.textContent = `Halaman ${pg.current} dari ${pg.pages}`;
    }
    resetBtn.hidden = !filtering;
    const url = `${location.pathname}${toQuery(state)}${location.hash}`;
    if (push) history.pushState(null, "", url);
    else history.replaceState(null, "", url);
  }

  let timer;
  qInput.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(() => { state = { ...state, q: parseFilters(`?q=${encodeURIComponent(qInput.value)}`, []).q, page: 1 }; render(); }, 150);
  });
  catSelect.addEventListener("change", () => { state = { ...state, kategori: catSelect.value, page: 1 }; render({ push: true }); });
  stockSelect.addEventListener("change", () => { state = { ...state, stok: stockSelect.value, page: 1 }; render({ push: true }); });
  form.addEventListener("submit", (e) => e.preventDefault());
  resetBtn.addEventListener("click", () => { state = { q: "", kategori: "", stok: "", page: 1 }; writeControls(); render({ push: true }); qInput.focus(); });
  prevBtn?.addEventListener("click", () => { state = { ...state, page: state.page - 1 }; render({ push: true }); root.scrollIntoView({ block: "start" }); });
  nextBtn?.addEventListener("click", () => { state = { ...state, page: state.page + 1 }; render({ push: true }); root.scrollIntoView({ block: "start" }); });
  window.addEventListener("popstate", () => { state = parseFilters(location.search, categorySlugs); writeControls(); render(); });

  form.hidden = false;
  writeControls();
  render();
}
