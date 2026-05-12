// Maps destination cost tiers to flight regions
export const FLIGHT_REGION_MAP = {
  'western-europe':    'europe',
  'eastern-europe':    'europe',
  'north-america':     'north-america',
  'latin-america-budget': 'latin-america',
  'latin-america-mid': 'latin-america',
  'southeast-asia':    'southeast-asia',
  'east-asia':         'east-asia',
  'south-asia':        'south-asia',
  'middle-east':       'middle-east',
  'africa-budget':     'africa',
  'africa-mid':        'africa',
  'oceania':           'oceania',
  'global-average':    'north-america',
};

// Base round-trip economy fares in USD between flight regions.
// Symmetric — matrix[A][B] === matrix[B][A].
export const FLIGHT_COST_MATRIX = {
  'north-america': {
    'north-america':  350,
    'europe':         750,
    'latin-america':  500,
    'southeast-asia': 950,
    'east-asia':      850,
    'south-asia':     950,
    'middle-east':    900,
    'africa':        1050,
    'oceania':       1100,
  },
  'europe': {
    'north-america':  750,
    'europe':         200,
    'latin-america':  850,
    'southeast-asia': 700,
    'east-asia':      800,
    'south-asia':     650,
    'middle-east':    450,
    'africa':         650,
    'oceania':       1200,
  },
  'latin-america': {
    'north-america':  500,
    'europe':         850,
    'latin-america':  300,
    'southeast-asia':1100,
    'east-asia':     1000,
    'south-asia':    1100,
    'middle-east':   1100,
    'africa':        1250,
    'oceania':       1350,
  },
  'southeast-asia': {
    'north-america':  950,
    'europe':         700,
    'latin-america': 1100,
    'southeast-asia': 150,
    'east-asia':      300,
    'south-asia':     250,
    'middle-east':    550,
    'africa':         900,
    'oceania':        700,
  },
  'east-asia': {
    'north-america':  850,
    'europe':         800,
    'latin-america': 1000,
    'southeast-asia': 300,
    'east-asia':      200,
    'south-asia':     400,
    'middle-east':    700,
    'africa':        1000,
    'oceania':        600,
  },
  'south-asia': {
    'north-america':  950,
    'europe':         650,
    'latin-america': 1100,
    'southeast-asia': 250,
    'east-asia':      400,
    'south-asia':     150,
    'middle-east':    450,
    'africa':         800,
    'oceania':        900,
  },
  'middle-east': {
    'north-america':  900,
    'europe':         450,
    'latin-america': 1100,
    'southeast-asia': 550,
    'east-asia':      700,
    'south-asia':     450,
    'middle-east':    200,
    'africa':         650,
    'oceania':       1200,
  },
  'africa': {
    'north-america': 1050,
    'europe':         650,
    'latin-america': 1250,
    'southeast-asia': 900,
    'east-asia':     1000,
    'south-asia':     800,
    'middle-east':    650,
    'africa':         400,
    'oceania':       1400,
  },
  'oceania': {
    'north-america': 1100,
    'europe':        1200,
    'latin-america': 1350,
    'southeast-asia': 700,
    'east-asia':      600,
    'south-asia':     900,
    'middle-east':   1200,
    'africa':        1400,
    'oceania':        300,
  },
};

// Season multipliers by month (1 = January, 12 = December)
export const SEASON_MULTIPLIERS = {
  1:  0.85, // January   — off-peak
  2:  0.85, // February  — off-peak
  3:  0.90, // March     — shoulder
  4:  1.00, // April     — shoulder
  5:  1.05, // May       — shoulder/rising
  6:  1.30, // June      — peak
  7:  1.40, // July      — peak (highest)
  8:  1.30, // August    — peak
  9:  1.00, // September — shoulder
  10: 0.95, // October   — shoulder
  11: 0.85, // November  — off-peak
  12: 1.25, // December  — peak (holidays)
};

export const SEASON_LABELS = {
  1: 'Off-peak', 2: 'Off-peak', 3: 'Shoulder', 4: 'Shoulder',
  5: 'Shoulder', 6: 'Peak', 7: 'Peak', 8: 'Peak',
  9: 'Shoulder', 10: 'Shoulder', 11: 'Off-peak', 12: 'Peak',
};

export const MONTHS = [
  { value: 1, label: 'January' }, { value: 2, label: 'February' },
  { value: 3, label: 'March' },   { value: 4, label: 'April' },
  { value: 5, label: 'May' },     { value: 6, label: 'June' },
  { value: 7, label: 'July' },    { value: 8, label: 'August' },
  { value: 9, label: 'September' },{ value: 10, label: 'October' },
  { value: 11, label: 'November' },{ value: 12, label: 'December' },
];

// Returns { estimatedUSD, seasonLabel, seasonMultiplier }
export function estimateFlightCost(originTier, destTier, month) {
  const originRegion = FLIGHT_REGION_MAP[originTier] ?? 'north-america';
  const destRegion   = FLIGHT_REGION_MAP[destTier]   ?? 'north-america';
  const base = FLIGHT_COST_MATRIX[originRegion]?.[destRegion] ?? 800;
  const multiplier = SEASON_MULTIPLIERS[month] ?? 1.0;
  return {
    estimatedUSD: Math.round(base * multiplier),
    seasonLabel: SEASON_LABELS[month] ?? 'Average',
    seasonMultiplier: multiplier,
  };
}
