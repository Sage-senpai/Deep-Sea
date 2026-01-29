// Live cryptocurrency data service using CoinGecko API

export interface CryptoPrice {
  id: string;
  symbol: string;
  name: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  price_change_24h: number;
  price_change_percentage_24h: number;
  market_cap_change_24h: number;
  market_cap_change_percentage_24h: number;
  circulating_supply: number;
  total_supply: number;
  max_supply: number | null;
  high_24h: number;
  low_24h: number;
  ath: number;
  ath_change_percentage: number;
  ath_date: string;
  atl: number;
  atl_change_percentage: number;
  atl_date: string;
  last_updated: string;
  sparkline_in_7d?: {
    price: number[];
  };
  price_change_percentage_1h_in_currency?: number;
  price_change_percentage_7d_in_currency?: number;
  price_change_percentage_30d_in_currency?: number;
}

export interface CryptoHistoricalData {
  prices: [number, number][];
  market_caps: [number, number][];
  total_volumes: [number, number][];
}

// CoinGecko API configuration
const COINGECKO_API_BASE = 'https://api.coingecko.com/api/v3';
const DEFAULT_CURRENCY = 'usd';

// Cache configuration
const CACHE_DURATION = 60000; // 60 seconds
let priceCache: Map<string, { data: any; timestamp: number }> = new Map();

// Top cryptocurrencies to track
export const TOP_CRYPTOS = [
  'bitcoin',
  'ethereum',
  'tether',
  'binancecoin',
  'ripple',
  'cardano',
  'dogecoin',
  'solana',
  'polkadot',
  'polygon',
  'shiba-inu',
  'avalanche-2',
  'chainlink',
  'uniswap',
  'litecoin',
  'bitcoin-cash',
  'algorand',
  'stellar',
  'cosmos',
  'ethereum-classic',
  'vechain',
  'filecoin',
  'tron',
  'monero',
  'eos',
  'tezos',
  'aave',
  'maker',
  'theta-token',
  'neo',
  'compound',
  'kusama',
  'dash',
  'zcash',
  'decentraland',
  'the-sandbox',
  'axie-infinity',
  'fantom',
  'elrond-erd-2',
  'helium',
  'flow',
  'internet-computer',
  'near',
  'harmony',
  'quant-network',
  'gala',
  'apecoin',
  'enjincoin',
  'chiliz',
  'basic-attention-token'
];

// Cryptocurrency symbol to CoinGecko ID mapping
export const CRYPTO_ID_MAP: Record<string, string> = {
  'BTC': 'bitcoin',
  'ETH': 'ethereum',
  'USDT': 'tether',
  'BNB': 'binancecoin',
  'XRP': 'ripple',
  'ADA': 'cardano',
  'DOGE': 'dogecoin',
  'SOL': 'solana',
  'DOT': 'polkadot',
  'MATIC': 'polygon',
  'SHIB': 'shiba-inu',
  'AVAX': 'avalanche-2',
  'LINK': 'chainlink',
  'UNI': 'uniswap',
  'LTC': 'litecoin',
  'BCH': 'bitcoin-cash',
  'ALGO': 'algorand',
  'XLM': 'stellar',
  'ATOM': 'cosmos',
  'ETC': 'ethereum-classic',
  'VET': 'vechain',
  'FIL': 'filecoin',
  'TRX': 'tron',
  'XMR': 'monero',
  'EOS': 'eos',
  'XTZ': 'tezos',
  'AAVE': 'aave',
  'MKR': 'maker',
  'THETA': 'theta-token',
  'NEO': 'neo',
  'COMP': 'compound',
  'KSM': 'kusama',
  'DASH': 'dash',
  'ZEC': 'zcash',
  'MANA': 'decentraland',
  'SAND': 'the-sandbox',
  'AXS': 'axie-infinity',
  'FTM': 'fantom',
  'EGLD': 'elrond-erd-2',
  'HNT': 'helium',
  'FLOW': 'flow',
  'ICP': 'internet-computer',
  'NEAR': 'near',
  'ONE': 'harmony',
  'QNT': 'quant-network',
  'GALA': 'gala',
  'APE': 'apecoin',
  'ENJ': 'enjincoin',
  'CHZ': 'chiliz',
  'BAT': 'basic-attention-token'
};

// Helper function to check cache
function getCachedData(key: string): any | null {
  const cached = priceCache.get(key);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data;
  }
  return null;
}

// Helper function to set cache
function setCachedData(key: string, data: any): void {
  priceCache.set(key, { data, timestamp: Date.now() });
}

/**
 * Fetch current prices for multiple cryptocurrencies
 */
export async function fetchCryptoPrices(
  cryptoIds: string[] = TOP_CRYPTOS.slice(0, 10),
  currency: string = DEFAULT_CURRENCY
): Promise<CryptoPrice[]> {
  const cacheKey = `prices-${cryptoIds.join(',')}-${currency}`;
  const cached = getCachedData(cacheKey);
  if (cached) return cached;

  try {
    const ids = cryptoIds.join(',');
    const url = `${COINGECKO_API_BASE}/coins/markets?vs_currency=${currency}&ids=${ids}&order=market_cap_desc&per_page=250&page=1&sparkline=true&price_change_percentage=1h,24h,7d,30d`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`CoinGecko API error: ${response.status}`);
    }

    const data: CryptoPrice[] = await response.json();
    setCachedData(cacheKey, data);
    return data;
  } catch (error) {
    console.error('Error fetching crypto prices:', error);
    // Return cached data if available, even if expired
    const cached = priceCache.get(cacheKey);
    if (cached) return cached.data;
    throw error;
  }
}

/**
 * Fetch price for a single cryptocurrency
 */
export async function fetchSingleCryptoPrice(
  cryptoId: string,
  currency: string = DEFAULT_CURRENCY
): Promise<CryptoPrice> {
  const prices = await fetchCryptoPrices([cryptoId], currency);
  return prices[0];
}

/**
 * Fetch historical market data for a cryptocurrency
 */
export async function fetchCryptoHistoricalData(
  cryptoId: string,
  days: number = 30,
  currency: string = DEFAULT_CURRENCY
): Promise<CryptoHistoricalData> {
  const cacheKey = `historical-${cryptoId}-${days}-${currency}`;
  const cached = getCachedData(cacheKey);
  if (cached) return cached;

  try {
    const url = `${COINGECKO_API_BASE}/coins/${cryptoId}/market_chart?vs_currency=${currency}&days=${days}&interval=daily`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`CoinGecko API error: ${response.status}`);
    }

    const data: CryptoHistoricalData = await response.json();
    setCachedData(cacheKey, data);
    return data;
  } catch (error) {
    console.error('Error fetching historical data:', error);
    const cached = priceCache.get(cacheKey);
    if (cached) return cached.data;
    throw error;
  }
}

/**
 * Fetch real-time price for simple display (fast endpoint)
 */
export async function fetchSimplePrice(
  cryptoIds: string[],
  currencies: string[] = [DEFAULT_CURRENCY],
  includeMarketCap: boolean = true,
  include24hrChange: boolean = true
): Promise<Record<string, any>> {
  const cacheKey = `simple-${cryptoIds.join(',')}-${currencies.join(',')}`;
  const cached = getCachedData(cacheKey);
  if (cached) return cached;

  try {
    const ids = cryptoIds.join(',');
    const curr = currencies.join(',');
    const url = `${COINGECKO_API_BASE}/simple/price?ids=${ids}&vs_currencies=${curr}&include_market_cap=${includeMarketCap}&include_24hr_change=${include24hrChange}&include_24hr_vol=true&include_last_updated_at=true`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`CoinGecko API error: ${response.status}`);
    }

    const data = await response.json();
    setCachedData(cacheKey, data);
    return data;
  } catch (error) {
    console.error('Error fetching simple price:', error);
    const cached = priceCache.get(cacheKey);
    if (cached) return cached.data;
    throw error;
  }
}

/**
 * Convert crypto symbol to CoinGecko ID
 */
export function getCryptoId(symbol: string): string {
  return CRYPTO_ID_MAP[symbol.toUpperCase()] || symbol.toLowerCase();
}

/**
 * Get portfolio value in USD
 */
export async function calculatePortfolioValue(
  holdings: Array<{ symbol: string; amount: number }>
): Promise<{ total: number; breakdown: Array<{ symbol: string; value: number; change24h: number }> }> {
  const cryptoIds = holdings.map(h => getCryptoId(h.symbol));
  const prices = await fetchCryptoPrices(cryptoIds);

  let total = 0;
  const breakdown = holdings.map((holding, index) => {
    const price = prices[index];
    const value = holding.amount * price.current_price;
    total += value;
    return {
      symbol: holding.symbol,
      value,
      change24h: price.price_change_percentage_24h || 0
    };
  });

  return { total, breakdown };
}

/**
 * Get trending cryptocurrencies
 */
export async function fetchTrendingCryptos(): Promise<any> {
  const cacheKey = 'trending';
  const cached = getCachedData(cacheKey);
  if (cached) return cached;

  try {
    const url = `${COINGECKO_API_BASE}/search/trending`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`CoinGecko API error: ${response.status}`);
    }

    const data = await response.json();
    setCachedData(cacheKey, data);
    return data;
  } catch (error) {
    console.error('Error fetching trending cryptos:', error);
    const cached = priceCache.get(cacheKey);
    if (cached) return cached.data;
    throw error;
  }
}

/**
 * Get global crypto market data
 */
export async function fetchGlobalMarketData(): Promise<any> {
  const cacheKey = 'global';
  const cached = getCachedData(cacheKey);
  if (cached) return cached;

  try {
    const url = `${COINGECKO_API_BASE}/global`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`CoinGecko API error: ${response.status}`);
    }

    const data = await response.json();
    setCachedData(cacheKey, data);
    return data;
  } catch (error) {
    console.error('Error fetching global market data:', error);
    const cached = priceCache.get(cacheKey);
    if (cached) return cached.data;
    throw error;
  }
}

/**
 * Search for cryptocurrencies
 */
export async function searchCryptos(query: string): Promise<any> {
  try {
    const url = `${COINGECKO_API_BASE}/search?query=${encodeURIComponent(query)}`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`CoinGecko API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error searching cryptos:', error);
    throw error;
  }
}

/**
 * Clear the cache (useful for forcing fresh data)
 */
export function clearCache(): void {
  priceCache.clear();
}

/**
 * Format currency value
 */
export function formatCurrency(value: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

/**
 * Format crypto amount
 */
export function formatCryptoAmount(amount: number, decimals: number = 8): string {
  return amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: decimals,
  });
}

/**
 * Format percentage
 */
export function formatPercentage(value: number): string {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(2)}%`;
}

/**
 * Get color for price change
 */
export function getPriceChangeColor(change: number): string {
  if (change > 0) return 'text-green-500';
  if (change < 0) return 'text-red-500';
  return 'text-gray-500';
}
