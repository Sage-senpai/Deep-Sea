"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

export default function AIMarketVisualization() {
  const [marketData, setMarketData] = useState<Array<{ time: string; value: number }>>([])

  useEffect(() => {
    // Generate realistic AI market visualization data
    const generateData = () => {
      const data = []
      let baseValue = 45000
      for (let i = 0; i < 24; i++) {
        const variation = Math.sin(i / 4) * 2000 + Math.random() * 1000
        baseValue += variation
        data.push({
          time: `${i.toString().padStart(2, "0")}:00`,
          value: Math.round(baseValue),
        })
      }
      return data
    }

    setMarketData(generateData())

    // Update data every 2 seconds for live effect
    const interval = setInterval(() => {
      setMarketData((prev) => {
        const newData = [...prev.slice(1)]
        const lastValue = newData[newData.length - 1]?.value || 45000
        const variation = (Math.random() - 0.5) * 2000
        newData.push({
          time: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
          value: Math.round(lastValue + variation),
        })
        return newData
      })
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">AI-Powered Market Analysis</h2>
          <p className="text-muted-foreground text-lg">
            Real-time visualization of market movements analyzed by our AI
          </p>
        </div>

        <Card className="bg-card border-border p-6 md:p-8">
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-secondary/50 rounded-lg p-4">
              <p className="text-muted-foreground text-sm mb-1">24h High</p>
              <p className="text-2xl md:text-3xl font-bold text-green-500">$47,250</p>
            </div>
            <div className="bg-secondary/50 rounded-lg p-4">
              <p className="text-muted-foreground text-sm mb-1">24h Average</p>
              <p className="text-2xl md:text-3xl font-bold text-accent">$45,892</p>
            </div>
            <div className="bg-secondary/50 rounded-lg p-4">
              <p className="text-muted-foreground text-sm mb-1">24h Low</p>
              <p className="text-2xl md:text-3xl font-bold text-red-500">$43,450</p>
            </div>
          </div>

          {marketData.length > 0 && (
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={marketData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,100,100,0.1)" />
                <XAxis dataKey="time" stroke="rgba(100,100,100,0.5)" />
                <YAxis stroke="rgba(100,100,100,0.5)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(20, 30, 50, 0.9)",
                    border: "1px solid rgba(100, 200, 200, 0.5)",
                    borderRadius: "8px",
                  }}
                  formatter={(value) => `$${value.toLocaleString()}`}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="hsl(var(--color-accent))"
                  dot={false}
                  strokeWidth={2}
                  isAnimationActive={true}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </Card>

        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <Card className="bg-card border-border p-6 text-center">
            <h3 className="font-semibold mb-2">Predictive Accuracy</h3>
            <p className="text-3xl font-bold text-green-500 mb-1">94%</p>
            <p className="text-sm text-muted-foreground">Based on 500K+ predictions</p>
          </Card>
          <Card className="bg-card border-border p-6 text-center">
            <h3 className="font-semibold mb-2">Processing Speed</h3>
            <p className="text-3xl font-bold text-accent mb-1">15ms</p>
            <p className="text-sm text-muted-foreground">Average latency</p>
          </Card>
          <Card className="bg-card border-border p-6 text-center">
            <h3 className="font-semibold mb-2">Data Points</h3>
            <p className="text-3xl font-bold text-accent mb-1">50M+</p>
            <p className="text-sm text-muted-foreground">Analyzed daily</p>
          </Card>
        </div>
      </div>
    </section>
  )
}
