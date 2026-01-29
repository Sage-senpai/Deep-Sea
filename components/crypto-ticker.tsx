"use client"

import { useState, useEffect, useCallback } from "react"
import { TrendingUp, TrendingDown } from "lucide-react"

interface CryptoData {
  id: string
  symbol: string
  name: string
  price: number
  change: number
  image: string
}

const CRYPTO_IDS = "bitcoin,ethereum,tether,binancecoin,ripple,cardano,solana,dogecoin,polkadot,chainlink"

export default function CryptoTicker() {
  const [cryptoData, setCryptoData] = useState<CryptoData[]>([])
  const [loading, setLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)

  const fetchCryptoData = useCallback(async () => {
    try {
      const response = await fetch(
        `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${CRYPTO_IDS}&order=market_cap_desc&per_page=10&page=1&sparkline=false&price_change_percentage=24h`
      )

      if (!response.ok) throw new Error(`API error: ${response.status}`)

      const data = await response.json()

      const updated: CryptoData[] = data.map((coin: any) => ({
        id: coin.id,
        symbol: coin.symbol.toUpperCase(),
        name: coin.name,
        price: coin.current_price,
        change: coin.price_change_percentage_24h || 0,
        image: coin.image,
      }))

      setCryptoData(updated)
      setLastUpdated(new Date())
    } catch (error) {
      console.error("Error fetching crypto data:", error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchCryptoData()
    const interval = setInterval(fetchCryptoData, 30000) // Update every 30 seconds
    return () => clearInterval(interval)
  }, [fetchCryptoData])

  const formatPrice = (price: number) => {
    if (price >= 1000) return `$${price.toLocaleString("en-US", { maximumFractionDigits: 0 })}`
    if (price >= 1) return `$${price.toFixed(2)}`
    return `$${price.toFixed(4)}`
  }

  if (loading && cryptoData.length === 0) {
    return (
      <div className="bg-secondary/50 border-b border-border py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-center">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-accent border-t-transparent rounded-full animate-spin"></div>
            <span className="text-xs text-muted-foreground">Loading live prices...</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gradient-to-r from-secondary/80 to-secondary/60 border-b border-border py-3 px-4 overflow-x-auto backdrop-blur-sm">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-6 min-w-max">
          {/* Live indicator */}
          <div className="flex items-center gap-2 pr-4 border-r border-border/50">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-xs text-green-400 font-medium">LIVE</span>
          </div>

          {cryptoData.map((crypto) => (
            <div
              key={crypto.id}
              className="flex items-center gap-3 whitespace-nowrap px-3 py-1 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
            >
              {crypto.image && (
                <img src={crypto.image} alt={crypto.name} className="w-6 h-6 rounded-full" />
              )}
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold">{crypto.symbol}</span>
                  <span className="text-xs text-muted-foreground hidden sm:inline">{crypto.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold">{formatPrice(crypto.price)}</span>
                  <span className={`text-xs flex items-center gap-0.5 ${crypto.change >= 0 ? "text-green-500" : "text-red-500"}`}>
                    {crypto.change >= 0 ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    {crypto.change >= 0 ? "+" : ""}{crypto.change.toFixed(2)}%
                  </span>
                </div>
              </div>
            </div>
          ))}

          {/* Last updated time */}
          <div className="pl-4 border-l border-border/50">
            <span className="text-xs text-muted-foreground">
              Updated: {lastUpdated?.toLocaleTimeString() || "..."}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
