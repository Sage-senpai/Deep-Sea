"use client"

import { useState, useEffect, useCallback } from 'react'

// Types
export interface CryptoData {
  id: string
  symbol: string
  name: string
  image: string
  current_price: number
  market_cap: number
  market_cap_rank: number
  price_change_24h: number
  price_change_percentage_24h: number
  high_24h: number
  low_24h: number
  total_volume: number
  circulating_supply: number
  sparkline_in_7d?: {
    price: number[]
  }
}

export interface HistoricalData {
  prices: [number, number][]
  market_caps: [number, number][]
  total_volumes: [number, number][]
}

export interface SimplePriceData {
  [key: string]: {
    usd: number
    usd_24h_change: number
    usd_market_cap: number
    usd_24h_vol: number
  }
}

// CoinGecko API base URL
const COINGECKO_API = 'https://api.coingecko.com/api/v3'

// Top cryptocurrencies to track
export const TOP_CRYPTO_IDS = [
  'bitcoin', 'ethereum', 'tether', 'binancecoin', 'ripple',
  'cardano', 'dogecoin', 'solana', 'polkadot', 'polygon',
  'shiba-inu', 'avalanche-2', 'chainlink', 'uniswap', 'litecoin',
  'bitcoin-cash', 'stellar', 'cosmos', 'monero', 'ethereum-classic',
  'tron', 'near', 'algorand', 'vechain', 'fantom'
]

// Symbol to ID mapping
export const SYMBOL_TO_ID: Record<string, string> = {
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
  'XLM': 'stellar',
  'ATOM': 'cosmos',
  'XMR': 'monero',
  'ETC': 'ethereum-classic',
  'TRX': 'tron',
  'NEAR': 'near',
  'ALGO': 'algorand',
  'VET': 'vechain',
  'FTM': 'fantom'
}

// Cache for API responses
const cache = new Map<string, { data: any; timestamp: number }>()
const CACHE_DURATION = 30000 // 30 seconds

function getCached<T>(key: string): T | null {
  const cached = cache.get(key)
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data as T
  }
  return null
}

function setCache(key: string, data: any): void {
  cache.set(key, { data, timestamp: Date.now() })
}

/**
 * Fetch market data for multiple cryptocurrencies
 */
export async function fetchCryptoMarkets(
  ids: string[] = TOP_CRYPTO_IDS,
  options: { sparkline?: boolean } = {}
): Promise<CryptoData[]> {
  const cacheKey = `markets-${ids.join(',')}-${options.sparkline}`
  const cached = getCached<CryptoData[]>(cacheKey)
  if (cached) return cached

  try {
    const idsParam = ids.join(',')
    const url = `${COINGECKO_API}/coins/markets?vs_currency=usd&ids=${idsParam}&order=market_cap_desc&per_page=100&page=1&sparkline=${options.sparkline || false}&price_change_percentage=24h`

    const response = await fetch(url)
    if (!response.ok) throw new Error(`API error: ${response.status}`)

    const data: CryptoData[] = await response.json()
    setCache(cacheKey, data)
    return data
  } catch (error) {
    console.error('Error fetching crypto markets:', error)
    const cached = cache.get(cacheKey)
    if (cached) return cached.data
    throw error
  }
}

/**
 * Fetch simple price data (faster, lighter)
 */
export async function fetchSimplePrices(ids: string[]): Promise<SimplePriceData> {
  const cacheKey = `simple-${ids.join(',')}`
  const cached = getCached<SimplePriceData>(cacheKey)
  if (cached) return cached

  try {
    const idsParam = ids.join(',')
    const url = `${COINGECKO_API}/simple/price?ids=${idsParam}&vs_currencies=usd&include_24hr_change=true&include_market_cap=true&include_24hr_vol=true`

    const response = await fetch(url)
    if (!response.ok) throw new Error(`API error: ${response.status}`)

    const data: SimplePriceData = await response.json()
    setCache(cacheKey, data)
    return data
  } catch (error) {
    console.error('Error fetching simple prices:', error)
    const cached = cache.get(cacheKey)
    if (cached) return cached.data
    throw error
  }
}

/**
 * Fetch historical chart data
 */
export async function fetchHistoricalData(
  coinId: string,
  days: number = 7
): Promise<HistoricalData> {
  const cacheKey = `history-${coinId}-${days}`
  const cached = getCached<HistoricalData>(cacheKey)
  if (cached) return cached

  try {
    const url = `${COINGECKO_API}/coins/${coinId}/market_chart?vs_currency=usd&days=${days}`

    const response = await fetch(url)
    if (!response.ok) throw new Error(`API error: ${response.status}`)

    const data: HistoricalData = await response.json()
    setCache(cacheKey, data)
    return data
  } catch (error) {
    console.error('Error fetching historical data:', error)
    const cached = cache.get(cacheKey)
    if (cached) return cached.data
    throw error
  }
}

/**
 * Hook to fetch and auto-refresh crypto market data
 */
export function useCryptoMarkets(
  ids: string[] = TOP_CRYPTO_IDS.slice(0, 10),
  refreshInterval: number = 60000
) {
  const [data, setData] = useState<CryptoData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)

  const fetchData = useCallback(async () => {
    try {
      const result = await fetchCryptoMarkets(ids, { sparkline: true })
      setData(result)
      setLastUpdated(new Date())
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch data')
    } finally {
      setLoading(false)
    }
  }, [ids])

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, refreshInterval)
    return () => clearInterval(interval)
  }, [fetchData, refreshInterval])

  return { data, loading, error, lastUpdated, refetch: fetchData }
}

/**
 * Hook to fetch simple prices (lighter, faster)
 */
export function useCryptoPrices(
  ids: string[] = TOP_CRYPTO_IDS.slice(0, 10),
  refreshInterval: number = 30000
) {
  const [prices, setPrices] = useState<SimplePriceData>({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)

  const fetchData = useCallback(async () => {
    try {
      const result = await fetchSimplePrices(ids)
      setPrices(result)
      setLastUpdated(new Date())
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch prices')
    } finally {
      setLoading(false)
    }
  }, [ids])

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, refreshInterval)
    return () => clearInterval(interval)
  }, [fetchData, refreshInterval])

  return { prices, loading, error, lastUpdated, refetch: fetchData }
}

/**
 * Hook to fetch historical chart data
 */
export function useCryptoHistory(
  coinId: string,
  days: number = 7,
  refreshInterval: number = 60000
) {
  const [data, setData] = useState<HistoricalData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      const result = await fetchHistoricalData(coinId, days)
      setData(result)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch history')
    } finally {
      setLoading(false)
    }
  }, [coinId, days])

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, refreshInterval)
    return () => clearInterval(interval)
  }, [fetchData, refreshInterval])

  return { data, loading, error, refetch: fetchData }
}

/**
 * Format currency for display
 */
export function formatUSD(value: number): string {
  if (value >= 1000000000) {
    return `$${(value / 1000000000).toFixed(2)}B`
  }
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(2)}M`
  }
  if (value >= 1000) {
    return `$${(value / 1000).toFixed(2)}K`
  }
  if (value >= 1) {
    return `$${value.toFixed(2)}`
  }
  return `$${value.toFixed(6)}`
}

/**
 * Format percentage for display
 */
export function formatPercent(value: number): string {
  const sign = value >= 0 ? '+' : ''
  return `${sign}${value.toFixed(2)}%`
}

/**
 * Get color class based on price change
 */
export function getPriceChangeColor(change: number): string {
  if (change > 0) return 'text-green-500'
  if (change < 0) return 'text-red-500'
  return 'text-gray-500'
}
