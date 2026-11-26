// Dompet Keluarga — format angka dan tanggal (Rupiah, id-ID).

const rupiahFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export function formatRupiah(amount) {
  return rupiahFormatter.format(amount);
}

export function formatRupiahShort(amount) {
  if (Math.abs(amount) >= 1000000) {
    const jt = amount / 1000000;
    return "Rp" + (Number.isInteger(jt) ? jt : jt.toFixed(1).replace(".", ",")) + " jt";
  }
  if (Math.abs(amount) >= 1000) return "Rp" + Math.round(amount / 1000) + " rb";
  return "Rp" + amount;
}

const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

export function formatDate(isoDate) {
  const d = new Date(isoDate + "T00:00:00");
  return Number.isNaN(d.getTime()) ? isoDate : dateFormatter.format(d);
}

export function todayIso() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
