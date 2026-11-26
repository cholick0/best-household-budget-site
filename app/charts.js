// Dompet Keluarga — grafik yang digambar sendiri di <canvas>, tanpa library.
// Donat pengeluaran per kategori dan diagram batang pemasukan vs pengeluaran.

export function drawDonut(canvas, slices) {
  const ctx = canvas.getContext("2d");
  const size = canvas.width;
  const cx = size / 2;
  const cy = size / 2;
  const outer = size / 2 - 6;
  const inner = outer * 0.58;
  const total = slices.reduce((s, x) => s + x.value, 0);
  ctx.clearRect(0, 0, size, size);
  if (total <= 0) {
    ctx.fillStyle = "#dcefe3";
    ctx.beginPath();
    ctx.arc(cx, cy, outer, 0, Math.PI * 2);
    ctx.arc(cx, cy, inner, 0, Math.PI * 2, true);
    ctx.fill("evenodd");
    return;
  }
  let angle = -Math.PI / 2;
  for (const slice of slices) {
    const sweep = (slice.value / total) * Math.PI * 2;
    ctx.fillStyle = slice.color;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, outer, angle, angle + sweep);
    ctx.closePath();
    ctx.fill();
    angle += sweep;
  }
  // Lubang tengah + label total.
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#173f2c";
  ctx.font = "700 15px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("Total", cx, cy - 13);
  ctx.font = "800 17px system-ui, sans-serif";
  ctx.fillText(slices.totalLabel, cx, cy + 9);
}

export function drawBarChart(canvas, months) {
  const dpr = window.devicePixelRatio || 1;
  const cssW = canvas.clientWidth || 640;
  const cssH = 260;
  canvas.width = cssW * dpr;
  canvas.height = cssH * dpr;
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, cssW, cssH);

  const maxVal = Math.max(...months.flatMap((m) => [m.income, m.expense]), 1);
  const padL = 46;
  const padB = 30;
  const padT = 14;
  const plotW = cssW - padL - 12;
  const plotH = cssH - padT - padB;
  const groupW = plotW / months.length;
  const barW = Math.min(22, (groupW - 18) / 2);

  // Garis grid + label sumbu.
  ctx.strokeStyle = "#dfe7de";
  ctx.fillStyle = "#5f6f66";
  ctx.font = "12px system-ui, sans-serif";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  for (let i = 0; i <= 4; i++) {
    const y = padT + (plotH * i) / 4;
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(cssW - 12, y);
    ctx.stroke();
    const val = maxVal * (1 - i / 4);
    ctx.fillText("Rp" + Math.round(val / 1000000) + " jt", padL - 6, y);
  }

  // Batang berpasangan: pemasukan (hijau) dan pengeluaran (kuning).
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  months.forEach((m, i) => {
    const gx = padL + groupW * i + groupW / 2;
    const inH = (m.income / maxVal) * plotH;
    const outH = (m.expense / maxVal) * plotH;
    ctx.fillStyle = "#27855c";
    ctx.fillRect(gx - barW - 2, padT + plotH - inH, barW, inH);
    ctx.fillStyle = "#e8a13a";
    ctx.fillRect(gx + 2, padT + plotH - outH, barW, outH);
    ctx.fillStyle = "#22302a";
    ctx.fillText(m.month, gx, padT + plotH + 8);
  });

  // Legenda.
  ctx.textAlign = "left";
  ctx.fillStyle = "#27855c";
  ctx.fillRect(padL, 2, 12, 12);
  ctx.fillStyle = "#22302a";
  ctx.fillText("Pemasukan", padL + 17, 2);
  ctx.fillStyle = "#e8a13a";
  ctx.fillRect(padL + 108, 2, 12, 12);
  ctx.fillStyle = "#22302a";
  ctx.fillText("Pengeluaran", padL + 125, 2);
}
