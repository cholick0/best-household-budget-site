// Dompet Keluarga — halaman-halaman situs: Dasbor, Transaksi, Anggaran, Laporan.
// Setiap halaman dirender dari state yang sama dan semua kontrolnya berfungsi.

import { CATEGORIES, HOUSEHOLD, INCOME_CATEGORIES, MONTHLY_HISTORY } from "./data.js";
import { formatRupiah, formatRupiahShort, formatDate, escapeHtml, todayIso } from "./format.js";
import { monthTotals, spentByCategory, sortedTransactions, categoryLabel } from "./store.js";
import { drawDonut, drawBarChart } from "./charts.js";

function summaryCards(state) {
  const { income, expense, balance } = monthTotals(state);
  const target = Math.round((income * HOUSEHOLD.savingsTargetPct) / 100);
  const savedPct = income > 0 ? Math.round((balance / income) * 100) : 0;
  return `
  <div class="summary" role="group" aria-label="Ringkasan bulan ini">
    <div class="sum-card good"><div class="label">Pemasukan</div><div class="amount">${formatRupiah(income)}</div><div class="sub">Gaji + freelance</div></div>
    <div class="sum-card warn"><div class="label">Pengeluaran</div><div class="amount">${formatRupiah(expense)}</div><div class="sub">${state.transactions.filter((t) => t.type === "out").length} transaksi bulan ini</div></div>
    <div class="sum-card hero"><div class="label">Sisa Uang</div><div class="amount">${formatRupiah(balance)}</div><div class="sub">${savedPct}% dari pemasukan tersimpan</div></div>
    <div class="sum-card"><div class="label">Target Tabungan 20%</div><div class="amount">${formatRupiah(target)}</div><div class="sub">${balance >= target ? "Target tercapai — bagus!" : "Kurang " + formatRupiah(target - balance) + " lagi"}</div></div>
  </div>`;
}

function budgetRows(state, editable) {
  const spent = spentByCategory(state);
  return CATEGORIES.map((c) => {
    const budget = state.budgets[c.id] ?? c.budget;
    const used = spent[c.id];
    const pct = budget > 0 ? Math.round((used / budget) * 100) : 0;
    const left = budget - used;
    const barClass = pct > 100 ? "over" : pct >= 80 ? "near" : "";
    const status = pct > 100
      ? `<span class="over-text">Melebihi ${formatRupiah(-left)}</span>`
      : `Sisa ${formatRupiah(left)}`;
    const edit = editable
      ? `<form class="inline-form" data-budget-form="${c.id}">
           <label for="budget-${c.id}">Ubah anggaran</label>
           <input id="budget-${c.id}" name="budget" type="number" min="0" step="50000" value="${budget}" inputmode="numeric">
           <button class="btn small" type="submit">Simpan</button>
         </form>`
      : "";
    return `
    <div class="budget-row">
      <div class="budget-head">
        <span class="cat"><span style="color:${c.color}">●</span> ${c.label}</span>
        <span class="nums"><strong>${formatRupiah(used)}</strong> dari ${formatRupiah(budget)}</span>
      </div>
      <div class="bar-track" role="progressbar" aria-valuenow="${Math.min(pct, 100)}" aria-valuemin="0" aria-valuemax="100" aria-label="Pemakaian anggaran ${c.label}">
        <div class="bar-fill ${barClass}" style="width:${Math.min(pct, 100)}%"></div>
      </div>
      <div class="budget-meta"><span class="pct">${pct}% terpakai</span><span>${status}</span></div>
      ${edit}
    </div>`;
  }).join("");
}

function transactionRows(list) {
  if (list.length === 0) return `<tr><td colspan="5" class="empty">Belum ada transaksi yang cocok. Tambahkan transaksi baru di atas.</td></tr>`;
  return list.map((t) => `
    <tr>
      <td>${formatDate(t.date)}</td>
      <td><span class="desc">${escapeHtml(t.desc)}</span><br><span class="cat-sub">${categoryLabel(t.cat, t.type)}</span></td>
      <td><span class="tag ${t.type === "in" ? "in" : "out"}">${t.type === "in" ? "Masuk" : "Keluar"}</span></td>
      <td class="num">${t.type === "in" ? "+" : "−"}${formatRupiah(t.amount)}</td>
      <td><button class="icon-btn" data-delete="${t.id}" aria-label="Hapus ${escapeHtml(t.desc)}">Hapus</button></td>
    </tr>`).join("");
}

function addForm() {
  return `
  <section class="card" aria-labelledby="tambah-judul">
    <h2 id="tambah-judul">Tambah transaksi</h2>
    <form class="add-form" id="add-form">
      <div class="field"><label for="f-desc">Keterangan</label><input id="f-desc" name="desc" type="text" required maxlength="80" placeholder="cth. Belanja sayur di pasar"></div>
      <div class="field"><label for="f-amount">Jumlah (Rp)</label><input id="f-amount" name="amount" type="number" required min="1000" step="1000" inputmode="numeric" placeholder="150000"></div>
      <div class="field"><label for="f-type">Jenis</label>
        <select id="f-type" name="type"><option value="out">Pengeluaran</option><option value="in">Pemasukan</option></select>
      </div>
      <div class="field"><label for="f-cat">Kategori</label><select id="f-cat" name="cat"></select></div>
      <div class="field"><label for="f-date">Tanggal</label><input id="f-date" name="date" type="date" required value="${todayIso()}"></div>
      <button class="btn" type="submit">+ Tambah</button>
    </form>
    <p class="form-note">Transaksi tersimpan di perangkat Anda dan langsung mengubah ringkasan, anggaran, dan laporan.</p>
  </section>`;
}

function fillCategoryOptions(select, type) {
  const list = type === "in" ? INCOME_CATEGORIES : CATEGORIES;
  select.innerHTML = list.map((c) => `<option value="${c.id}">${c.label}</option>`).join("");
}

export function renderDashboard(state) {
  const { expense } = monthTotals(state);
  const spent = spentByCategory(state);
  const slices = CATEGORIES
    .map((c) => ({ label: c.label, value: spent[c.id], color: c.color }))
    .filter((s) => s.value > 0)
    .sort((a, b) => b.value - a.value);
  const recent = sortedTransactions(state).slice(0, 6);
  const over = CATEGORIES.filter((c) => spent[c.id] > (state.budgets[c.id] ?? c.budget));
  const top = slices[0];

  return `
  <h1>Dasbor — ${HOUSEHOLD.month}</h1>
  <p class="lede">Halo, ${HOUSEHOLD.name}! Ini kondisi keuangan rumah tangga Anda bulan ini: pemasukan, pengeluaran, dan sisa uang dalam satu pandangan.</p>
  ${summaryCards(state)}
  ${over.length ? `<div class="callout" role="alert"><strong>Perhatian:</strong> anggaran ${over.map((c) => c.label).join(" dan ")} sudah terlampaui bulan ini. Cek halaman <a href="#/anggaran">Anggaran</a> untuk menyesuaikannya.</div>` : ""}
  <div class="grid-2">
    <section class="card" aria-labelledby="donat-judul">
      <h2 id="donat-judul">Pengeluaran per kategori</h2>
      <div class="chart-wrap">
        <canvas id="donut" width="220" height="220" role="img" aria-label="Diagram donat pengeluaran per kategori"></canvas>
        <ul class="legend">
          ${slices.map((s) => `<li><span><span class="swatch" style="background:${s.color}"></span>${s.label}</span><span class="amt">${formatRupiahShort(s.value)}</span></li>`).join("")}
        </ul>
      </div>
      <p class="form-note">Kategori terbesar: <strong>${top ? top.label : "—"}</strong> (${top ? formatRupiah(top.value) : "Rp0"}).</p>
    </section>
    <section class="card" aria-labelledby="anggaran-ringkas">
      <h2 id="anggaran-ringkas">Anggaran bulan ini</h2>
      ${budgetRows(state, false)}
      <p style="margin:14px 0 0"><a class="btn ghost" href="#/anggaran">Kelola semua anggaran →</a></p>
    </section>
  </div>
  <section class="card" aria-labelledby="terbaru-judul">
    <h2 id="terbaru-judul">Transaksi terbaru</h2>
    <div class="table-scroll"><table>
      <thead><tr><th>Tanggal</th><th>Keterangan</th><th>Jenis</th><th class="num">Jumlah</th><th></th></tr></thead>
      <tbody>${transactionRows(recent)}</tbody>
    </table></div>
    <p style="margin:14px 0 0"><a href="#/transaksi">Lihat semua transaksi →</a></p>
  </section>`;
}

export function renderTransactions(state, filter) {
  let list = sortedTransactions(state);
  if (filter.type !== "all") list = list.filter((t) => t.type === filter.type);
  if (filter.cat !== "all") list = list.filter((t) => t.cat === filter.cat);
  if (filter.q) {
    const q = filter.q.toLowerCase();
    list = list.filter((t) => t.desc.toLowerCase().includes(q));
  }
  const totalIn = list.filter((t) => t.type === "in").reduce((s, t) => s + t.amount, 0);
  const totalOut = list.filter((t) => t.type === "out").reduce((s, t) => s + t.amount, 0);

  return `
  <h1>Transaksi</h1>
  <p class="lede">Semua pemasukan dan pengeluaran ${HOUSEHOLD.name} bulan ${HOUSEHOLD.month}. Saring berdasarkan jenis atau kategori, atau cari keterangannya.</p>
  ${addForm()}
  <section class="card" aria-labelledby="daftar-judul">
    <h2 id="daftar-judul">Daftar transaksi</h2>
    <div class="toolbar">
      <label for="filter-type">Jenis</label>
      <select id="filter-type">
        <option value="all" ${filter.type === "all" ? "selected" : ""}>Semua</option>
        <option value="in" ${filter.type === "in" ? "selected" : ""}>Pemasukan</option>
        <option value="out" ${filter.type === "out" ? "selected" : ""}>Pengeluaran</option>
      </select>
      <label for="filter-cat">Kategori</label>
      <select id="filter-cat">
        <option value="all">Semua kategori</option>
        ${[...CATEGORIES, ...INCOME_CATEGORIES.filter((c) => c.id !== "lainnya")].map((c) => `<option value="${c.id}" ${filter.cat === c.id ? "selected" : ""}>${c.label}</option>`).join("")}
      </select>
      <input type="search" id="filter-q" placeholder="Cari keterangan…" value="${escapeHtml(filter.q)}" aria-label="Cari transaksi">
      <span class="spacer"></span>
      <span class="total-line">Menampilkan <strong>${list.length}</strong> transaksi · Masuk <strong>${formatRupiah(totalIn)}</strong> · Keluar <strong>${formatRupiah(totalOut)}</strong></span>
    </div>
    <div class="table-scroll"><table>
      <thead><tr><th>Tanggal</th><th>Keterangan</th><th>Jenis</th><th class="num">Jumlah</th><th></th></tr></thead>
      <tbody>${transactionRows(list)}</tbody>
    </table></div>
  </section>`;
}

export function renderBudget(state) {
  const { income, expense } = monthTotals(state);
  const totalBudget = CATEGORIES.reduce((s, c) => s + (state.budgets[c.id] ?? c.budget), 0);
  const pct = totalBudget > 0 ? Math.round((expense / totalBudget) * 100) : 0;
  const spent = spentByCategory(state);
  const over = CATEGORIES
    .filter((c) => spent[c.id] > (state.budgets[c.id] ?? c.budget))
    .map((c) => ({ label: c.label, overBy: spent[c.id] - (state.budgets[c.id] ?? c.budget) }));
  return `
  <h1>Anggaran</h1>
  <p class="lede">Tetapkan batas belanja tiap kategori di awal bulan, lalu pantau pemakaiannya. Anggaran total bulan ini <strong>${formatRupiah(totalBudget)}</strong> dari pemasukan ${formatRupiah(income)} — sudah terpakai <strong>${pct}%</strong>.</p>
  ${over.length ? `<div class="callout danger" role="alert"><strong>Anggaran terlampaui:</strong> ${over.map((o) => `${o.label} melebihi ${formatRupiah(o.overBy)}`).join("; ")}. Naikkan batasnya lewat kolom “Ubah anggaran” di bawah, atau kurangi belanja kategori itu sampai akhir bulan.</div>` : ""}
  <section class="card" aria-labelledby="anggaran-judul">
    <h2 id="anggaran-judul">Anggaran per kategori — ${HOUSEHOLD.month}</h2>
    ${budgetRows(state, true)}
  </section>
  <section class="card">
    <h2>Cara memakai anggaran dengan baik</h2>
    <ul class="tip-list">
      <li><strong>Atur di awal bulan</strong> — begitu gaji masuk, bagi ke tiap kategori sebelum belanja dimulai.</li>
      <li><strong>Ikuti aturan 50/30/20</strong> — kebutuhan 50%, keinginan 30%, tabungan 20% dari pemasukan.</li>
      <li><strong>Periksa tiap minggu</strong> — kategori yang mendekati 80% adalah tanda untuk melambat.</li>
      <li><strong>Ubah bila perlu</strong> — anggaran bukan hukuman; sesuaikan angkanya di atas bila hidup berubah.</li>
    </ul>
  </section>`;
}

export function renderReport(state) {
  const { income, expense, balance } = monthTotals(state);
  const spent = spentByCategory(state);
  const history = MONTHLY_HISTORY.map((m) =>
    m.month === "Nov 2026" ? { ...m, income, expense } : m,
  );
  const avgExpense = Math.round(history.slice(0, 5).reduce((s, m) => s + m.expense, 0) / 5);
  const topCats = CATEGORIES
    .map((c) => ({ label: c.label, value: spent[c.id], color: c.color }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 3);
  const saveRate = income > 0 ? Math.round((balance / income) * 100) : 0;

  return `
  <h1>Laporan</h1>
  <p class="lede">Ringkasan keuangan ${HOUSEHOLD.name} selama enam bulan terakhir — tren pemasukan dan pengeluaran, kategori terbesar, dan seberapa besar uang yang berhasil disimpan.</p>
  ${summaryCards(state)}
  <section class="card" aria-labelledby="tren-judul">
    <h2 id="tren-judul">Tren 6 bulan — pemasukan vs pengeluaran</h2>
    <canvas id="bars" role="img" aria-label="Diagram batang pemasukan dan pengeluaran enam bulan terakhir" style="width:100%;height:260px"></canvas>
    <p class="form-note">Pengeluaran November (${formatRupiah(expense)}) ${expense > avgExpense ? "di atas" : "di bawah"} rata-rata lima bulan sebelumnya (${formatRupiah(avgExpense)}).</p>
  </section>
  <div class="grid-2">
    <section class="card" aria-labelledby="top-judul">
      <h2 id="top-judul">Tiga kategori terbesar bulan ini</h2>
      <ol class="tip-list">
        ${topCats.map((c, i) => `<li><strong>${i + 1}. ${c.label}</strong> — ${formatRupiah(c.value)} (${income > 0 ? Math.round((c.value / income) * 100) : 0}% dari pemasukan)</li>`).join("")}
      </ol>
      <p class="form-note">Belanja harian dan tagihan memang porsi terbesar rumah tangga — wajar, karena keduanya kebutuhan pokok.</p>
    </section>
    <section class="card" aria-labelledby="saran-judul">
      <h2 id="saran-judul">Saran untuk bulan depan</h2>
      <ul class="tip-list">
        <li>Tingkat tabungan Anda <strong>${saveRate}%</strong> (target 20%). ${saveRate >= 20 ? "Pertahankan — sisihkan otomatis begitu gaji masuk." : "Naikkan sedikit demi sedikit: sisihkan " + formatRupiah(Math.round(income * 0.2) - balance) + " lagi bulan depan."}</li>
        <li>Makan &amp; jajan ${formatRupiah(spent.makan)} bulan ini — masak di rumah 2 kali seminggu bisa menghemat sekitar Rp200.000.</li>
        <li>Transportasi ${formatRupiah(spent.transport)} — gabungkan antar-jemput sekolah dengan rute belanja mingguan.</li>
        <li>Dana darurat ideal: 3× pengeluaran bulanan, sekitar ${formatRupiah(expense * 3)}.</li>
      </ul>
    </section>
  </div>`;
}

// Dipanggil setelah halaman dirender: menggambar grafik dan mengisi opsi kategori.
export function afterRender(state, route) {
  const donut = document.getElementById("donut");
  if (donut) {
    const spent = spentByCategory(state);
    const slices = CATEGORIES
      .map((c) => ({ label: c.label, value: spent[c.id], color: c.color }))
      .filter((s) => s.value > 0)
      .sort((a, b) => b.value - a.value);
    slices.totalLabel = formatRupiahShort(monthTotals(state).expense);
    drawDonut(donut, slices);
  }
  const bars = document.getElementById("bars");
  if (bars) {
    const { income, expense } = monthTotals(state);
    const history = MONTHLY_HISTORY.map((m) =>
      m.month === "Nov 2026" ? { ...m, income, expense } : m,
    );
    drawBarChart(bars, history);
  }
  const typeSel = document.getElementById("f-type");
  const catSel = document.getElementById("f-cat");
  if (typeSel && catSel) {
    fillCategoryOptions(catSel, typeSel.value);
    typeSel.addEventListener("change", () => fillCategoryOptions(catSel, typeSel.value));
  }
}
