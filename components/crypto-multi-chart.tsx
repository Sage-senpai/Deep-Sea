"use client"

import { useState, useEffect } from "react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp } from "lucide-react"

interface ChartData {
  time: string
  price: number
}

const cryptoSymbols = [
  { id: "bitcoin", name: "Bitcoin", symbol: "BTC" },
  { id: "ethereum", name: "Ethereum", symbol: "ETH" },
  { id: "cardano", name: "Cardano", symbol: "ADA" },
  { id: "ripple", name: "XRP", symbol: "XRP" },
  { id: "solana", name: "Solana", symbol: "SOL" },
  { id: "polkadot", name: "Polkadot", symbol: "DOT" },
  { id: "litecoin", name: "Litecoin", symbol: "LTC" },
  { id: "chainlink", name: "Chainlink", symbol: "LINK" },
  { id: "uniswap", name: "Uniswap", symbol: "UNI" },
  { id: "dogecoin", name: "Dogecoin", symbol: "DOGE" },
]

export default function CryptoMultiChart() {
  const [selectedCrypto, setSelectedCrypto] = useState(cryptoSymbols[0])
  const [chartData, setChartData] = useState<ChartData[]>([
    { time: "00:00", price: 43000 },
    { time: "04:00", price: 45000 },
    { time: "08:00", price: 44500 },
    { time: "12:00", price: 46500 },
    { time: "16:00", price: 48000 },
    { time: "20:00", price: 91567 },
  ])
  const [change24h, setChange24h] = useState(2.5)

  useEffect(() => {
    const fetchChartData = async () => {
      try {
        const response = await fetch(
          `https://api.coingecko.com/api/v3/coins/${selectedCrypto.id}/market_chart?vs_currency=usd&days=1`,
        )
        const data = await response.json()

        const prices = data.prices.slice(-24).map((price: [number, number], index: number) => ({
          time: `${String(index * 1).padStart(2, "0")}:00`,
          price: Math.round(price[1]),
        }))

        setChartData(prices)

        // Calculate 24h change
        const currentPrice = data.prices[data.prices.length - 1][1]
        const previousPrice = data.prices[0][1]
        const change = ((currentPrice - previousPrice) / previousPrice) * 100
        setChange24h(change)
      } catch (error) {
        console.log("[v0] Error fetching chart:", error)
      }
    }

    fetchChartData()
  }, [selectedCrypto])

  return (
    <Card className="bg-card border-border p-6">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-accent" />
            {selectedCrypto.name} 24h Price
          </h3>
          <p className={`text-sm mt-1 ${change24h > 0 ? "text-green-500" : "text-red-500"}`}>
            {change24h > 0 ? "+" : ""}
            {change24h.toFixed(2)}% in 24h
          </p>
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {cryptoSymbols.map((crypto) => (
          <Button
            key={crypto.id}
            onClick={() => setSelectedCrypto(crypto)}
            size="sm"
            variant={selectedCrypto.id === crypto.id ? "default" : "outline"}
            className={selectedCrypto.id === crypto.id ? "bg-accent text-accent-foreground" : "bg-transparent"}
          >
            {crypto.symbol}
          </Button>
        ))}
      </div>

      {/* Chart */}
      <div className="w-full h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="time" stroke="var(--color-muted-foreground)" />
            <YAxis stroke="var(--color-muted-foreground)" />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--color-card)",
                border: "1px solid var(--color-border)",
                borderRadius: "8px",
              }}
            />
            <Line
              type="monotone"
              dataKey="price"
              stroke={change24h > 0 ? "#22c55e" : "#ef4444"}
              dot={{ fill: change24h > 0 ? "#22c55e" : "#ef4444", r: 5 }}
              strokeWidth={2}
              isAnimationActive={true}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
