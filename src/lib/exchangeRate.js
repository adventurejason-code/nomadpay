const CACHE_KEY = 'nomadpay_rates_cache';
const API_BASE = 'https://api.exchangerate-api.com/v4/latest';

function loadCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveCache(base, rates, date) {
  try {
    const cache = loadCache();
    cache[base] = { rates, date };
    localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch {
    // localStorage unavailable — silent
  }
}

// Returns { rates, date, fromCache: bool }
export async function fetchRates(baseCurrency) {
  const base = baseCurrency.toUpperCase();
  try {
    const res = await fetch(`${API_BASE}/${base}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const date = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    saveCache(base, data.rates, date);
    return { rates: data.rates, date, fromCache: false };
  } catch {
    const cache = loadCache();
    if (cache[base]) {
      return { rates: cache[base].rates, date: cache[base].date, fromCache: true };
    }
    return { rates: null, date: null, fromCache: true };
  }
}

// How many units of homeCurrency = 1 USD
// If home is USD, rate = 1
export function getUSDRate(rates, homeCurrency) {
  if (!rates) return 1;
  if (homeCurrency === 'USD') return 1;
  // rates are expressed as: 1 USD = X of each currency
  // So 1 homeCurrency = (1 / rates[homeCurrency]) USD
  // We want: how many homeCurrency = 1 USD → rates[homeCurrency]
  return rates[homeCurrency] ?? 1;
}

// Convert USD amount to home currency
export function usdToHome(amountUSD, rates, homeCurrency) {
  const rate = getUSDRate(rates, homeCurrency);
  return amountUSD * rate;
}

// Convert USD amount to destination currency
export function usdToDest(amountUSD, rates, destCurrency) {
  if (!rates || destCurrency === 'USD') return amountUSD;
  return amountUSD * (rates[destCurrency] ?? 1);
}

// Formatted live rate string
export function liveRateLabel(rates, homeCurrency, destCurrency) {
  if (!rates) return null;
  if (homeCurrency === destCurrency) return null;
  const homePerUSD = rates[homeCurrency] ?? 1;
  const destPerUSD = rates[destCurrency] ?? 1;
  const homePerDest = homePerUSD / destPerUSD;
  return `1 ${destCurrency} = ${homePerDest.toFixed(4)} ${homeCurrency}`;
}
