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

const CRYPTO_IDS = [
  "bitcoin", "ethereum", "tether", "binancecoin", "ripple",
  "cardano", "solana", "dogecoin", "polkadot", "litecoin",
  "chainlink", "avalanche-2", "uniswap", "cosmos", "monero",
  "ethereum-classic", "stellar", "near", "algorand", "fantom",
  "shiba-inu", "polygon", "tron", "bitcoin-cash", "vechain"
]

export default function CryptoFlowingTicker() {
  const [cryptoData, setCryptoData] = useState<CryptoData[]>([])
  const [lastUpdate, setLastUpdate] = useState<string>("")
  const [loading, setLoading] = useState(true)

  const fetchCryptoData = useCallback(async () => {
    try {
      const ids = CRYPTO_IDS.join(",")
      const response = await fetch(
        `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${ids}&order=market_cap_desc&per_page=25&page=1&sparkline=false&price_change_percentage=24h`
      )

      if (!response.ok) throw new Error(`API error: ${response.status}`)

      const data = await response.json()

      const updated: CryptoData[] = data.map((coin: any) => ({
        id: coin.id,
        symbol: coin.symbol.toUpperCase(),
        name: coin.name,
        price: coin.current_price || 0,
        change: coin.price_change_percentage_24h || 0,
        image: coin.image,
      }))

      setCryptoData(updated)
      setLastUpdate(new Date().toLocaleTimeString())
    } catch (error) {
      console.error("Error fetching crypto data:", error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchCryptoData()
    const interval = setInterval(fetchCryptoData, 60000) // Refresh every 60 seconds
    return () => clearInterval(interval)
  }, [fetchCryptoData])

  const formatPrice = (price: number) => {
    if (price === 0) return "$0.00"
    if (price >= 1000) return `$${price.toLocaleString("en-US", { maximumFractionDigits: 0 })}`
    if (price >= 1) return `$${price.toFixed(2)}`
    return `$${price.toFixed(4)}`
  }

  // Duplicate data for seamless infinite scroll
  const displayData = [...cryptoData, ...cryptoData]

  if (loading && cryptoData.length === 0) {
    return (
      <div className="relative overflow-hidden bg-gradient-to-r from-secondary/80 to-secondary/60 border-b border-border py-4">
        <div className="flex items-center justify-center">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-accent border-t-transparent rounded-full animate-spin"></div>
            <span className="text-xs text-muted-foreground">Loading live market data...</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-secondary/80 via-secondary/60 to-secondary/80 border-b border-border py-3">
      {/* Header with live indicator */}
      <div className="flex items-center justify-between px-4 mb-2">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-xs text-green-400 font-medium">LIVE PRICES</span>
        </div>
        <p className="text-xs text-muted-foreground">Last update: {lastUpdate}</p>
      </div>

      {/* Scrolling ticker */}
      <div className="relative overflow-hidden">
        <div className="flex animate-scroll gap-8 px-4">
          {displayData.map((crypto, idx) => (
            <div
              key={`${crypto.id}-${idx}`}
              className="flex items-center gap-3 whitespace-nowrap min-w-max hover:opacity-80 transition-opacity cursor-pointer"
            >
              {crypto.image && (
                <img src={crypto.image} alt={crypto.name} className="w-5 h-5 rounded-full" />
              )}
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-accent">{crypto.symbol}</span>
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
              {idx < displayData.length - 1 && (
                <div className="w-px h-6 bg-border/50 ml-2" />
              )}
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-scroll {
          animation: scroll 120s linear infinite;
        }

        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  )
}
