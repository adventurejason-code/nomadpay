import { formatMoney } from '../lib/calculate.js';
import { usdToHome, usdToDest, liveRateLabel } from '../lib/exchangeRate.js';
import { MONTHS, SEASON_LABELS } from '../data/flightCosts.js';

const STATUS_CONFIG = {
  viable: {
    label: 'Viable',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    headingColor: 'text-emerald-700',
    badgeBg: 'bg-emerald-500',
    barColor: 'bg-emerald-500',
    icon: '✓',
  },
  tight: {
    label: 'Tight — but possible',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    headingColor: 'text-amber-700',
    badgeBg: 'bg-amber-500',
    barColor: 'bg-amber-400',
    icon: '~',
  },
  'not-viable': {
    label: 'Not viable on this budget',
    bg: 'bg-red-50',
    border: 'border-red-200',
    headingColor: 'text-red-700',
    badgeBg: 'bg-red-500',
    barColor: 'bg-red-500',
    icon: '✕',
  },
};

const CATEGORY_LABELS = {
  accommodation: 'Accommodation',
  food: 'Food & Drink',
  transport: 'Local Transport',
  activities: 'Activities & Entertainment',
  misc: 'Miscellaneous Buffer',
};

const CATEGORY_ICONS = {
  accommodation: '🏨',
  food: '🍜',
  transport: '🚌',
  activities: '🎭',
  misc: '💼',
};

// Formats a USD amount in both home and destination currencies.
// Omits the destination amount when it equals home (same currency).
function dual(usdAmount, rates, homeCurrency, destCurrency) {
  const homeAmt = usdToHome(usdAmount, rates, homeCurrency);
  const destAmt = usdToDest(usdAmount, rates, destCurrency);
  const homeStr = formatMoney(homeAmt, homeCurrency);
  if (homeCurrency === destCurrency || !rates) return { home: homeStr, dest: null };
  return { home: homeStr, dest: formatMoney(destAmt, destCurrency) };
}

function DualLine({ usdAmount, rates, homeCurrency, destCurrency, className = '' }) {
  const { home, dest } = dual(usdAmount, rates, homeCurrency, destCurrency);
  return (
    <span className={`tabular-nums ${className}`}>
      <span className="font-bold text-slate-900">{home}</span>
      {dest && <span className="text-slate-400 text-xs ml-1.5">/ {dest}</span>}
    </span>
  );
}

function SuggestionItem({ s, rates, homeCurrency, destCurrency }) {
  if (s.type === 'duration') {
    return (
      <div className="flex gap-3 text-sm text-slate-700">
        <span className="text-sky-400 flex-shrink-0 font-bold">→</span>
        <span>
          Reduce your trip to <strong>{s.fittingDays} day{s.fittingDays !== 1 ? 's' : ''}</strong> — your budget covers that at {s.experienceType} tier.
        </span>
      </div>
    );
  }

  if (s.type === 'tier') {
    const perDay = dual(s.lowerPerDayUSD, rates, homeCurrency, destCurrency);
    const total = dual(s.lowerTotalUSD, rates, homeCurrency, destCurrency);
    const fits = s.lowerRatio <= 1.0;
    return (
      <div className="flex gap-3 text-sm text-slate-700">
        <span className="text-sky-400 flex-shrink-0 font-bold">→</span>
        <span>
          Switch to <strong>{s.lowerTier}</strong> tier (
          <span className="tabular-nums font-semibold text-slate-900">{perDay.home}</span>
          {perDay.dest && <span className="text-slate-400 text-xs"> / {perDay.dest}</span>}
          /day) — estimated total{' '}
          <span className="tabular-nums font-semibold text-slate-900">{total.home}</span>
          {total.dest && <span className="text-slate-400 text-xs"> / {total.dest}</span>}
          {' '}{fits ? 'fits your budget' : 'reduces the gap'}.
        </span>
      </div>
    );
  }

  if (s.type === 'budget') {
    const add = dual(s.additionalUSD, rates, homeCurrency, destCurrency);
    return (
      <div className="flex gap-3 text-sm text-slate-700">
        <span className="text-sky-400 flex-shrink-0 font-bold">→</span>
        <span>
          You'd need approximately{' '}
          <span className="tabular-nums font-semibold text-slate-900">{add.home}</span>
          {add.dest && <span className="text-slate-400 text-xs"> / {add.dest}</span>}
          {' '}more to cover this trip as planned.
        </span>
      </div>
    );
  }

  return null;
}

export default function ResultsPanel({ result, destination, origin, travelMonth, homeCurrency, days, budget, experienceType, rates, rateDate, rateFromCache }) {
  if (!result) return null;

  const { status, estimatedTotalUSD, localTotalUSD, flightCostUSD, perDayEstimate, breakdown, suggestions } = result;
  const cfg = STATUS_CONFIG[status];
  const destCurrency = destination?.node?.currency || 'USD';
  const rateLabel = liveRateLabel(rates, homeCurrency, destCurrency);

  const budgetHome = parseFloat(budget);
  const budgetUSD = rates ? budgetHome / (rates[homeCurrency] ?? 1) : budgetHome;
  const estimatedHome = usdToHome(estimatedTotalUSD, rates, homeCurrency);

  const budgetDual    = dual(budgetUSD, rates, homeCurrency, destCurrency);
  const estimatedDual = dual(estimatedTotalUSD, rates, homeCurrency, destCurrency);
  const localDual     = dual(localTotalUSD, rates, homeCurrency, destCurrency);
  const flightDual    = flightCostUSD > 0 ? dual(flightCostUSD, rates, homeCurrency, destCurrency) : null;
  const perDayDual    = dual(perDayEstimate, rates, homeCurrency, destCurrency);

  const monthLabel = travelMonth ? MONTHS.find((m) => m.value === travelMonth)?.label : null;
  const seasonLabel = travelMonth ? SEASON_LABELS[travelMonth] : null;

  return (
    <div className="space-y-3">

      {/* Other destination notice */}
      {destination?.otherNotice && (
        <div className="px-4 py-3 rounded-xl border border-sky-200 bg-sky-50 text-sky-800 text-sm">
          {destination.otherNotice}
        </div>
      )}

      {/* Rate cache notice */}
      {rateFromCache && (
        <div className="px-4 py-3 rounded-xl border border-amber-200 bg-amber-50 text-amber-800 text-sm">
          {rates
            ? `Live rates unavailable — showing cached rate from ${rateDate}.`
            : 'Live rates unavailable and no cached rate found. Conversion values are hidden.'}
        </div>
      )}

      {/* Viability card */}
      <div className={`rounded-2xl border p-5 bg-white/95 shadow-lg ${cfg.border}`}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <div className={`text-xs font-bold uppercase tracking-widest mb-1 ${cfg.headingColor}`}>
              Trip Viability
            </div>
            <div className={`text-2xl font-black ${cfg.headingColor}`}>{cfg.label}</div>

            {/* Estimated total */}
            <div className="mt-2 space-y-0.5">
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Estimated Total</div>
              <div className="text-lg font-black text-slate-900 tabular-nums">
                {estimatedDual.home}
                {estimatedDual.dest && (
                  <span className="text-slate-400 text-sm font-semibold ml-2">/ {estimatedDual.dest}</span>
                )}
              </div>
              {flightDual && (
                <div className="text-xs text-slate-400 tabular-nums">
                  {localDual.home} local + {flightDual.home} flights
                </div>
              )}
            </div>

            {/* Per day */}
            <div className="text-slate-500 text-xs mt-1 tabular-nums">
              ~{perDayDual.home}
              {perDayDual.dest && <span className="text-slate-400"> / {perDayDual.dest}</span>}
              {' '}per day · {days} day{days !== 1 ? 's' : ''} · {experienceType}
            </div>
          </div>
          <span className={`w-11 h-11 rounded-full flex items-center justify-center font-black text-lg text-white flex-shrink-0 ${cfg.badgeBg}`}>
            {cfg.icon}
          </span>
        </div>

        {/* Budget vs estimated */}
        <div className="mt-4 pt-4 border-t border-slate-100">
          <div className="flex justify-between items-end mb-2">
            <div>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-0.5">Your Budget</div>
              <div className="text-sm font-bold text-slate-700 tabular-nums">
                {budgetDual.home}
                {budgetDual.dest && (
                  <span className="text-slate-400 font-semibold ml-1.5 text-xs">/ {budgetDual.dest}</span>
                )}
              </div>
            </div>
            <div className="text-xs text-slate-400 tabular-nums">
              {((estimatedHome / budgetHome) * 100).toFixed(0)}% used
            </div>
          </div>
          <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${cfg.barColor}`}
              style={{ width: `${Math.min(100, (estimatedHome / budgetHome) * 100).toFixed(1)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Spending breakdown */}
      {(status === 'viable' || status === 'tight') && rates && (
        <div className="rounded-2xl border border-slate-200 bg-white/95 shadow-lg p-5 space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Estimated Breakdown <span className="font-normal text-slate-300">(estimates only)</span>
          </div>
          {Object.entries(breakdown).map(([key, usd]) => {
            const { home, dest } = dual(usd, rates, homeCurrency, destCurrency);
            return (
              <div key={key} className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <span>{CATEGORY_ICONS[key]}</span>
                  <span>{CATEGORY_LABELS[key]}</span>
                </div>
                <span className="tabular-nums text-right">
                  <span className="font-semibold text-slate-900">{home}</span>
                  {dest && <span className="text-slate-400 text-xs ml-1.5">/ {dest}</span>}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* Getting There */}
      {flightDual && (
        <div className="rounded-2xl border border-slate-200 bg-white/95 shadow-lg p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">✈ Getting There</div>
            {monthLabel && (
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                seasonLabel === 'Peak' ? 'bg-red-100 text-red-600' :
                seasonLabel === 'Off-peak' ? 'bg-emerald-100 text-emerald-600' :
                'bg-amber-100 text-amber-600'
              }`}>
                {monthLabel} · {seasonLabel}
              </span>
            )}
          </div>
          <div className="flex items-center justify-between">
            <div className="text-sm text-slate-600">
              Round-trip flights
              {origin?.label && (
                <span className="text-slate-400 text-xs block">{origin.label} → {destination?.label?.split('→').pop().trim()}</span>
              )}
            </div>
            <span className="tabular-nums text-right">
              <span className="font-semibold text-slate-900">{flightDual.home}</span>
              {flightDual.dest && <span className="text-slate-400 text-xs ml-1.5">/ {flightDual.dest}</span>}
            </span>
          </div>
          <p className="text-xs text-slate-300">
            Estimated economy class. Prices vary by airline, booking window, and availability.
          </p>
        </div>
      )}

      {/* Revision suggestions */}
      {suggestions.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white/95 shadow-lg p-5 space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Revision Options</div>
          {suggestions.map((s, i) => (
            <SuggestionItem key={i} s={s} rates={rates} homeCurrency={homeCurrency} destCurrency={destCurrency} />
          ))}
        </div>
      )}

      {/* Exchange rate */}
      <div className="rounded-xl border border-slate-200 bg-white/95 px-4 py-3 text-xs space-y-1">
        {rateLabel && rates ? (
          <div className="flex items-center justify-between">
            <span className="text-slate-400">
              {rateFromCache ? 'Cached rate' : 'Live rate'} · ExchangeRate API
            </span>
            <span className="text-slate-700 font-semibold tabular-nums">{rateLabel}</span>
          </div>
        ) : (
          <span className="text-slate-400">Rates via ExchangeRate API (free tier, no key required)</span>
        )}
        {rateFromCache && rateDate && (
          <div className="text-amber-600">Cached from {rateDate} — live rates unavailable</div>
        )}
        {!rateFromCache && rateDate && (
          <div className="text-slate-300">Fetched {rateDate}</div>
        )}
      </div>

      <p className="text-slate-400 text-xs text-center px-4">
        All figures are estimates based on regional cost averages. Verify before booking.
      </p>
    </div>
  );
}
