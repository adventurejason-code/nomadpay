import { useState, useRef, useEffect } from 'react';
import { DESTINATIONS } from '../data/destinations.js';
import { matchOtherDestination } from '../lib/calculate.js';

function NativeSelect({ value, onChange, children, placeholder }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full min-h-[44px] px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 appearance-none focus:outline-none focus:ring-2 focus:ring-sky-400 cursor-pointer text-sm font-medium"
    >
      <option value="" disabled>{placeholder}</option>
      {children}
    </select>
  );
}

export default function DestinationSelector({ value, onChange }) {
  const [region, setRegion] = useState(value?.regionId || '');
  const [country, setCountry] = useState(value?.countryId || '');
  const [city, setCity] = useState(value?.cityId || '');
  const [showOther, setShowOther] = useState(value?.isOther || false);
  const [otherInput, setOtherInput] = useState(value?.other || '');
  const otherRef = useRef(null);

  const selectedRegion = DESTINATIONS.find((r) => r.id === region);
  const selectedCountry = selectedRegion?.countries.find((c) => c.id === country);
  const cities = selectedCountry?.cities || [];

  function buildNode(regionId, countryId, cityId) {
    const reg = DESTINATIONS.find((r) => r.id === regionId);
    const cou = reg?.countries.find((c) => c.id === countryId);
    const cit = cou?.cities.find((ci) => ci.id === cityId);
    return cit || cou || null;
  }

  function buildLabel(regionId, countryId, cityId) {
    const reg = DESTINATIONS.find((r) => r.id === regionId);
    const cou = reg?.countries.find((c) => c.id === countryId);
    const cit = cou?.cities.find((ci) => ci.id === cityId);
    return [reg?.name, cou?.name, cit?.name].filter(Boolean).join(' → ');
  }

  function handleRegion(val) {
    if (val === '__other__') {
      setShowOther(true);
      setRegion(''); setCountry(''); setCity('');
      onChange(null);
      return;
    }
    setShowOther(false);
    setOtherInput('');
    setRegion(val); setCountry(''); setCity('');
    onChange(null);
  }

  function handleCountry(val) {
    if (val === '__other__') {
      setShowOther(true);
      setCountry(''); setCity('');
      onChange(null);
      return;
    }
    setCountry(val); setCity('');
    const node = buildNode(region, val, '');
    if (node) onChange({ node, label: buildLabel(region, val, ''), regionId: region, countryId: val, cityId: '' });
  }

  function handleCity(val) {
    if (val === '__other__') {
      setShowOther(true);
      setCity('');
      onChange(null);
      return;
    }
    setCity(val);
    const node = buildNode(region, country, val);
    if (node) onChange({ node, label: buildLabel(region, country, val), regionId: region, countryId: country, cityId: val });
  }

  function handleOtherSubmit() {
    if (!otherInput.trim()) return;
    const { tier, label, matched } = matchOtherDestination(otherInput);
    const syntheticNode = { tier, tierMultiplier: 1, currency: 'USD', accentColor: null, name: otherInput.trim() };
    const notice = matched
      ? `Estimated using ${label} cost tier.`
      : "We couldn't identify this destination. Results are based on a global average — please verify and try again.";
    onChange({ node: syntheticNode, label: otherInput.trim(), other: otherInput.trim(), otherNotice: notice, isOther: true });
  }

  function handleOtherKeyDown(e) {
    if (e.key === 'Enter') handleOtherSubmit();
  }

  useEffect(() => {
    if (showOther && otherRef.current) otherRef.current.focus();
  }, [showOther]);

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Destination</label>

      <NativeSelect value={region} onChange={handleRegion} placeholder="Select a region">
        {DESTINATIONS.map((r) => (
          <option key={r.id} value={r.id}>{r.name}</option>
        ))}
        <option value="__other__">Other — enter custom destination</option>
      </NativeSelect>

      {region && !showOther && (
        <NativeSelect value={country} onChange={handleCountry} placeholder="Select a country">
          {selectedRegion?.countries.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
          <option value="__other__">Other</option>
        </NativeSelect>
      )}

      {country && !showOther && cities.length > 0 && (
        <NativeSelect value={city} onChange={handleCity} placeholder="Select a city (optional)">
          {cities.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
          <option value="__other__">Other</option>
        </NativeSelect>
      )}

      {showOther && (
        <div className="space-y-2">
          <p className="text-xs text-slate-400">
            Enter a city, region, or country — e.g. <em>"Patagonia, Argentina"</em> or <em>"rural Vietnam"</em>
          </p>
          <div className="flex gap-2">
            <input
              ref={otherRef}
              type="text"
              value={otherInput}
              onChange={(e) => setOtherInput(e.target.value)}
              onKeyDown={handleOtherKeyDown}
              placeholder="e.g. rural Oaxaca, Mexico"
              className="flex-1 min-h-[44px] px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-400 text-sm"
            />
            <button
              onClick={handleOtherSubmit}
              disabled={!otherInput.trim()}
              className="min-h-[44px] px-4 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-semibold text-sm disabled:opacity-40 transition-colors"
            >
              Use
            </button>
          </div>
          <button
            onClick={() => { setShowOther(false); setOtherInput(''); setRegion(''); setCountry(''); setCity(''); onChange(null); }}
            className="text-xs text-slate-400 hover:text-slate-600 underline"
          >
            ← Back to list
          </button>
        </div>
      )}
    </div>
  );
}
