import {
  TIERS,
  EXPERIENCE_MULTIPLIERS,
  CATEGORY_ALLOCATIONS,
  GLOBAL_AVERAGE_TIER,
  OTHER_KEYWORD_MAP,
  getPerDayCost,
} from '../data/destinations.js';

export function normalizeDays(duration, unit) {
  return unit === 'weeks' ? duration * 7 : duration;
}

// Returns { tier, label, matched: bool }
export function matchOtherDestination(input) {
  const lower = input.toLowerCase().trim();
  for (const entry of OTHER_KEYWORD_MAP) {
    if (entry.keywords.some((kw) => lower.includes(kw))) {
      return { tier: entry.tier, label: entry.label, matched: true };
    }
  }
  return { tier: GLOBAL_AVERAGE_TIER, label: null, matched: false };
}

// node: { tier, tierMultiplier? } — either a city, country, or synthetic "other" node
// flightCostUSD: optional round-trip flight estimate to add to the total
export function calcViability({ node, days, budget, experienceType, rate, flightCostUSD = 0 }) {
  const perDayBase = getPerDayCost(node);
  const multiplier = EXPERIENCE_MULTIPLIERS[experienceType];
  const perDayEstimate = perDayBase * multiplier;
  const localTotalUSD = perDayEstimate * days;
  const estimatedTotalUSD = localTotalUSD + flightCostUSD;

  // Convert budget from home currency to USD for comparison
  // rate = how many home-currency units per 1 USD
  const budgetUSD = budget / rate;

  const ratio = estimatedTotalUSD / budgetUSD;

  let status;
  if (ratio <= 0.85) status = 'viable';
  else if (ratio <= 1.15) status = 'tight';
  else status = 'not-viable';

  // Breakdown in USD
  const alloc = CATEGORY_ALLOCATIONS[experienceType];
  const breakdown = {
    accommodation: estimatedTotalUSD * alloc.accommodation,
    food: estimatedTotalUSD * alloc.food,
    transport: estimatedTotalUSD * alloc.transport,
    activities: estimatedTotalUSD * alloc.activities,
    misc: estimatedTotalUSD * alloc.misc,
  };

  // Revision suggestions — raw amounts in USD, formatted by the component
  const suggestions = [];
  if (status === 'tight' || status === 'not-viable') {
    const fittingDays = Math.floor(budgetUSD / perDayEstimate);
    if (fittingDays > 0 && fittingDays < days) {
      suggestions.push({ type: 'duration', fittingDays, experienceType });
    }

    const tiers = ['Luxurious', 'Rural Chic', 'Rustic', 'Dirtbag Roadtrip'];
    const currentIdx = tiers.indexOf(experienceType);
    if (currentIdx < tiers.length - 1) {
      const lowerTier = tiers[currentIdx + 1];
      const lowerPerDayUSD = perDayBase * EXPERIENCE_MULTIPLIERS[lowerTier];
      const lowerTotalUSD = lowerPerDayUSD * days;
      const lowerRatio = lowerTotalUSD / budgetUSD;
      suggestions.push({ type: 'tier', lowerTier, lowerPerDayUSD, lowerTotalUSD, lowerRatio });
    }

    if (status === 'not-viable') {
      suggestions.push({ type: 'budget', additionalUSD: estimatedTotalUSD - budgetUSD });
    }
  }

  return {
    status,
    estimatedTotalUSD,
    localTotalUSD,
    flightCostUSD,
    perDayEstimate,
    breakdown,
    suggestions,
    ratio,
  };
}

export function formatMoney(amount, currency) {
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toFixed(2)}`;
  }
}

// Infer home currency from navigator.language
export function detectHomeCurrency() {
  try {
    const locale = navigator.language || 'en-US';
    const region = locale.split('-')[1]?.toUpperCase();
    const map = {
      US: 'USD', GB: 'GBP', AU: 'AUD', CA: 'CAD', NZ: 'NZD',
      JP: 'JPY', CN: 'CNY', KR: 'KRW', IN: 'INR', SG: 'SGD',
      HK: 'HKD', TW: 'TWD', TH: 'THB', MX: 'MXN', BR: 'BRL',
      AR: 'ARS', CO: 'COP', PE: 'PEN', CL: 'CLP', ZA: 'ZAR',
      NG: 'NGN', KE: 'KES', EG: 'EGP', MA: 'MAD', AE: 'AED',
      SA: 'SAR', TR: 'TRY', IL: 'ILS', CH: 'CHF', SE: 'SEK',
      NO: 'NOK', DK: 'DKK', PL: 'PLN', CZ: 'CZK', HU: 'HUF',
      RO: 'RON', PH: 'PHP', ID: 'IDR', MY: 'MYR', VN: 'VND',
    };
    // Euro zone
    const euroZone = ['DE', 'FR', 'IT', 'ES', 'PT', 'NL', 'BE', 'AT', 'FI', 'IE', 'GR', 'SK', 'SI', 'EE', 'LV', 'LT', 'LU', 'CY', 'MT'];
    if (euroZone.includes(region)) return 'EUR';
    return map[region] || 'USD';
  } catch {
    return 'USD';
  }
}

export const COMMON_CURRENCIES = [
  'USD','EUR','GBP','AUD','CAD','NZD','JPY','CHF','CNY','INR','SGD','HKD',
  'KRW','THB','MXN','BRL','ARS','COP','ZAR','NGN','KES','EGP','MAD','AED',
  'SAR','TRY','SEK','NOK','DKK','PLN','CZK','HUF','RON','PHP','IDR','MYR',
  'VND','TWD','PKR','BDT','NPR','LKR','ILS','QAR','KWD','OMR','BHD','JOD',
  'CRC','GTQ','PEN','CLP','BOB','PYG','UYU','FJD','XOF','XAF','GHS','TZS',
  'UGX','RWF','ETB','DZD','TND','LYD','CUP',
];
