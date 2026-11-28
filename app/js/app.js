// Logika utama NusaData: perutean antar bagian, pemilih tahun,
// kartu indikator, dan grafik yang bisa berganti garis atau batang.

import { YEARS, YEARLY, FACTS, AGE_GROUPS } from './data.js';
import { lineChartSvg, barChartSvg } from './charts.js';
import { renderRegionsSection, initRegionsControls } from './regions.js';

const ROUTES = ['ringkasan', 'penduduk', 'ekonomi', 'ketenagakerjaan', 'kesehatan', 'pendidikan', 'wilayah'];
const TITLES = {
  ringkasan: 'Ringkasan',
  penduduk: 'Penduduk',
  ekonomi: 'Ekonomi',
  ketenagakerjaan: 'Ketenagakerjaan',
  kesehatan: 'Kesehatan',
  pendidikan: 'Pendidikan',
  wilayah: 'Wilayah',
};

let selectedYear = 2024;
const chartKinds = {
  population: 'line',
  growth: 'bar',
  inflation: 'line',
  unemployment: 'line',
  stunting: 'bar',
  'human-development': 'line',
  age: 'bar',
};

function seriesUpTo(series, year) {
  return YEARS.filter((y) => y <= year && series[y] !== undefined)
    .map((y) => ({ year: y, value: series[y] }));
}

function drawChart(hostId, series, title) {
  const host = document.getElementById(hostId);
  if (!host) return;
  const key = hostId === 'population-chart-dup' ? 'population' : hostId.replace('-chart', '');
  const kind = chartKinds[key] || 'line';
  const points = series;
  host.innerHTML = kind === 'bar'
    ? barChartSvg(points.map((p) => ({ label: String(p.year), value: p.value })), { title })
    : lineChartSvg(points, { title });
}

function drawAgeChart() {
  const host = document.getElementById('age-chart');
  if (!host) return;
  host.innerHTML = barChartSvg(
    AGE_GROUPS.map((g) => ({ label: g.label, value: g.percent })),
    { title: 'Struktur umur penduduk Indonesia, 2023' },
  );
}

function renderAllCharts() {
  drawChart('population-chart', seriesUpTo(YEARLY.populationMillions, selectedYear), 'Jumlah penduduk Indonesia, 2020 sampai tahun terpilih');
  drawChart('population-chart-dup', seriesUpTo(YEARLY.populationMillions, selectedYear), 'Jumlah penduduk Indonesia, 2020 sampai tahun terpilih');
  drawChart('growth-chart', seriesUpTo(YEARLY.gdpGrowthPercent, selectedYear), 'Pertumbuhan ekonomi tahunan, 2020 sampai tahun terpilih');
  drawChart('inflation-chart', seriesUpTo(YEARLY.inflationPercent, selectedYear), 'Inflasi tahunan, 2020 sampai tahun terpilih');
  drawChart('unemployment-chart', seriesUpTo(YEARLY.unemploymentPercent, selectedYear), 'Tingkat pengangguran terbuka, 2020 sampai tahun terpilih');
  drawChart('stunting-chart', seriesUpTo(YEARLY.stuntingPercent, selectedYear), 'Prevalensi stunting balita, 2021 sampai tahun terpilih');
  drawChart('human-development-chart', seriesUpTo(YEARLY.humanDevelopmentIndex, selectedYear), 'Indeks Pembangunan Manusia, 2020 sampai tahun terpilih');
  drawAgeChart();
}

function formatId(value, decimals) {
  return value.toLocaleString('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

function renderKeyIndicators() {
  const y = selectedYear;
  const set = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };
  set('kpi-population', `${formatId(YEARLY.populationMillions[y], 1)} jt`);
  set('kpi-growth', `${formatId(YEARLY.gdpGrowthPercent[y], 2)}%`);
  set('kpi-inflation', `${formatId(YEARLY.inflationPercent[y], 2)}%`);
  set('kpi-unemployment', `${formatId(YEARLY.unemploymentPercent[y], 2)}%`);
  set('kpi-poverty', `${formatId(YEARLY.povertyPercent[y], 2)}%`);
  set('kpi-hdi', formatId(YEARLY.humanDevelopmentIndex[y], 2));
  document.querySelectorAll('[data-kpi-year]').forEach((el) => {
    el.textContent = String(y);
  });
  const note = document.getElementById('year-note');
  if (note) note.textContent = `Menampilkan angka tahun ${y}. Grafik menampilkan deret 2020 sampai ${y}.`;
}

function renderFactCards() {
  const set = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };
  set('fact-gdp-rupiah', `Rp${formatId(FACTS.gdpNominalRupiahTrillion.value, 0)} triliun`);
  set('fact-gdp-usd', `US$${formatId(FACTS.gdpNominalUsdTrillion.value, 2)} triliun`);
  set('fact-gdp-capita', `US$${formatId(FACTS.gdpPerCapitaUsd.value, 0)}`);
  set('fact-life', `Sekitar ${FACTS.lifeExpectancyYears.value} tahun`);
  set('fact-literacy', `Sekitar ${FACTS.literacyPercent.value}%`);
  set('fact-schooling', `Sekitar ${FACTS.meanSchoolingYears.value} tahun`);
  set('fact-labour', `Sekitar ${FACTS.labourForceMillions.value} juta jiwa`);
  set('fact-participation', `Sekitar ${FACTS.labourParticipationPercent.value}%`);
  set('fact-informal', `Sekitar ${FACTS.informalWorkersPercent.value}%`);
}

function showSection(route) {
  const target = ROUTES.includes(route) ? route : 'ringkasan';
  document.querySelectorAll('main section[data-section]').forEach((section) => {
    section.hidden = section.getAttribute('data-section') !== target;
  });
  document.querySelectorAll('.main-nav a').forEach((link) => {
    const isCurrent = link.getAttribute('href') === `#/${target}`;
    if (isCurrent) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.title = `${TITLES[target]} — NusaData, Statistik Indonesia`;
  if (target === 'wilayah') renderRegionsSection();
  window.scrollTo(0, 0);
}

function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, '');
  return ROUTES.includes(hash) ? hash : 'ringkasan';
}

function initYearPicker() {
  const picker = document.getElementById('year-picker');
  if (!picker) return;
  picker.innerHTML = YEARS.map((y) => `<option value="${y}"${y === selectedYear ? ' selected' : ''}>${y}</option>`).join('');
  picker.addEventListener('change', () => {
    selectedYear = Number(picker.value);
    renderKeyIndicators();
    renderAllCharts();
  });
}

function initChartToggles() {
  document.querySelectorAll('[data-chart-toggle]').forEach((button) => {
    button.addEventListener('click', () => {
      const key = button.getAttribute('data-chart-toggle');
      chartKinds[key] = chartKinds[key] === 'line' ? 'bar' : 'line';
      button.textContent = chartKinds[key] === 'line' ? 'Tampilkan batang' : 'Tampilkan garis';
      renderAllCharts();
    });
  });
}

function initRouter() {
  window.addEventListener('hashchange', () => showSection(currentRoute()));
  showSection(currentRoute());
}

initYearPicker();
renderKeyIndicators();
renderFactCards();
renderAllCharts();
initChartToggles();
initRegionsControls();
initRouter();
