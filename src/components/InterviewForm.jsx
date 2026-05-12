import { EXPERIENCE_TYPES } from '../data/destinations.js';
import { COMMON_CURRENCIES } from '../lib/calculate.js';
import { MONTHS } from '../data/flightCosts.js';
import DestinationSelector from './DestinationSelector.jsx';
import OriginSelector from './OriginSelector.jsx';

const EXPERIENCE_DESCRIPTIONS = {
  'Luxurious': 'Premium hotels, fine dining, private tours',
  'Rural Chic': 'Boutique stays, local restaurants, guided experiences',
  'Rustic': 'Hostels & guesthouses, street food, public transit',
  'Dirtbag Roadtrip': 'Camping, self-catered meals, hitch & local buses',
};

const selectClass = "w-full min-h-[44px] px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 appearance-none focus:outline-none focus:ring-2 focus:ring-sky-400 text-sm font-medium cursor-pointer";

export default function InterviewForm({ values, onChange, onSubmit, canSubmit }) {
  const { destination, origin, travelMonth, days, daysUnit, homeCurrency, budget, experienceType } = values;

  function set(key, val) {
    onChange({ ...values, [key]: val });
  }

  return (
    <div className="space-y-5">

      {/* Destination */}
      <DestinationSelector
        value={destination}
        onChange={(dest) => set('destination', dest)}
      />

      {/* Divider */}
      <div className="border-t border-slate-100" />

      {/* Origin + Travel Month */}
      <OriginSelector
        value={origin}
        onChange={(orig) => set('origin', orig)}
      />

      <div className="space-y-1.5">
        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">
          Travel Month
        </label>
        <select
          value={travelMonth || ''}
          onChange={(e) => set('travelMonth', parseInt(e.target.value))}
          className={selectClass}
        >
          <option value="" disabled>Select a month</option>
          {MONTHS.map((m) => (
            <option key={m.value} value={m.value}>{m.label}</option>
          ))}
        </select>
      </div>

      {/* Divider */}
      <div className="border-t border-slate-100" />

      {/* Duration */}
      <div className="space-y-1.5">
        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Trip Duration</label>
        <div className="flex gap-2">
          <input
            type="number"
            min="1"
            max="365"
            value={days}
            onChange={(e) => set('days', Math.max(1, parseInt(e.target.value) || 1))}
            className="w-24 min-h-[44px] px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-400 text-sm font-medium"
          />
          <div className="flex rounded-xl border border-slate-200 overflow-hidden">
            {['days', 'weeks'].map((u) => (
              <button
                key={u}
                onClick={() => set('daysUnit', u)}
                className={`min-h-[44px] px-5 text-sm font-semibold transition-colors ${
                  daysUnit === u
                    ? 'bg-sky-500 text-white'
                    : 'bg-white text-slate-500 hover:bg-slate-50'
                }`}
              >
                {u}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Home Currency */}
      <div className="space-y-1.5">
        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Home Currency</label>
        <select
          value={homeCurrency}
          onChange={(e) => set('homeCurrency', e.target.value)}
          className={selectClass}
        >
          {COMMON_CURRENCIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Budget */}
      <div className="space-y-1.5">
        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">
          Total Budget <span className="text-slate-400 normal-case font-normal">({homeCurrency})</span>
        </label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none font-medium">
            {getCurrencySymbol(homeCurrency)}
          </span>
          <input
            type="number"
            min="1"
            value={budget}
            onChange={(e) => set('budget', parseFloat(e.target.value) || '')}
            placeholder="e.g. 3000"
            className="w-full min-h-[44px] pl-8 pr-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-400 text-sm font-medium"
          />
        </div>
      </div>

      {/* Experience Type */}
      <div className="space-y-1.5">
        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Experience Type</label>
        <div className="grid grid-cols-2 gap-2">
          {EXPERIENCE_TYPES.map((type) => (
            <button
              key={type}
              onClick={() => set('experienceType', type)}
              className={`min-h-[44px] p-3 rounded-xl border text-left transition-all ${
                experienceType === type
                  ? 'border-sky-400 bg-sky-50 text-sky-900'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:border-slate-300'
              }`}
            >
              <div className="font-semibold text-sm">{type}</div>
              <div className="text-xs opacity-70 mt-0.5 leading-tight">{EXPERIENCE_DESCRIPTIONS[type]}</div>
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={onSubmit}
        disabled={!canSubmit}
        className="w-full min-h-[52px] rounded-xl font-bold text-base transition-all disabled:opacity-40 disabled:cursor-not-allowed bg-sky-500 text-white hover:bg-sky-600 active:scale-[0.98] shadow-lg shadow-sky-200"
      >
        Calculate Viability
      </button>
    </div>
  );
}

function getCurrencySymbol(code) {
  try {
    const formatted = new Intl.NumberFormat('en-US', { style: 'currency', currency: code, minimumFractionDigits: 0 }).format(0);
    return formatted.replace(/[\d,.\s]/g, '').trim() || code;
  } catch {
    return code;
  }
}
