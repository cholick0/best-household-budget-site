// Dompet Keluarga — titik masuk: router hash (#/dashboard, #/transaksi, #/anggaran, #/laporan),
// penanganan form tambah transaksi, hapus transaksi, filter, dan ubah anggaran.

import { loadState, addTransaction, deleteTransaction, setBudget } from "./store.js";
import { renderDashboard, renderTransactions, renderBudget, renderReport, afterRender } from "./views.js";

let state = loadState();
let txFilter = { type: "all", cat: "all", q: "" };

const view = document.getElementById("view");
const navLinks = [...document.querySelectorAll(".mainnav a")];

function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, "");
  return ["dashboard", "transaksi", "anggaran", "laporan"].includes(hash) ? hash : "dashboard";
}

function render() {
  const route = currentRoute();
  navLinks.forEach((a) => a.classList.toggle("active", a.dataset.route === route));
  if (route === "transaksi") view.innerHTML = renderTransactions(state, txFilter);
  else if (route === "anggaran") view.innerHTML = renderBudget(state);
  else if (route === "laporan") view.innerHTML = renderReport(state);
  else view.innerHTML = renderDashboard(state);
  afterRender(state, route);
  window.scrollTo(0, 0);
}

function rerenderKeepScroll() {
  const y = window.scrollY;
  render();
  window.scrollTo(0, y);
}

// Tambah transaksi.
view.addEventListener("submit", (event) => {
  const form = event.target;
  if (form.id === "add-form") {
    event.preventDefault();
    const data = new FormData(form);
    const amount = Number(data.get("amount"));
    const desc = String(data.get("desc") || "").trim();
    const date = String(data.get("date") || "");
    if (!desc || !Number.isFinite(amount) || amount <= 0 || !date) return;
    addTransaction(state, {
      date,
      type: data.get("type") === "in" ? "in" : "out",
      cat: String(data.get("cat")),
      desc,
      amount: Math.round(amount),
    });
    rerenderKeepScroll();
    return;
  }
  const budgetId = form.dataset.budgetForm;
  if (budgetId) {
    event.preventDefault();
    const amount = Number(new FormData(form).get("budget"));
    if (Number.isFinite(amount) && amount >= 0) {
      setBudget(state, budgetId, Math.round(amount));
      rerenderKeepScroll();
    }
  }
});

// Hapus transaksi (dengan konfirmasi).
view.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-delete]");
  if (!btn) return;
  if (window.confirm("Hapus transaksi ini?")) {
    deleteTransaction(state, btn.dataset.delete);
    rerenderKeepScroll();
  }
});

// Filter daftar transaksi (langsung diterapkan saat diubah).
view.addEventListener("change", (event) => {
  if (event.target.id === "filter-type") { txFilter.type = event.target.value; render(); }
  if (event.target.id === "filter-cat") { txFilter.cat = event.target.value; render(); }
});
view.addEventListener("input", (event) => {
  if (event.target.id === "filter-q") {
    txFilter.q = event.target.value;
    // Render ulang daftar saja, tanpa menggeser fokus dari kotak pencari.
    const q = document.getElementById("filter-q");
    const pos = q ? q.selectionStart : 0;
    render();
    const q2 = document.getElementById("filter-q");
    if (q2) { q2.focus(); q2.setSelectionRange(pos, pos); }
  }
});

window.addEventListener("hashchange", render);
render();
