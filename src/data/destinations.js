// Per-day cost tiers in USD (Rustic baseline)
export const TIERS = {
  'western-europe': 120,
  'eastern-europe': 55,
  'north-america': 130,
  'latin-america-budget': 35,
  'latin-america-mid': 65,
  'southeast-asia': 40,
  'east-asia': 80,
  'south-asia': 28,
  'middle-east': 90,
  'africa-budget': 30,
  'africa-mid': 60,
  'oceania': 140,
  'global-average': 70,
};

// Experience type multipliers applied to the tier base cost
export const EXPERIENCE_MULTIPLIERS = {
  'Luxurious': 3.5,
  'Rural Chic': 2.0,
  'Rustic': 1.0,
  'Dirtbag Roadtrip': 0.55,
};

// Spending category allocation percentages by experience type
export const CATEGORY_ALLOCATIONS = {
  'Luxurious': {
    accommodation: 0.45,
    food: 0.20,
    transport: 0.15,
    activities: 0.15,
    misc: 0.05,
  },
  'Rural Chic': {
    accommodation: 0.38,
    food: 0.22,
    transport: 0.15,
    activities: 0.18,
    misc: 0.07,
  },
  'Rustic': {
    accommodation: 0.32,
    food: 0.25,
    transport: 0.18,
    activities: 0.15,
    misc: 0.10,
  },
  'Dirtbag Roadtrip': {
    accommodation: 0.28,
    food: 0.28,
    transport: 0.22,
    activities: 0.12,
    misc: 0.10,
  },
};

export const EXPERIENCE_TYPES = ['Luxurious', 'Rural Chic', 'Rustic', 'Dirtbag Roadtrip'];

// Curated destination tree: regions → countries → cities
// Each leaf/node has: tier (key into TIERS), currency (ISO code), accentColor
export const DESTINATIONS = [
  {
    id: 'europe',
    name: 'Europe',
    countries: [
      {
        id: 'france',
        name: 'France',
        tier: 'western-europe',
        currency: 'EUR',
        accentColor: '#1a3a5c',
        cities: [
          { id: 'paris', name: 'Paris', tier: 'western-europe', currency: 'EUR', accentColor: '#8b6f47' },
          { id: 'nice', name: 'Nice', tier: 'western-europe', currency: 'EUR', accentColor: '#2b7a9a' },
          { id: 'lyon', name: 'Lyon', tier: 'western-europe', currency: 'EUR', accentColor: '#7a3b2e' },
          { id: 'bordeaux', name: 'Bordeaux', tier: 'western-europe', currency: 'EUR', accentColor: '#5c2d6e' },
        ],
      },
      {
        id: 'italy',
        name: 'Italy',
        tier: 'western-europe',
        currency: 'EUR',
        accentColor: '#2e6b3e',
        cities: [
          { id: 'rome', name: 'Rome', tier: 'western-europe', currency: 'EUR', accentColor: '#8b4513' },
          { id: 'florence', name: 'Florence', tier: 'western-europe', currency: 'EUR', accentColor: '#c17f24' },
          { id: 'venice', name: 'Venice', tier: 'western-europe', currency: 'EUR', accentColor: '#2c5f8a' },
          { id: 'milan', name: 'Milan', tier: 'western-europe', currency: 'EUR', accentColor: '#1c1c2e' },
        ],
      },
      {
        id: 'spain',
        name: 'Spain',
        tier: 'western-europe',
        currency: 'EUR',
        accentColor: '#9b1c1c',
        cities: [
          { id: 'barcelona', name: 'Barcelona', tier: 'western-europe', currency: 'EUR', accentColor: '#a83232' },
          { id: 'madrid', name: 'Madrid', tier: 'western-europe', currency: 'EUR', accentColor: '#7b3f00' },
          { id: 'seville', name: 'Seville', tier: 'western-europe', currency: 'EUR', accentColor: '#c47d17' },
          { id: 'granada', name: 'Granada', tier: 'western-europe', currency: 'EUR', accentColor: '#6b2d2d' },
        ],
      },
      {
        id: 'germany',
        name: 'Germany',
        tier: 'western-europe',
        currency: 'EUR',
        accentColor: '#2c3e50',
        cities: [
          { id: 'berlin', name: 'Berlin', tier: 'western-europe', currency: 'EUR', accentColor: '#2c3e50' },
          { id: 'munich', name: 'Munich', tier: 'western-europe', currency: 'EUR', accentColor: '#1a5276' },
          { id: 'hamburg', name: 'Hamburg', tier: 'western-europe', currency: 'EUR', accentColor: '#154360' },
        ],
      },
      {
        id: 'switzerland',
        name: 'Switzerland',
        tier: 'western-europe',
        currency: 'CHF',
        accentColor: '#8b0000',
        cities: [
          { id: 'zurich', name: 'Zurich', tier: 'western-europe', currency: 'CHF', accentColor: '#1a237e', tierMultiplier: 1.6 },
          { id: 'geneva', name: 'Geneva', tier: 'western-europe', currency: 'CHF', accentColor: '#0d47a1', tierMultiplier: 1.55 },
          { id: 'bern', name: 'Bern', tier: 'western-europe', currency: 'CHF', accentColor: '#1b5e20', tierMultiplier: 1.4 },
        ],
      },
      {
        id: 'portugal',
        name: 'Portugal',
        tier: 'western-europe',
        currency: 'EUR',
        accentColor: '#006b3c',
        tierMultiplier: 0.7,
        cities: [
          { id: 'lisbon', name: 'Lisbon', tier: 'western-europe', currency: 'EUR', accentColor: '#1565c0', tierMultiplier: 0.75 },
          { id: 'porto', name: 'Porto', tier: 'western-europe', currency: 'EUR', accentColor: '#4a148c', tierMultiplier: 0.65 },
          { id: 'algarve', name: 'Algarve', tier: 'western-europe', currency: 'EUR', accentColor: '#e65100', tierMultiplier: 0.7 },
        ],
      },
      {
        id: 'poland',
        name: 'Poland',
        tier: 'eastern-europe',
        currency: 'PLN',
        accentColor: '#c62828',
        cities: [
          { id: 'krakow', name: 'Kraków', tier: 'eastern-europe', currency: 'PLN', accentColor: '#4527a0' },
          { id: 'warsaw', name: 'Warsaw', tier: 'eastern-europe', currency: 'PLN', accentColor: '#283593' },
          { id: 'gdansk', name: 'Gdańsk', tier: 'eastern-europe', currency: 'PLN', accentColor: '#01579b' },
        ],
      },
      {
        id: 'czech-republic',
        name: 'Czech Republic',
        tier: 'eastern-europe',
        currency: 'CZK',
        accentColor: '#1565c0',
        cities: [
          { id: 'prague', name: 'Prague', tier: 'eastern-europe', currency: 'CZK', accentColor: '#6a1b9a' },
          { id: 'brno', name: 'Brno', tier: 'eastern-europe', currency: 'CZK', accentColor: '#2e7d32' },
        ],
      },
    ],
  },
  {
    id: 'asia',
    name: 'Asia',
    countries: [
      {
        id: 'thailand',
        name: 'Thailand',
        tier: 'southeast-asia',
        currency: 'THB',
        accentColor: '#1a237e',
        cities: [
          { id: 'bangkok', name: 'Bangkok', tier: 'southeast-asia', currency: 'THB', accentColor: '#ffd700' },
          { id: 'chiang-mai', name: 'Chiang Mai', tier: 'southeast-asia', currency: 'THB', accentColor: '#4caf50', tierMultiplier: 0.75 },
          { id: 'phuket', name: 'Phuket', tier: 'southeast-asia', currency: 'THB', accentColor: '#0288d1', tierMultiplier: 1.2 },
          { id: 'koh-samui', name: 'Koh Samui', tier: 'southeast-asia', currency: 'THB', accentColor: '#00897b', tierMultiplier: 1.3 },
        ],
      },
      {
        id: 'japan',
        name: 'Japan',
        tier: 'east-asia',
        currency: 'JPY',
        accentColor: '#b71c1c',
        cities: [
          { id: 'tokyo', name: 'Tokyo', tier: 'east-asia', currency: 'JPY', accentColor: '#c62828', tierMultiplier: 1.2 },
          { id: 'kyoto', name: 'Kyoto', tier: 'east-asia', currency: 'JPY', accentColor: '#880e4f', tierMultiplier: 1.1 },
          { id: 'osaka', name: 'Osaka', tier: 'east-asia', currency: 'JPY', accentColor: '#e65100', tierMultiplier: 1.0 },
          { id: 'hiroshima', name: 'Hiroshima', tier: 'east-asia', currency: 'JPY', accentColor: '#37474f', tierMultiplier: 0.9 },
        ],
      },
      {
        id: 'vietnam',
        name: 'Vietnam',
        tier: 'southeast-asia',
        currency: 'VND',
        accentColor: '#b71c1c',
        tierMultiplier: 0.75,
        cities: [
          { id: 'hanoi', name: 'Hanoi', tier: 'southeast-asia', currency: 'VND', accentColor: '#c62828', tierMultiplier: 0.7 },
          { id: 'ho-chi-minh', name: 'Ho Chi Minh City', tier: 'southeast-asia', currency: 'VND', accentColor: '#f57c00', tierMultiplier: 0.75 },
          { id: 'da-nang', name: 'Da Nang', tier: 'southeast-asia', currency: 'VND', accentColor: '#0288d1', tierMultiplier: 0.65 },
          { id: 'hoi-an', name: 'Hội An', tier: 'southeast-asia', currency: 'VND', accentColor: '#f9a825', tierMultiplier: 0.7 },
        ],
      },
      {
        id: 'indonesia',
        name: 'Indonesia',
        tier: 'southeast-asia',
        currency: 'IDR',
        accentColor: '#c62828',
        tierMultiplier: 0.8,
        cities: [
          { id: 'bali', name: 'Bali', tier: 'southeast-asia', currency: 'IDR', accentColor: '#00897b', tierMultiplier: 0.9 },
          { id: 'jakarta', name: 'Jakarta', tier: 'southeast-asia', currency: 'IDR', accentColor: '#37474f', tierMultiplier: 0.85 },
          { id: 'yogyakarta', name: 'Yogyakarta', tier: 'southeast-asia', currency: 'IDR', accentColor: '#558b2f', tierMultiplier: 0.6 },
        ],
      },
      {
        id: 'india',
        name: 'India',
        tier: 'south-asia',
        currency: 'INR',
        accentColor: '#e65100',
        cities: [
          { id: 'delhi', name: 'Delhi', tier: 'south-asia', currency: 'INR', accentColor: '#c62828' },
          { id: 'mumbai', name: 'Mumbai', tier: 'south-asia', currency: 'INR', accentColor: '#1565c0', tierMultiplier: 1.2 },
          { id: 'goa', name: 'Goa', tier: 'south-asia', currency: 'INR', accentColor: '#0097a7', tierMultiplier: 1.1 },
          { id: 'jaipur', name: 'Jaipur', tier: 'south-asia', currency: 'INR', accentColor: '#c2185b' },
          { id: 'varanasi', name: 'Varanasi', tier: 'south-asia', currency: 'INR', accentColor: '#f57f17', tierMultiplier: 0.85 },
        ],
      },
      {
        id: 'south-korea',
        name: 'South Korea',
        tier: 'east-asia',
        currency: 'KRW',
        accentColor: '#0d47a1',
        cities: [
          { id: 'seoul', name: 'Seoul', tier: 'east-asia', currency: 'KRW', accentColor: '#1a237e' },
          { id: 'busan', name: 'Busan', tier: 'east-asia', currency: 'KRW', accentColor: '#01579b', tierMultiplier: 0.85 },
          { id: 'jeju', name: 'Jeju', tier: 'east-asia', currency: 'KRW', accentColor: '#2e7d32', tierMultiplier: 0.9 },
        ],
      },
    ],
  },
  {
    id: 'americas',
    name: 'The Americas',
    countries: [
      {
        id: 'usa',
        name: 'United States',
        tier: 'north-america',
        currency: 'USD',
        accentColor: '#1a237e',
        cities: [
          { id: 'new-york', name: 'New York City', tier: 'north-america', currency: 'USD', accentColor: '#212121', tierMultiplier: 1.4 },
          { id: 'los-angeles', name: 'Los Angeles', tier: 'north-america', currency: 'USD', accentColor: '#f57c00', tierMultiplier: 1.25 },
          { id: 'miami', name: 'Miami', tier: 'north-america', currency: 'USD', accentColor: '#0097a7', tierMultiplier: 1.1 },
          { id: 'chicago', name: 'Chicago', tier: 'north-america', currency: 'USD', accentColor: '#1565c0', tierMultiplier: 1.1 },
          { id: 'san-francisco', name: 'San Francisco', tier: 'north-america', currency: 'USD', accentColor: '#c62828', tierMultiplier: 1.5 },
          { id: 'new-orleans', name: 'New Orleans', tier: 'north-america', currency: 'USD', accentColor: '#6a1b9a', tierMultiplier: 0.9 },
        ],
      },
      {
        id: 'mexico',
        name: 'Mexico',
        tier: 'latin-america-budget',
        currency: 'MXN',
        accentColor: '#1b5e20',
        cities: [
          { id: 'mexico-city', name: 'Mexico City', tier: 'latin-america-budget', currency: 'MXN', accentColor: '#880e4f' },
          { id: 'cancun', name: 'Cancún', tier: 'latin-america-mid', currency: 'MXN', accentColor: '#0288d1' },
          { id: 'oaxaca', name: 'Oaxaca', tier: 'latin-america-budget', currency: 'MXN', accentColor: '#e65100' },
          { id: 'tulum', name: 'Tulum', tier: 'latin-america-mid', currency: 'MXN', accentColor: '#00897b', tierMultiplier: 1.2 },
        ],
      },
      {
        id: 'colombia',
        name: 'Colombia',
        tier: 'latin-america-budget',
        currency: 'COP',
        accentColor: '#f57f17',
        cities: [
          { id: 'medellin', name: 'Medellín', tier: 'latin-america-budget', currency: 'COP', accentColor: '#1565c0' },
          { id: 'cartagena', name: 'Cartagena', tier: 'latin-america-budget', currency: 'COP', accentColor: '#c2185b', tierMultiplier: 1.1 },
          { id: 'bogota', name: 'Bogotá', tier: 'latin-america-budget', currency: 'COP', accentColor: '#37474f', tierMultiplier: 1.05 },
        ],
      },
      {
        id: 'peru',
        name: 'Peru',
        tier: 'latin-america-budget',
        currency: 'PEN',
        accentColor: '#c62828',
        cities: [
          { id: 'lima', name: 'Lima', tier: 'latin-america-budget', currency: 'PEN', accentColor: '#1a237e' },
          { id: 'cusco', name: 'Cusco', tier: 'latin-america-budget', currency: 'PEN', accentColor: '#4a148c', tierMultiplier: 0.9 },
          { id: 'arequipa', name: 'Arequipa', tier: 'latin-america-budget', currency: 'PEN', accentColor: '#e65100', tierMultiplier: 0.8 },
        ],
      },
      {
        id: 'brazil',
        name: 'Brazil',
        tier: 'latin-america-mid',
        currency: 'BRL',
        accentColor: '#1b5e20',
        cities: [
          { id: 'rio', name: 'Rio de Janeiro', tier: 'latin-america-mid', currency: 'BRL', accentColor: '#00695c' },
          { id: 'sao-paulo', name: 'São Paulo', tier: 'latin-america-mid', currency: 'BRL', accentColor: '#1565c0', tierMultiplier: 1.1 },
          { id: 'florianopolis', name: 'Florianópolis', tier: 'latin-america-mid', currency: 'BRL', accentColor: '#0288d1', tierMultiplier: 0.9 },
        ],
      },
      {
        id: 'argentina',
        name: 'Argentina',
        tier: 'latin-america-mid',
        currency: 'ARS',
        accentColor: '#1565c0',
        cities: [
          { id: 'buenos-aires', name: 'Buenos Aires', tier: 'latin-america-mid', currency: 'ARS', accentColor: '#1a237e' },
          { id: 'bariloche', name: 'Bariloche', tier: 'latin-america-mid', currency: 'ARS', accentColor: '#2e7d32', tierMultiplier: 0.9 },
          { id: 'mendoza', name: 'Mendoza', tier: 'latin-america-mid', currency: 'ARS', accentColor: '#880e4f', tierMultiplier: 0.85 },
        ],
      },
    ],
  },
  {
    id: 'middle-east-africa',
    name: 'Middle East & Africa',
    countries: [
      {
        id: 'uae',
        name: 'United Arab Emirates',
        tier: 'middle-east',
        currency: 'AED',
        accentColor: '#1a237e',
        cities: [
          { id: 'dubai', name: 'Dubai', tier: 'middle-east', currency: 'AED', accentColor: '#c8a415', tierMultiplier: 1.4 },
          { id: 'abu-dhabi', name: 'Abu Dhabi', tier: 'middle-east', currency: 'AED', accentColor: '#1b5e20', tierMultiplier: 1.2 },
        ],
      },
      {
        id: 'morocco',
        name: 'Morocco',
        tier: 'africa-budget',
        currency: 'MAD',
        accentColor: '#c62828',
        cities: [
          { id: 'marrakech', name: 'Marrakech', tier: 'africa-budget', currency: 'MAD', accentColor: '#c2185b' },
          { id: 'fes', name: 'Fès', tier: 'africa-budget', currency: 'MAD', accentColor: '#01579b', tierMultiplier: 0.85 },
          { id: 'casablanca', name: 'Casablanca', tier: 'africa-budget', currency: 'MAD', accentColor: '#004d40', tierMultiplier: 0.9 },
        ],
      },
      {
        id: 'kenya',
        name: 'Kenya',
        tier: 'africa-mid',
        currency: 'KES',
        accentColor: '#1b5e20',
        cities: [
          { id: 'nairobi', name: 'Nairobi', tier: 'africa-mid', currency: 'KES', accentColor: '#c62828' },
          { id: 'mombasa', name: 'Mombasa', tier: 'africa-mid', currency: 'KES', accentColor: '#0288d1', tierMultiplier: 0.85 },
        ],
      },
      {
        id: 'south-africa',
        name: 'South Africa',
        tier: 'africa-mid',
        currency: 'ZAR',
        accentColor: '#1b5e20',
        cities: [
          { id: 'cape-town', name: 'Cape Town', tier: 'africa-mid', currency: 'ZAR', accentColor: '#01579b', tierMultiplier: 1.1 },
          { id: 'johannesburg', name: 'Johannesburg', tier: 'africa-mid', currency: 'ZAR', accentColor: '#c62828' },
          { id: 'durban', name: 'Durban', tier: 'africa-mid', currency: 'ZAR', accentColor: '#00897b', tierMultiplier: 0.9 },
        ],
      },
      {
        id: 'egypt',
        name: 'Egypt',
        tier: 'africa-budget',
        currency: 'EGP',
        accentColor: '#c8a415',
        cities: [
          { id: 'cairo', name: 'Cairo', tier: 'africa-budget', currency: 'EGP', accentColor: '#c8a415' },
          { id: 'luxor', name: 'Luxor', tier: 'africa-budget', currency: 'EGP', accentColor: '#e65100', tierMultiplier: 0.85 },
          { id: 'hurghada', name: 'Hurghada', tier: 'africa-budget', currency: 'EGP', accentColor: '#0288d1', tierMultiplier: 0.9 },
        ],
      },
    ],
  },
  {
    id: 'oceania',
    name: 'Oceania',
    countries: [
      {
        id: 'australia',
        name: 'Australia',
        tier: 'oceania',
        currency: 'AUD',
        accentColor: '#e65100',
        cities: [
          { id: 'sydney', name: 'Sydney', tier: 'oceania', currency: 'AUD', accentColor: '#0288d1', tierMultiplier: 1.1 },
          { id: 'melbourne', name: 'Melbourne', tier: 'oceania', currency: 'AUD', accentColor: '#4a148c' },
          { id: 'brisbane', name: 'Brisbane', tier: 'oceania', currency: 'AUD', accentColor: '#c8a415', tierMultiplier: 0.9 },
          { id: 'cairns', name: 'Cairns', tier: 'oceania', currency: 'AUD', accentColor: '#00897b', tierMultiplier: 0.95 },
        ],
      },
      {
        id: 'new-zealand',
        name: 'New Zealand',
        tier: 'oceania',
        currency: 'NZD',
        accentColor: '#1b5e20',
        cities: [
          { id: 'auckland', name: 'Auckland', tier: 'oceania', currency: 'NZD', accentColor: '#1565c0' },
          { id: 'queenstown', name: 'Queenstown', tier: 'oceania', currency: 'NZD', accentColor: '#0d47a1', tierMultiplier: 1.05 },
          { id: 'wellington', name: 'Wellington', tier: 'oceania', currency: 'NZD', accentColor: '#4a148c', tierMultiplier: 0.95 },
        ],
      },
      {
        id: 'fiji',
        name: 'Fiji',
        tier: 'oceania',
        currency: 'FJD',
        accentColor: '#0288d1',
        tierMultiplier: 0.7,
        cities: [
          { id: 'nadi', name: 'Nadi', tier: 'oceania', currency: 'FJD', accentColor: '#0288d1', tierMultiplier: 0.7 },
          { id: 'suva', name: 'Suva', tier: 'oceania', currency: 'FJD', accentColor: '#1b5e20', tierMultiplier: 0.6 },
        ],
      },
      {
        id: 'bali-indonesia-oceania',
        name: 'Indonesia (Bali)',
        tier: 'southeast-asia',
        currency: 'IDR',
        accentColor: '#00897b',
        tierMultiplier: 0.9,
        cities: [],
      },
    ],
  },
  {
    id: 'north-america',
    name: 'North America',
    countries: [
      {
        id: 'canada',
        name: 'Canada',
        tier: 'north-america',
        currency: 'CAD',
        accentColor: '#c62828',
        cities: [
          { id: 'toronto', name: 'Toronto', tier: 'north-america', currency: 'CAD', accentColor: '#1565c0' },
          { id: 'vancouver', name: 'Vancouver', tier: 'north-america', currency: 'CAD', accentColor: '#2e7d32', tierMultiplier: 1.05 },
          { id: 'montreal', name: 'Montréal', tier: 'north-america', currency: 'CAD', accentColor: '#880e4f', tierMultiplier: 0.9 },
        ],
      },
      {
        id: 'costa-rica',
        name: 'Costa Rica',
        tier: 'latin-america-mid',
        currency: 'CRC',
        accentColor: '#1b5e20',
        cities: [
          { id: 'san-jose', name: 'San José', tier: 'latin-america-mid', currency: 'CRC', accentColor: '#c62828' },
          { id: 'manuel-antonio', name: 'Manuel Antonio', tier: 'latin-america-mid', currency: 'CRC', accentColor: '#00897b', tierMultiplier: 1.15 },
          { id: 'arenal', name: 'La Fortuna / Arenal', tier: 'latin-america-mid', currency: 'CRC', accentColor: '#558b2f', tierMultiplier: 1.1 },
        ],
      },
      {
        id: 'cuba',
        name: 'Cuba',
        tier: 'latin-america-budget',
        currency: 'CUP',
        accentColor: '#c62828',
        cities: [
          { id: 'havana', name: 'Havana', tier: 'latin-america-budget', currency: 'CUP', accentColor: '#c2185b' },
          { id: 'trinidad', name: 'Trinidad', tier: 'latin-america-budget', currency: 'CUP', accentColor: '#f57f17', tierMultiplier: 0.85 },
        ],
      },
      {
        id: 'guatemala',
        name: 'Guatemala',
        tier: 'latin-america-budget',
        currency: 'GTQ',
        accentColor: '#1b5e20',
        cities: [
          { id: 'antigua', name: 'Antigua', tier: 'latin-america-budget', currency: 'GTQ', accentColor: '#880e4f' },
          { id: 'lake-atitlan', name: 'Lake Atitlán', tier: 'latin-america-budget', currency: 'GTQ', accentColor: '#0288d1', tierMultiplier: 0.8 },
        ],
      },
      {
        id: 'usa-na',
        name: 'United States',
        tier: 'north-america',
        currency: 'USD',
        accentColor: '#1a237e',
        cities: [
          { id: 'new-york-na', name: 'New York City', tier: 'north-america', currency: 'USD', accentColor: '#212121', tierMultiplier: 1.4 },
          { id: 'los-angeles-na', name: 'Los Angeles', tier: 'north-america', currency: 'USD', accentColor: '#f57c00', tierMultiplier: 1.25 },
          { id: 'new-orleans-na', name: 'New Orleans', tier: 'north-america', currency: 'USD', accentColor: '#6a1b9a', tierMultiplier: 0.9 },
          { id: 'austin', name: 'Austin', tier: 'north-america', currency: 'USD', accentColor: '#1b5e20', tierMultiplier: 1.0 },
        ],
      },
    ],
  },
];

// Keyword → tier lookup for "Other" free-text matching
export const OTHER_KEYWORD_MAP = [
  // Regions → tiers
  { keywords: ['western europe', 'west europe', 'scandinavia', 'nordic', 'norway', 'sweden', 'denmark', 'finland', 'austria', 'belgium', 'netherlands', 'ireland', 'uk', 'united kingdom', 'england', 'scotland', 'greece', 'croatia', 'cyprus'], tier: 'western-europe', label: 'Western Europe' },
  { keywords: ['eastern europe', 'east europe', 'balkans', 'romania', 'bulgaria', 'ukraine', 'hungary', 'serbia', 'slovakia', 'slovenia', 'albania', 'north macedonia', 'moldova', 'estonia', 'latvia', 'lithuania'], tier: 'eastern-europe', label: 'Eastern Europe' },
  { keywords: ['southeast asia', 'sea', 'cambodia', 'myanmar', 'burma', 'laos', 'philippines', 'malaysia', 'singapore', 'brunei', 'timor'], tier: 'southeast-asia', label: 'Southeast Asia' },
  { keywords: ['east asia', 'china', 'taiwan', 'hong kong', 'macau', 'mongolia'], tier: 'east-asia', label: 'East Asia' },
  { keywords: ['south asia', 'nepal', 'sri lanka', 'bangladesh', 'pakistan', 'maldives', 'bhutan'], tier: 'south-asia', label: 'South Asia' },
  { keywords: ['middle east', 'jordan', 'israel', 'lebanon', 'oman', 'qatar', 'saudi', 'kuwait', 'bahrain', 'iran', 'iraq', 'turkey', 'türkiye'], tier: 'middle-east', label: 'Middle East' },
  { keywords: ['north africa', 'tunisia', 'algeria', 'libya', 'west africa', 'ghana', 'senegal', 'nigeria', 'ethiopia', 'tanzania', 'mozambique', 'zimbabwe', 'zambia', 'malawi', 'rwanda', 'uganda'], tier: 'africa-budget', label: 'Africa — Budget tier' },
  { keywords: ['southern africa', 'botswana', 'namibia', 'madagascar'], tier: 'africa-mid', label: 'Africa' },
  { keywords: ['central america', 'nicaragua', 'honduras', 'el salvador', 'panama', 'belize'], tier: 'latin-america-budget', label: 'Latin America — Budget tier' },
  { keywords: ['latin america', 'south america', 'patagonia', 'chile', 'bolivia', 'ecuador', 'uruguay', 'venezuela', 'paraguay', 'guyana', 'suriname'], tier: 'latin-america-mid', label: 'Latin America' },
  { keywords: ['caribbean', 'cuba', 'jamaica', 'dominican republic', 'puerto rico', 'barbados', 'trinidad', 'bahamas', 'haiti', 'st lucia', 'saint lucia', 'aruba', 'curacao', 'turks'], tier: 'latin-america-mid', label: 'Caribbean' },
  { keywords: ['pacific', 'polynesia', 'samoa', 'tonga', 'vanuatu', 'solomon', 'micronesia', 'guam', 'palau'], tier: 'oceania', label: 'Pacific Islands' },
  // Country-level matches
  { keywords: ['rural oaxaca', 'rural mexico', 'rural vietnam', 'rural india', 'rural indonesia', 'rural thailand', 'rural cambodia', 'rural nepal'], tier: 'south-asia', label: 'Rural South/Southeast Asia — Budget tier' },
];

export const GLOBAL_AVERAGE_TIER = 'global-average';

// Derive per-day cost for a destination node
export function getPerDayCost(node) {
  const base = TIERS[node.tier] ?? TIERS[GLOBAL_AVERAGE_TIER];
  return base * (node.tierMultiplier ?? 1);
}
