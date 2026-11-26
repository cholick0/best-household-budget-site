[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/cholick0/best-household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/cholick0/best-household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

# Dompet Keluarga — Anggaran Rumah Tangga

Situs anggaran rumah tangga yang asli dan benar-benar bekerja, untuk Keluarga Santoso: ringkasan keuangan bulanan (pemasukan, pengeluaran, sisa uang), daftar transaksi yang bisa ditambah dan dihapus, anggaran per kategori dengan progress bar, dan laporan 6 bulan dengan grafik yang digambar sendiri. Semua angka dalam Rupiah, semua data tersimpan di perangkat pengguna (localStorage) — situs ini berjalan sepenuhnya offline, tanpa request jaringan apa pun.

## Halaman

- **Dasbor** (`#/dashboard`) — ringkasan bulan ini, donat pengeluaran per kategori, anggaran sekilas, transaksi terbaru.
- **Transaksi** (`#/transaksi`) — tambah/hapus transaksi, saring berdasarkan jenis, kategori, atau kata kunci.
- **Anggaran** (`#/anggaran`) — batas belanja tiap kategori, ubah angkanya langsung di halaman.
- **Laporan** (`#/laporan`) — tren pemasukan vs pengeluaran 6 bulan, kategori terbesar, dan saran hemat.

## Menjalankan

Buka `app/index.html` lewat server statis apa pun dengan `app/` sebagai root, misalnya:

```sh
node serve.mjs   # menyajikan app/ di http://localhost:8080
```

Tidak ada build step, tidak ada dependensi, tidak ada CDN. `main.ts` (Node 22, stdlib only) menyerahkan situs ini ke make.fun: menyalin `app/` dan `screenshots/` ke `/output` dan menulis `/output/dossier.json`.

## Lisensi

MIT — lihat `LICENSE`.
