// Dompet Keluarga — penyimpanan data: localStorage dengan fallback in-memory.
// Semua transaksi dan anggaran pengguna hidup di sini; tidak ada data yang keluar dari perangkat.

import { CATEGORIES, SEED_TRANSACTIONS } from "./data.js";

const STORAGE_KEY = "dompet-keluarga-v1";

let memoryFallback = null;
let storageWorks = true;

function readStored() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (err) {
    storageWorks = false;
    return memoryFallback;
  }
}

function writeStored(state) {
  if (storageWorks) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return;
    } catch (err) {
      storageWorks = false;
    }
  }
  memoryFallback = state;
}

function seedState() {
  return {
    transactions: SEED_TRANSACTIONS.map((t, i) => ({ id: "seed-" + (i + 1), ...t })),
    budgets: Object.fromEntries(CATEGORIES.map((c) => [c.id, c.budget])),
    nextId: SEED_TRANSACTIONS.length + 1,
  };
}

export function loadState() {
  const stored = readStored();
  if (stored && Array.isArray(stored.transactions) && stored.budgets) return stored;
  const fresh = seedState();
  writeStored(fresh);
  return fresh;
}

export function saveState(state) {
  writeStored(state);
}

export function addTransaction(state, tx) {
  const id = "tx-" + state.nextId;
  state.nextId += 1;
  state.transactions.push({ id, ...tx });
  saveState(state);
  return id;
}

export function deleteTransaction(state, id) {
  state.transactions = state.transactions.filter((t) => t.id !== id);
  saveState(state);
}

export function setBudget(state, categoryId, amount) {
  state.budgets[categoryId] = amount;
  saveState(state);
}

export function resetToSeed() {
  const fresh = seedState();
  writeStored(fresh);
  return fresh;
}

// ---- ringkasan & agregasi ----

export function monthTotals(state) {
  let income = 0;
  let expense = 0;
  for (const t of state.transactions) {
    if (t.type === "in") income += t.amount;
    else expense += t.amount;
  }
  return { income, expense, balance: income - expense };
}

export function spentByCategory(state) {
  const spent = Object.fromEntries(CATEGORIES.map((c) => [c.id, 0]));
  for (const t of state.transactions) {
    if (t.type === "out" && t.cat in spent) spent[t.cat] += t.amount;
  }
  return spent;
}

export function sortedTransactions(state) {
  return [...state.transactions].sort((a, b) =>
    b.date.localeCompare(a.date) || b.amount - a.amount,
  );
}

export function categoryLabel(catId, type) {
  if (type === "in") {
    return catId === "gaji" ? "Gaji" : catId === "freelance" ? "Freelance" : "Pemasukan Lain";
  }
  const cat = CATEGORIES.find((c) => c.id === catId);
  return cat ? cat.label : catId;
}
