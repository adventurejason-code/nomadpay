const WIKI_BASE = 'https://en.wikipedia.org/api/rest_v1/page/summary';

// Returns a best-effort image URL for a destination name, or null.
export async function fetchDestinationImage(destination) {
  if (!destination) return null;

  // Build a prioritised list of search terms (most → least specific)
  const terms = buildSearchTerms(destination);

  for (const term of terms) {
    const url = await tryWikipedia(term);
    if (url) return url;
  }
  return null;
}

function buildSearchTerms(destination) {
  const terms = [];

  if (destination.isOther) {
    // Try the raw "Other" input, then its first word
    const raw = destination.label?.trim();
    if (raw) {
      terms.push(raw);
      const firstWord = raw.split(/[,\s]/)[0];
      if (firstWord && firstWord !== raw) terms.push(firstWord);
    }
    return terms;
  }

  // For curated destinations, parse the label "Region → Country → City"
  const parts = (destination.label || '')
    .split('→')
    .map((p) => p.trim())
    .filter(Boolean)
    .reverse(); // most specific first: [City, Country, Region]

  return parts;
}

async function tryWikipedia(term) {
  // Normalise: strip directional arrows, trim
  const cleaned = term.replace(/→/g, '').trim();
  if (!cleaned) return null;

  try {
    const res = await fetch(`${WIKI_BASE}/${encodeURIComponent(cleaned)}`);
    if (!res.ok) return null;
    const data = await res.json();
    // Prefer originalimage (full-res), fall back to thumbnail
    return data.originalimage?.source || data.thumbnail?.source || null;
  } catch {
    return null;
  }
}
