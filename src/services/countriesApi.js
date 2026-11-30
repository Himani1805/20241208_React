import axios from "axios";

const DATA_URLS = [
  "https://cdn.jsdelivr.net/gh/mledoze/countries@master/dist/countries.json",
  "https://raw.githubusercontent.com/mledoze/countries/master/dist/countries.json",
];

let cache = null;
let inflight = null;

function flagUrl(cca2) {
  if (!cca2) return "";
  return `https://flagcdn.com/w320/${String(cca2).toLowerCase()}.png`;
}

function normalizeCountry(raw) {
  const cca2 = raw.cca2 || raw.alpha2Code || "";
  const cca3 = raw.cca3 || raw.alpha3Code || cca2;
  const nameCommon = raw.name?.common || raw.name?.official || String(raw.name || "Unknown");
  const official = raw.name?.official || nameCommon;

  return {
    name: {
      common: nameCommon,
      official,
      nativeName: raw.name?.native || raw.name?.nativeName || {},
    },
    flags: {
      png: flagUrl(cca2),
      svg: cca2 ? `https://flagcdn.com/${String(cca2).toLowerCase()}.svg` : "",
      alt: `${nameCommon} flag`,
    },
    population: Number(raw.population) || 0,
    region: raw.region || "",
    subregion: raw.subregion || "",
    capital: Array.isArray(raw.capital) ? raw.capital : raw.capital ? [raw.capital] : [],
    cca2,
    cca3,
    currencies: raw.currencies || {},
    languages: raw.languages || {},
    borders: Array.isArray(raw.borders) ? raw.borders : [],
    area: Number(raw.area) || 0,
  };
}

async function fetchRaw() {
  let lastError;
  for (const url of DATA_URLS) {
    try {
      const { data } = await axios.get(url, { timeout: 25000 });
      if (Array.isArray(data) && data.length > 0) return data;
      lastError = new Error("Empty country dataset");
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError || new Error("Failed to load countries");
}

export async function getAllCountries() {
  if (cache) return cache;
  if (inflight) return inflight;

  inflight = (async () => {
    const raw = await fetchRaw();
    cache = raw.map(normalizeCountry).sort((a, b) => a.name.common.localeCompare(b.name.common));
    return cache;
  })();

  try {
    return await inflight;
  } finally {
    inflight = null;
  }
}

export async function getCountryByName(countryName) {
  const all = await getAllCountries();
  const target = decodeURIComponent(String(countryName || "")).trim().toLowerCase();
  return (
    all.find((c) => c.name.common.toLowerCase() === target) ||
    all.find((c) => c.name.official.toLowerCase() === target) ||
    all.find((c) => c.name.common.toLowerCase().includes(target)) ||
    null
  );
}
