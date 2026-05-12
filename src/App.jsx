import { useState } from 'react';
import InterviewForm from './components/InterviewForm.jsx';
import ResultsPanel from './components/ResultsPanel.jsx';
import { calcViability, normalizeDays, detectHomeCurrency } from './lib/calculate.js';
import { fetchRates, getUSDRate } from './lib/exchangeRate.js';
import { fetchDestinationImage } from './lib/destinationImage.js';
import { estimateFlightCost } from './data/flightCosts.js';

const LS_KEY = 'nomadpay_inputs';

function loadSaved() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveInputs(values) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(values));
  } catch {}
}

const DEFAULT_VALUES = {
  destination: null,
  origin: null,
  travelMonth: null,
  days: 7,
  daysUnit: 'days',
  homeCurrency: detectHomeCurrency(),
  budget: '',
  experienceType: '',
};

export default function App() {
  const saved = loadSaved();
  const [values, setValues] = useState(saved || DEFAULT_VALUES);
  const [result, setResult] = useState(null);
  const [rates, setRates] = useState(null);
  const [rateDate, setRateDate] = useState(null);
  const [rateFromCache, setRateFromCache] = useState(false);
  const [loading, setLoading] = useState(false);
  const [bgImage, setBgImage] = useState(null);
  const [bgLoaded, setBgLoaded] = useState(false);

  const destination = values.destination;

  const canSubmit =
    !!destination?.node &&
    values.days > 0 &&
    values.homeCurrency &&
    parseFloat(values.budget) > 0 &&
    !!values.experienceType;

  function handleChange(newValues) {
    setValues(newValues);
    saveInputs(newValues);
    setResult(null);
    if (newValues.destination?.label !== values.destination?.label) {
      setBgImage(null);
      setBgLoaded(false);
    }
  }

  async function handleSubmit() {
    if (!canSubmit) return;
    setLoading(true);

    const { rates: r, date, fromCache } = await fetchRates(values.homeCurrency);
    setRates(r);
    setRateDate(date);
    setRateFromCache(fromCache);

    const days = normalizeDays(values.days, values.daysUnit);
    const rate = getUSDRate(r, values.homeCurrency);

    // Estimate flight cost if origin and travel month are provided
    let flightCostUSD = 0;
    if (values.origin?.tier && destination?.node?.tier && values.travelMonth) {
      const flight = estimateFlightCost(values.origin.tier, destination.node.tier, values.travelMonth);
      flightCostUSD = flight.estimatedUSD;
    }

    const res = calcViability({
      node: destination.node,
      days,
      budget: parseFloat(values.budget),
      experienceType: values.experienceType,
      rate,
      flightCostUSD,
    });

    setResult(res);
    setLoading(false);

    setBgImage(null);
    setBgLoaded(false);
    fetchDestinationImage(destination).then((url) => {
      if (url) setBgImage(url);
    });

    setTimeout(() => {
      document.getElementById('results')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  }

  const days = normalizeDays(values.days, values.daysUnit);

  return (
    <div className="min-h-screen relative bg-slate-100">

      {/* Destination photo — fades in after calculation */}
      {bgImage && (
        <img
          key={bgImage}
          src={bgImage}
          alt=""
          aria-hidden="true"
          onLoad={() => setBgLoaded(true)}
          onError={() => setBgImage(null)}
          className="fixed inset-0 w-full h-full object-cover pointer-events-none"
          style={{ zIndex: 0, opacity: bgLoaded ? 1 : 0, transition: 'opacity 1.2s ease' }}
        />
      )}

      {/* Light wash overlay — keeps the page bright when image is present */}
      {bgLoaded && (
        <div
          className="fixed inset-0 pointer-events-none"
          style={{ zIndex: 1, background: 'rgba(241,245,249,0.55)', transition: 'opacity 1s ease' }}
        />
      )}

      {/* Content */}
      <div className="relative flex flex-col items-center px-4 py-10 pb-16 min-h-screen" style={{ zIndex: 2 }}>

        {/* Header */}
        <header className="w-full max-w-lg mb-8 text-center">
          <div className="inline-flex items-center gap-2 mb-1">
            <span className="text-3xl font-black tracking-tight text-slate-900">Nomad</span>
            <span className="text-3xl font-black tracking-tight text-sky-500">Pay</span>
          </div>
          <p className="text-slate-500 text-sm">Is your trip budget realistic?</p>
        </header>

        <div className="w-full max-w-lg space-y-4">

          {/* Form card */}
          <div className="rounded-2xl bg-white/95 shadow-xl border border-slate-200 p-6">
            <InterviewForm
              values={values}
              onChange={handleChange}
              onSubmit={handleSubmit}
              canSubmit={canSubmit && !loading}
            />
            {loading && (
              <p className="mt-4 text-center text-slate-400 text-sm animate-pulse">
                Fetching live rates…
              </p>
            )}
          </div>

          {/* Results */}
          {result && (
            <div id="results">
              <ResultsPanel
                result={result}
                destination={destination}
                origin={values.origin}
                travelMonth={values.travelMonth}
                homeCurrency={values.homeCurrency}
                days={days}
                budget={values.budget}
                experienceType={values.experienceType}
                rates={rates}
                rateDate={rateDate}
                rateFromCache={rateFromCache}
              />
            </div>
          )}
        </div>

        <footer className="mt-12 text-slate-400 text-xs text-center">
          NomadPay · Client-side only · No data sent to any server
        </footer>
      </div>
    </div>
  );
}
