// Data statistik Indonesia untuk NusaData.
// Setiap angka dibulatkan dan disertai sumber serta tahunnya.
// Sumber utama: Badan Pusat Statistik (BPS), Bank Dunia, dan
// Survei Status Gizi Indonesia (SSGI) Kementerian Kesehatan.

export const SITE_NAME = 'NusaData';
export const SITE_TAGLINE = 'Statistik Indonesia, terbuka untuk semua';

// Tahun yang tersedia pada pemilih tahun di seluruh situs.
export const YEARS = [2020, 2021, 2022, 2023, 2024];

// Deret tahunan. Nilai dibulatkan ke satu desimal agar mudah dibaca;
// sumber dan tahun tampil di layar pada setiap kartu dan grafik.
export const YEARLY = {
  // Jumlah penduduk, juta jiwa, BPS (estimasi pertengahan tahun).
  populationMillions: { 2020: 270.2, 2021: 272.5, 2022: 275.8, 2023: 278.7, 2024: 281.6 },
  // Pertumbuhan ekonomi, persen tahunan, BPS.
  gdpGrowthPercent: { 2020: -2.07, 2021: 3.7, 2022: 5.31, 2023: 5.05, 2024: 5.03 },
  // Inflasi tahunan (Desember ke Desember), persen, BPS.
  inflationPercent: { 2020: 1.68, 2021: 1.87, 2022: 5.51, 2023: 2.61, 2024: 1.57 },
  // Tingkat pengangguran terbuka, persen, Agustus, BPS.
  unemploymentPercent: { 2020: 7.07, 2021: 6.49, 2022: 5.86, 2023: 5.45, 2024: 4.91 },
  // Penduduk miskin, persen, September, BPS.
  povertyPercent: { 2020: 10.19, 2021: 9.71, 2022: 9.57, 2023: 9.36, 2024: 8.57 },
  // Indeks Pembangunan Manusia (skala 0-100), BPS.
  humanDevelopmentIndex: { 2020: 71.94, 2021: 72.29, 2022: 72.91, 2023: 74.39, 2024: 75.02 },
  // Prevalensi stunting balita, persen, SSGI Kementerian Kesehatan.
  stuntingPercent: { 2021: 24.4, 2022: 21.6, 2023: 21.5, 2024: 19.8 },
};

// Angka tunggal yang tidak punya deret tahunan lengkap.
export const FACTS = {
  gdpNominalRupiahTrillion: { value: 22139, year: 2024, source: 'BPS' },
  gdpNominalUsdTrillion: { value: 1.37, year: 2023, source: 'Bank Dunia' },
  gdpPerCapitaUsd: { value: 4900, year: 2023, source: 'Bank Dunia' },
  lifeExpectancyYears: { value: 74, year: 2024, source: 'BPS' },
  literacyPercent: { value: 96, year: 2023, source: 'BPS' },
  meanSchoolingYears: { value: 9, year: 2024, source: 'BPS' },
  labourForceMillions: { value: 152, year: 2024, source: 'BPS, Agustus' },
  labourParticipationPercent: { value: 71, year: 2024, source: 'BPS, Agustus' },
  informalWorkersPercent: { value: 59, year: 2024, source: 'BPS, Agustus' },
  landAreaKm2: { value: 1900000, year: 2024, source: 'BPS' },
  islandCount: { value: 17500, year: 2024, source: 'BPS' },
  densityPerKm2: { value: 147, year: 2024, source: 'BPS' },
};

// Struktur umur penduduk, persen, Bank Dunia 2023 (dibulatkan).
export const AGE_GROUPS = [
  { label: '0-14 tahun', percent: 24, note: 'anak' },
  { label: '15-64 tahun', percent: 69, note: 'usia kerja' },
  { label: '65 tahun ke atas', percent: 7, note: 'lansia' },
];

// Penduduk per provinsi, juta jiwa, perkiraan BPS pertengahan 2024,
// dibulatkan ke satu desimal. Jumlah seluruh provinsi sekitar 282 juta,
// selisih dengan angka nasional semata-mata karena pembulatan.
export const PROVINCES = [
  { name: 'Jawa Barat', island: 'Jawa', population: 49.9 },
  { name: 'Jawa Timur', island: 'Jawa', population: 41.8 },
  { name: 'Jawa Tengah', island: 'Jawa', population: 37.9 },
  { name: 'Sumatera Utara', island: 'Sumatera', population: 15.6 },
  { name: 'Banten', island: 'Jawa', population: 12.4 },
  { name: 'DKI Jakarta', island: 'Jawa', population: 10.6 },
  { name: 'Sulawesi Selatan', island: 'Sulawesi', population: 9.4 },
  { name: 'Lampung', island: 'Sumatera', population: 9.3 },
  { name: 'Sumatera Selatan', island: 'Sumatera', population: 9.0 },
  { name: 'Riau', island: 'Sumatera', population: 6.9 },
  { name: 'Sumatera Barat', island: 'Sumatera', population: 6.0 },
  { name: 'Kalimantan Barat', island: 'Kalimantan', population: 5.8 },
  { name: 'Nusa Tenggara Timur', island: 'Bali dan Nusa Tenggara', population: 5.7 },
  { name: 'Aceh', island: 'Sumatera', population: 5.6 },
  { name: 'Nusa Tenggara Barat', island: 'Bali dan Nusa Tenggara', population: 5.6 },
  { name: 'Bali', island: 'Bali dan Nusa Tenggara', population: 4.4 },
  { name: 'Kalimantan Selatan', island: 'Kalimantan', population: 4.3 },
  { name: 'Kalimantan Timur', island: 'Kalimantan', population: 4.0 },
  { name: 'DIY Yogyakarta', island: 'Jawa', population: 3.8 },
  { name: 'Jambi', island: 'Sumatera', population: 3.7 },
  { name: 'Sulawesi Tengah', island: 'Sulawesi', population: 3.1 },
  { name: 'Kalimantan Tengah', island: 'Kalimantan', population: 2.8 },
  { name: 'Sulawesi Tenggara', island: 'Sulawesi', population: 2.8 },
  { name: 'Sulawesi Utara', island: 'Sulawesi', population: 2.7 },
  { name: 'Kepulauan Riau', island: 'Sumatera', population: 2.2 },
  { name: 'Bengkulu', island: 'Sumatera', population: 2.1 },
  { name: 'Maluku', island: 'Maluku dan Papua', population: 2.0 },
  { name: 'Sulawesi Barat', island: 'Sulawesi', population: 1.6 },
  { name: 'Kepulauan Bangka Belitung', island: 'Sumatera', population: 1.5 },
  { name: 'Papua Pegunungan', island: 'Maluku dan Papua', population: 1.5 },
  { name: 'Maluku Utara', island: 'Maluku dan Papua', population: 1.4 },
  { name: 'Papua Tengah', island: 'Maluku dan Papua', population: 1.4 },
  { name: 'Gorontalo', island: 'Sulawesi', population: 1.2 },
  { name: 'Papua Barat', island: 'Maluku dan Papua', population: 1.2 },
  { name: 'Papua', island: 'Maluku dan Papua', population: 1.1 },
  { name: 'Kalimantan Utara', island: 'Kalimantan', population: 0.7 },
  { name: 'Papua Barat Daya', island: 'Maluku dan Papua', population: 0.6 },
  { name: 'Papua Selatan', island: 'Maluku dan Papua', population: 0.5 },
];

export const PROVINCE_SOURCE = 'BPS, perkiraan pertengahan 2024 (dibulatkan ke 0,1 juta jiwa)';
export const NATIONAL_POPULATION_2024 = 281.6;
