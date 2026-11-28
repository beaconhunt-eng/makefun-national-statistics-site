// Tabel provinsi: pencarian, pengurutan, dan grafik lima provinsi terbesar.
// Semua angka berasal dari data.js; tabel dirender ulang setiap kali
// pencarian atau pengurutan berubah.

import { PROVINCES, PROVINCE_SOURCE, NATIONAL_POPULATION_2024 } from './data.js';
import { barChartSvg } from './charts.js';

let sortKey = 'population';
let sortDirection = -1;
let searchText = '';

function shareOfNational(population) {
  return (population / NATIONAL_POPULATION_2024) * 100;
}

function compareRows(a, b) {
  if (sortKey === 'name') return a.name.localeCompare(b.name, 'id') * sortDirection;
  if (sortKey === 'island') return a.island.localeCompare(b.island, 'id') * sortDirection;
  return (a.population - b.population) * sortDirection;
}

function filteredProvinces() {
  const needle = searchText.trim().toLowerCase();
  const rows = PROVINCES.filter((p) => {
    if (!needle) return true;
    return p.name.toLowerCase().includes(needle) || p.island.toLowerCase().includes(needle);
  });
  return rows.slice().sort(compareRows);
}

function renderTopProvincesChart() {
  const host = document.getElementById('top-provinces-chart');
  if (!host) return;
  const top = PROVINCES.slice().sort((a, b) => b.population - a.population).slice(0, 5);
  host.innerHTML = barChartSvg(
    top.map((p) => ({ label: p.name.replace('Jawa ', 'J. ').replace('Sumatera ', 'S. '), value: p.population })),
    { title: 'Lima provinsi dengan penduduk terbanyak, 2024' },
  );
}

function renderProvinceRows() {
  const body = document.getElementById('province-rows');
  const count = document.getElementById('province-count');
  if (!body) return;
  const rows = filteredProvinces();
  if (rows.length === 0) {
    body.innerHTML = '<tr><td colspan="4" class="empty-row">Tidak ada provinsi yang cocok dengan pencarian. Coba kata lain.</td></tr>';
  } else {
    body.innerHTML = rows.map((p, i) => {
      const rank = sortKey === 'population' && sortDirection === -1
        ? PROVINCES.slice().sort((a, b) => b.population - a.population).indexOf(p) + 1
        : i + 1;
      return `<tr><td>${rank}</td><td>${p.name}</td><td>${p.island}</td>`
        + `<td class="num">${p.population.toLocaleString('id-ID', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</td>`
        + `<td class="num">${shareOfNational(p.population).toLocaleString('id-ID', { maximumFractionDigits: 1 })}%</td></tr>`;
    }).join('');
  }
  if (count) count.textContent = `Menampilkan ${rows.length} dari ${PROVINCES.length} provinsi`;
}

function markSortedHeader() {
  document.querySelectorAll('#province-table th[data-sort]').forEach((th) => {
    const key = th.getAttribute('data-sort');
    th.classList.toggle('sorted-asc', key === sortKey && sortDirection === 1);
    th.classList.toggle('sorted-desc', key === sortKey && sortDirection === -1);
    th.setAttribute('aria-sort', key === sortKey ? (sortDirection === 1 ? 'ascending' : 'descending') : 'none');
  });
}

export function renderRegionsSection() {
  const source = document.getElementById('province-source');
  if (source) source.textContent = `Sumber: ${PROVINCE_SOURCE}. Pangsa dihitung terhadap penduduk nasional 281,6 juta jiwa (BPS, 2024).`;
  renderTopProvincesChart();
  renderProvinceRows();
  markSortedHeader();
}

export function initRegionsControls() {
  const search = document.getElementById('province-search');
  if (search) {
    search.addEventListener('input', () => {
      searchText = search.value;
      renderProvinceRows();
    });
  }
  document.querySelectorAll('#province-table th[data-sort]').forEach((th) => {
    th.addEventListener('click', () => {
      const key = th.getAttribute('data-sort');
      if (key === sortKey) {
        sortDirection *= -1;
      } else {
        sortKey = key;
        sortDirection = key === 'name' || key === 'island' ? 1 : -1;
      }
      renderProvinceRows();
      markSortedHeader();
    });
  });
  const clear = document.getElementById('province-clear');
  if (clear) {
    clear.addEventListener('click', () => {
      searchText = '';
      if (search) search.value = '';
      renderProvinceRows();
    });
  }
}
