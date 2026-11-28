// Pembuat grafik SVG dari data situs, tanpa library.
// Dua jenis grafik: garis (lineChartSvg) dan batang (barChartSvg).
// Keduanya mengembalikan string SVG yang bisa disisipkan ke halaman.

const CHART_WIDTH = 640;
const CHART_HEIGHT = 220;
const PAD_LEFT = 56;
const PAD_RIGHT = 16;
const PAD_TOP = 18;
const PAD_BOTTOM = 32;

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / count;
  const magnitude = 10 ** Math.floor(Math.log10(step));
  const norm = step / magnitude;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const niceStep = nice * magnitude;
  const start = Math.ceil(min / niceStep) * niceStep;
  const ticks = [];
  for (let v = start; v <= max + 1e-9; v += niceStep) ticks.push(v);
  return { ticks, step: niceStep };
}

function formatTick(value, decimals) {
  return value.toLocaleString('id-ID', { maximumFractionDigits: decimals });
}

function chartFrame(yMin, yMax, decimals) {
  const innerW = CHART_WIDTH - PAD_LEFT - PAD_RIGHT;
  const innerH = CHART_HEIGHT - PAD_TOP - PAD_BOTTOM;
  const { ticks } = niceTicks(yMin, yMax, 4);
  let grid = '';
  for (const t of ticks) {
    const y = PAD_TOP + innerH - ((t - yMin) / (yMax - yMin)) * innerH;
    grid += `<line x1="${PAD_LEFT}" y1="${y.toFixed(1)}" x2="${CHART_WIDTH - PAD_RIGHT}" y2="${y.toFixed(1)}" class="grid-line" />`;
    grid += `<text x="${PAD_LEFT - 8}" y="${(y + 4).toFixed(1)}" class="axis-label" text-anchor="end">${formatTick(t, decimals)}</text>`;
  }
  return { innerW, innerH, grid };
}

function yRange(values) {
  let lo = Math.min(...values);
  let hi = Math.max(...values);
  const pad = (hi - lo) * 0.15 || 1;
  lo -= pad;
  hi += pad;
  if (lo > 0 && lo - pad * 2 < 0) lo = Math.min(0, lo);
  return { lo, hi };
}

function valueDecimals(values) {
  const maxAbs = Math.max(...values.map((v) => Math.abs(v)));
  if (maxAbs >= 100) return 0;
  if (maxAbs >= 10) return 1;
  return 2;
}

function svgOpen(title) {
  return `<svg viewBox="0 0 ${CHART_WIDTH} ${CHART_HEIGHT}" role="img" aria-label="${title}" class="chart-svg" preserveAspectRatio="xMidYMid meet">`;
}

// Grafik garis untuk deret tahunan: points = [{year, value}].
export function lineChartSvg(points, options) {
  const values = points.map((p) => p.value);
  const { lo, hi } = yRange(values);
  const decimals = valueDecimals(values);
  const { innerW, innerH, grid } = chartFrame(lo, hi, decimals);
  const xFor = (i) => PAD_LEFT + (i / Math.max(points.length - 1, 1)) * innerW;
  const yFor = (v) => PAD_TOP + innerH - ((v - lo) / (hi - lo)) * innerH;
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${xFor(i).toFixed(1)},${yFor(p.value).toFixed(1)}`).join(' ');
  const area = `${path} L${xFor(points.length - 1).toFixed(1)},${(PAD_TOP + innerH).toFixed(1)} L${xFor(0).toFixed(1)},${(PAD_TOP + innerH).toFixed(1)} Z`;
  let dots = '';
  let labels = '';
  points.forEach((p, i) => {
    const x = xFor(i);
    const y = yFor(p.value);
    dots += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" class="chart-dot" />`;
    dots += `<text x="${x.toFixed(1)}" y="${(y - 10).toFixed(1)}" class="value-label" text-anchor="middle">${formatTick(p.value, decimals)}</text>`;
    labels += `<text x="${x.toFixed(1)}" y="${CHART_HEIGHT - 12}" class="axis-label" text-anchor="middle">${p.year}</text>`;
  });
  return `${svgOpen(options.title)}${grid}<path d="${area}" class="chart-area" /><path d="${path}" class="chart-line" fill="none" />${dots}${labels}</svg>`;
}

// Grafik batang untuk deret tahunan atau kategori: bars = [{label, value}].
export function barChartSvg(bars, options) {
  const values = bars.map((b) => b.value);
  const { lo, hi } = yRange(values);
  const decimals = valueDecimals(values);
  const { innerW, innerH, grid } = chartFrame(lo, hi, decimals);
  const slot = innerW / bars.length;
  const barW = Math.min(56, slot * 0.62);
  const zeroY = PAD_TOP + innerH - ((0 - lo) / (hi - lo)) * innerH;
  let rects = '';
  let labels = '';
  bars.forEach((b, i) => {
    const x = PAD_LEFT + i * slot + (slot - barW) / 2;
    const y = PAD_TOP + innerH - ((b.value - lo) / (hi - lo)) * innerH;
    const top = Math.min(y, zeroY);
    const height = Math.abs(zeroY - y);
    rects += `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(height, 2).toFixed(1)}" rx="4" class="chart-bar" />`;
    rects += `<text x="${(x + barW / 2).toFixed(1)}" y="${(top - 7).toFixed(1)}" class="value-label" text-anchor="middle">${formatTick(b.value, decimals)}</text>`;
    labels += `<text x="${(x + barW / 2).toFixed(1)}" y="${CHART_HEIGHT - 12}" class="axis-label" text-anchor="middle">${b.label}</text>`;
  });
  return `${svgOpen(options.title)}${grid}${rects}${labels}</svg>`;
}
