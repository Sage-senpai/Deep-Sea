"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { LoadingSkeleton } from "@/components/loading-skeleton"

interface CryptoData {
  id: string
  symbol: string
  name: string
  price: number
  change: number
}

const ALL_CRYPTOS = [
  "bitcoin",
  "ethereum",
  "cardano",
  "ripple",
  "solana",
  "polkadot",
  "litecoin",
  "chainlink",
  "uniswap",
  "dogecoin",
  "avalanche-2",
  "polygon",
  "cosmos",
  "algorand",
  "monero",
  "stellar",
  "vechain",
  "filecoin",
  "maker",
  "compound-governance-token",
  "aave",
  "yearn-finance",
  "curve-dao-token",
  "balancer",
  "lido-dao",
  "rocket-pool",
  "frax",
  "decentraland",
  "sandbox",
  "axie-infinity",
  "enjin-coin",
  "flow",
  "near",
  "fantom",
  "arbitrum",
  "optimism",
  "binancecoin",
  "shiba-inu",
  "tether",
  "usd-coin",
  "dai",
  "true-usd",
  "internet-computer",
  "aptos",
  "sui",
  "sei",
  "immutable-x",
  "magic",
  "gmx",
]

export default function CryptoFeedExpanded() {
  const [cryptoData, setCryptoData] = useState<CryptoData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCryptoData = async () => {
      try {
        setLoading(true)
        const idsString = ALL_CRYPTOS.slice(0, 50).join(",")
        const response = await fetch(
          `https://api.coingecko.com/api/v3/simple/price?ids=${idsString}&vs_currencies=usd&include_24hr_change=true`,
        )
        const data = await response.json()

        const updated = ALL_CRYPTOS.slice(0, 50).map((id) => ({
          id,
          symbol: id.split("-")[0].toUpperCase().slice(0, 4),
          name: id.charAt(0).toUpperCase() + id.slice(1).replace(/-/g, " "),
          price: data[id]?.usd || 0,
          change: data[id]?.usd_24h_change || 0,
        }))

        setCryptoData(updated.filter((c) => c.price > 0))
        setLoading(false)
      } catch (error) {
        console.log("[v0] Error fetching expanded crypto data")
        setLoading(false)
      }
    }

    fetchCryptoData()
    const interval = setInterval(fetchCryptoData, 60000)
    return () => clearInterval(interval)
  }, [])

  const formatPrice = (price: number) => {
    return price > 100 ? `$${price.toLocaleString()}` : `$${price.toFixed(4)}`
  }

  return (
    <Card className="bg-card border-border p-6">
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {[...Array(10)].map((_, i) => (
            <LoadingSkeleton key={i} className="h-24" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 max-h-96 overflow-y-auto">
          {cryptoData.map((crypto) => (
            <div
              key={crypto.id}
              className="bg-secondary border border-border rounded-lg p-3 hover:border-accent transition"
            >
              <p className="font-semibold text-sm">{crypto.symbol}</p>
              <p className="text-xs text-muted-foreground">{crypto.name}</p>
              <p className="text-sm font-bold text-accent mt-2">{formatPrice(crypto.price)}</p>
              <p className={`text-xs mt-1 ${crypto.change > 0 ? "text-green-500" : "text-red-500"}`}>
                {crypto.change > 0 ? "↗" : "↘"} {Math.abs(crypto.change).toFixed(2)}%
              </p>
            </div>
          ))}
        </div>
      )}
    </Card>
  )
}
