"use client"

import { Card } from "@/components/ui/card"
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts"

/**
 * Investment Statistics Chart Component
 *
 * Description: Displays user investment performance across multiple metrics
 * using pie chart (allocation), bar chart (performance), and line chart (growth)
 *
 * Features:
 * - Portfolio allocation breakdown (pie chart)
 * - Plan performance comparison (bar chart)
 * - Historical growth trend (line chart)
 * - Real-time statistics cards
 */

interface InvestmentStats {
  totalInvested: number
  activeInvestments: number
  totalProfit: number
  avgROI: number
  totalWithdrawn: number
}

const COLORS = ["#00d4ff", "#00ff88", "#ffaa00", "#ff6b6b", "#845ef7"]

export default function InvestmentStatisticsChart({
  stats = {
    totalInvested: 5000,
    activeInvestments: 3,
    totalProfit: 1250,
    avgROI: 25,
    totalWithdrawn: 2000,
  },
}: {
  stats?: InvestmentStats
}) {
  // Pie Chart Data - Portfolio Allocation by Plan Type
  const allocationData = [
    { name: "Beginner Plan", value: 1500 },
    { name: "Standard Plan", value: 2000 },
    { name: "Pro Plan", value: 1500 },
  ]

  // Bar Chart Data - Performance by Plan
  const performanceData = [
    { name: "Beginner", profit: 375, roi: 25 },
    { name: "Standard", profit: 500, roi: 25 },
    { name: "Pro", profit: 375, roi: 25 },
  ]

  // Line Chart Data - Growth Over Time (30 days)
  const growthData = [
    { day: "Day 1", balance: stats.totalInvested },
    { day: "Day 5", balance: stats.totalInvested + 150 },
    { day: "Day 10", balance: stats.totalInvested + 350 },
    { day: "Day 15", balance: stats.totalInvested + 625 },
    { day: "Day 20", balance: stats.totalInvested + 900 },
    { day: "Day 25", balance: stats.totalInvested + 1100 },
    { day: "Day 30", balance: stats.totalInvested + stats.totalProfit },
  ]

  return (
    <div className="space-y-6">
      {/* Statistics Cards - Key Metrics Overview */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card className="bg-card border-border p-4">
          <p className="text-xs text-muted-foreground mb-2">Total Invested</p>
          <p className="text-lg md:text-xl font-bold text-accent">${stats.totalInvested.toFixed(2)}</p>
        </Card>
        <Card className="bg-card border-border p-4">
          <p className="text-xs text-muted-foreground mb-2">Active Plans</p>
          <p className="text-lg md:text-xl font-bold text-cyan-400">{stats.activeInvestments}</p>
        </Card>
        <Card className="bg-card border-border p-4">
          <p className="text-xs text-muted-foreground mb-2">Total Profit</p>
          <p className="text-lg md:text-xl font-bold text-green-500">${stats.totalProfit.toFixed(2)}</p>
        </Card>
        <Card className="bg-card border-border p-4">
          <p className="text-xs text-muted-foreground mb-2">Average ROI</p>
          <p className="text-lg md:text-xl font-bold text-orange-400">{stats.avgROI}%</p>
        </Card>
        <Card className="bg-card border-border p-4">
          <p className="text-xs text-muted-foreground mb-2">Withdrawn</p>
          <p className="text-lg md:text-xl font-bold text-purple-500">${stats.totalWithdrawn.toFixed(2)}</p>
        </Card>
      </div>

      {/* Charts Grid - Three Different Views */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pie Chart - Portfolio Allocation */}
        <Card className="bg-card border-border p-6">
          <h3 className="text-lg font-semibold mb-4">Portfolio Allocation</h3>
          <p className="text-xs text-muted-foreground mb-4">Breakdown of investments by plan type</p>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={allocationData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: $${value}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {allocationData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `$${value}`} />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Bar Chart - Plan Performance */}
        <Card className="bg-card border-border p-6">
          <h3 className="text-lg font-semibold mb-4">Plan Performance</h3>
          <p className="text-xs text-muted-foreground mb-4">Profit and ROI comparison across plans</p>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="name" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip
                contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }}
                formatter={(value) => [`$${value}`, value === performanceData[0].profit ? "Profit" : "ROI %"]}
              />
              <Legend />
              <Bar dataKey="profit" fill="#00ff88" name="Profit ($)" />
              <Bar dataKey="roi" fill="#00d4ff" name="ROI (%)" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Line Chart - Growth Trend Over 30 Days */}
      <Card className="bg-card border-border p-6">
        <h3 className="text-lg font-semibold mb-4">Portfolio Growth Trend</h3>
        <p className="text-xs text-muted-foreground mb-4">Balance progression over the last 30 days</p>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={growthData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
            <XAxis dataKey="day" stroke="#888" />
            <YAxis stroke="#888" />
            <Tooltip
              contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }}
              formatter={(value) => `$${value.toFixed(2)}`}
            />
            <Line
              type="monotone"
              dataKey="balance"
              stroke="#00d4ff"
              dot={{ fill: "#00d4ff", r: 5 }}
              activeDot={{ r: 7 }}
              strokeWidth={2}
              name="Account Balance"
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>
    </div>
  )
}
