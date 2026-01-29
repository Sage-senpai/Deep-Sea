"use client"

import { Card } from "@/components/ui/card"
import { TrendingUp, BarChart3 } from "lucide-react"

const profitData = [
  { date: "Dec 08, 2025", planName: "Asset Manfaat Plan", profit: "$1,000.00", roi: "50%", status: "Completed" },
  { date: "Dec 07, 2025", planName: "Standard Plan", profit: "$250.00", roi: "20%", status: "Completed" },
  { date: "Dec 06, 2025", planName: "Variety Plan", profit: "$500.00", roi: "35%", status: "Completed" },
]

export default function ProfitHistory() {
  const totalProfit = 1750

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Profit History</h1>
        <p className="text-muted-foreground">Track your investment profits and returns</p>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="bg-card border-border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Profit</p>
              <p className="text-3xl font-bold">${totalProfit.toLocaleString()}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-accent opacity-50" />
          </div>
        </Card>

        <Card className="bg-card border-border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Completed Plans</p>
              <p className="text-3xl font-bold">{profitData.length}</p>
            </div>
            <BarChart3 className="w-8 h-8 text-accent opacity-50" />
          </div>
        </Card>

        <Card className="bg-card border-border p-6">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Average ROI</p>
            <p className="text-3xl font-bold">35%</p>
          </div>
        </Card>
      </div>

      {/* Profit Table */}
      <Card className="bg-card border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-4 text-sm font-semibold text-muted-foreground">Date</th>
                <th className="text-left p-4 text-sm font-semibold text-muted-foreground">Plan Name</th>
                <th className="text-right p-4 text-sm font-semibold text-muted-foreground">Profit</th>
                <th className="text-right p-4 text-sm font-semibold text-muted-foreground">ROI</th>
                <th className="text-center p-4 text-sm font-semibold text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {profitData.map((row, idx) => (
                <tr key={idx} className="border-b border-border hover:bg-secondary/30 transition">
                  <td className="p-4 text-sm">{row.date}</td>
                  <td className="p-4 text-sm font-medium">{row.planName}</td>
                  <td className="p-4 text-sm font-semibold text-green-500 text-right">{row.profit}</td>
                  <td className="p-4 text-sm text-right">{row.roi}</td>
                  <td className="p-4 text-sm text-center">
                    <span className="px-3 py-1 bg-green-500/20 text-green-500 rounded-full text-xs font-medium">
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
