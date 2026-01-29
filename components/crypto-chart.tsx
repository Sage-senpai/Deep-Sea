"use client"

import { useState, useEffect } from "react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

interface ChartData {
  time: string
  price: number
}

export default function CryptoChart() {
  const [chartData, setChartData] = useState<ChartData[]>([
    { time: "00:00", price: 43000 },
    { time: "04:00", price: 45000 },
    { time: "08:00", price: 44500 },
    { time: "12:00", price: 46500 },
    { time: "16:00", price: 48000 },
    { time: "20:00", price: 91567 },
  ])

  useEffect(() => {
    const fetchChartData = async () => {
      try {
        const response = await fetch(
          "https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=1",
        )
        const data = await response.json()

        const prices = data.prices.slice(-6).map((price: [number, number]) => ({
          time: new Date(price[0]).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
          price: Math.round(price[1]),
        }))

        setChartData(prices)
      } catch (error) {
        console.log("[v0] Error fetching chart data:", error)
      }
    }

    fetchChartData()
  }, [])

  return (
    <div className="w-full h-72 bg-card rounded-xl border border-border p-6">
      <h3 className="text-lg font-semibold mb-4">Bitcoin 24h Price</h3>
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
            stroke="var(--color-accent)"
            dot={{ fill: "var(--color-accent)", r: 5 }}
            strokeWidth={2}
            isAnimationActive={true}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
