import { useState } from 'react';
import { DESTINATIONS } from '../data/destinations.js';

export default function OriginSelector({ value, onChange }) {
  // value: { regionId, countryId, tier, label }
  const [region, setRegion] = useState(value?.regionId || '');
  const [country, setCountry] = useState(value?.countryId || '');

  const selectedRegion = DESTINATIONS.find((r) => r.id === region);

  function handleRegion(val) {
    setRegion(val);
    setCountry('');
    onChange(null);
  }

  function handleCountry(val) {
    setCountry(val);
    const reg = DESTINATIONS.find((r) => r.id === region);
    const cou = reg?.countries.find((c) => c.id === val);
    if (cou) {
      onChange({
        regionId: region,
        countryId: val,
        tier: cou.tier,
        label: `${reg.name} — ${cou.name}`,
      });
    }
  }

  const selectClass = "w-full min-h-[44px] px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 appearance-none focus:outline-none focus:ring-2 focus:ring-sky-400 cursor-pointer text-sm font-medium";

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">
        Departing From
      </label>

      <select
        value={region}
        onChange={(e) => handleRegion(e.target.value)}
        className={selectClass}
      >
        <option value="" disabled>Select your region</option>
        {DESTINATIONS.map((r) => (
          <option key={r.id} value={r.id}>{r.name}</option>
        ))}
      </select>

      {region && (
        <select
          value={country}
          onChange={(e) => handleCountry(e.target.value)}
          className={selectClass}
        >
          <option value="" disabled>Select your country</option>
          {selectedRegion?.countries.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      )}
    </div>
  );
}
