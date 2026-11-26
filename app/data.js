// Dompet Keluarga — data awal: anggaran dan transaksi contoh Keluarga Santoso, November 2026.
// Semua angka dalam Rupiah. Data ini hanya benih awal; pengguna bebas mengubahnya di aplikasi.

export const HOUSEHOLD = {
  name: "Keluarga Santoso",
  month: "November 2026",
  members: ["Ayah (Budi)", "Ibu (Sari)", "Anak (Nadia, 9 th)", "Anak (Raka, 6 th)"],
  savingsTargetPct: 20,
};

export const CATEGORIES = [
  { id: "belanja",  label: "Belanja Harian",     color: "#27855c", budget: 3000000 },
  { id: "makan",    label: "Makan & Jajan",      color: "#e8a13a", budget: 1500000 },
  { id: "transport",label: "Transportasi",       color: "#3e7cb1", budget: 1200000 },
  { id: "tagihan",  label: "Tagihan & Listrik",  color: "#7d5ba6", budget: 1800000 },
  { id: "sekolah",  label: "Pendidikan Anak",    color: "#c96f4a", budget: 1500000 },
  { id: "hiburan",  label: "Hiburan",            color: "#4a9b8e", budget: 600000 },
  { id: "kesehatan",label: "Kesehatan",          color: "#b04a6b", budget: 500000 },
  { id: "lainnya",  label: "Lainnya",            color: "#8a8f98", budget: 400000 },
];

export const INCOME_CATEGORIES = [
  { id: "gaji",      label: "Gaji" },
  { id: "freelance", label: "Freelance" },
  { id: "lainnya",   label: "Pemasukan Lain" },
];

// Transaksi awal November 2026 (tanggal, jenis, kategori, deskripsi, jumlah).
export const SEED_TRANSACTIONS = [
  { date: "2026-11-01", type: "in",  cat: "gaji",      desc: "Gaji Budi — PT Nusantara Raya",        amount: 12500000 },
  { date: "2026-11-01", type: "out", cat: "tagihan",   desc: "Listrik PLN (token + tagihan)",        amount: 642000 },
  { date: "2026-11-01", type: "out", cat: "tagihan",   desc: "Internet & TV kabel",                  amount: 385000 },
  { date: "2026-11-02", type: "out", cat: "belanja",   desc: "Belanja mingguan — pasar & supermarket", amount: 486500 },
  { date: "2026-11-02", type: "out", cat: "sekolah",   desc: "SPP Nadia & Raka",                     amount: 1450000 },
  { date: "2026-11-03", type: "out", cat: "transport", desc: "Bensin motor + tol",                   amount: 215000 },
  { date: "2026-11-03", type: "out", cat: "makan",     desc: "Makan siang keluarga di warteg",        amount: 87000 },
  { date: "2026-11-04", type: "out", cat: "belanja",   desc: "Beras 10 kg, minyak, telur",           amount: 238000 },
  { date: "2026-11-05", type: "out", cat: "kesehatan", desc: "Vitamin & obat flu Raka",              amount: 132000 },
  { date: "2026-11-06", type: "in",  cat: "freelance", desc: "Desain logo — klien warung kopi",       amount: 900000 },
  { date: "2026-11-06", type: "out", cat: "makan",     desc: "Jajan sore & es teh",                  amount: 54000 },
  { date: "2026-11-07", type: "out", cat: "hiburan",   desc: "Nonton bioskop keluarga (4 tiket)",    amount: 180000 },
  { date: "2026-11-08", type: "out", cat: "belanja",   desc: "Belanja mingguan — sayur & buah",       amount: 412000 },
  { date: "2026-11-09", type: "out", cat: "transport", desc: "Ojek online antar-jemput sekolah",     amount: 96000 },
  { date: "2026-11-10", type: "out", cat: "tagihan",   desc: "Air PDAM",                             amount: 148000 },
  { date: "2026-11-11", type: "out", cat: "makan",     desc: "Ayam geprek & nasi kotak (rapat RT)",  amount: 165000 },
  { date: "2026-11-12", type: "out", cat: "belanja",   desc: "Sabun, sampo, deterjen",               amount: 176500 },
  { date: "2026-11-13", type: "out", cat: "sekolah",   desc: "Buku gambar & alat tulis Nadia",       amount: 89000 },
  { date: "2026-11-14", type: "out", cat: "transport", desc: "Bensin mobil — mudik ke Bandung",      amount: 320000 },
  { date: "2026-11-15", type: "out", cat: "belanja",   desc: "Belanja mingguan — daging & ikan",      amount: 528000 },
  { date: "2026-11-16", type: "out", cat: "makan",     desc: "Makan malam — soto & sate",             amount: 142000 },
  { date: "2026-11-17", type: "out", cat: "lainnya",   desc: "Iuran RT & kebersihan",                amount: 75000 },
  { date: "2026-11-18", type: "out", cat: "hiburan",   desc: "Langganan streaming sebulan",          amount: 99000 },
  { date: "2026-11-19", type: "out", cat: "transport", desc: "Servis motor ringan",                  amount: 285000 },
  { date: "2026-11-20", type: "in",  cat: "freelance", desc: "Jasa foto produk — toko online",        amount: 900000 },
  { date: "2026-11-20", type: "out", cat: "belanja",   desc: "Belanja mingguan — sembako",            amount: 445000 },
  { date: "2026-11-21", type: "out", cat: "makan",     desc: "Kopi & roti pagi",                     amount: 68000 },
  { date: "2026-11-22", type: "out", cat: "kesehatan", desc: "Periksa gigi Nadia",                   amount: 250000 },
  { date: "2026-11-23", type: "out", cat: "belanja",   desc: "Gas LPG & galon air",                  amount: 118000 },
  { date: "2026-11-24", type: "out", cat: "tagihan",   desc: "Pulsa & paket data keluarga",           amount: 210000 },
  { date: "2026-11-25", type: "out", cat: "makan",     desc: "Bakso & es campur malam minggu",        amount: 96000 },
  { date: "2026-11-26", type: "out", cat: "transport", desc: "Bensin motor",                         amount: 150000 },
];

// Perbandingan 6 bulan terakhir (pemasukan vs pengeluaran) untuk halaman Laporan.
export const MONTHLY_HISTORY = [
  { month: "Jun 2026", income: 13800000, expense: 10240000 },
  { month: "Jul 2026", income: 14300000, expense: 11050000 },
  { month: "Agu 2026", income: 14100000, expense: 10870000 },
  { month: "Sep 2026", income: 14300000, expense: 11320000 },
  { month: "Okt 2026", income: 14300000, expense: 10980000 },
  { month: "Nov 2026", income: 14300000, expense: 0 }, // diisi dari transaksi berjalan
];
