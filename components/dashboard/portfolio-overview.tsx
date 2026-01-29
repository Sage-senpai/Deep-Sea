"use client"

import { Card } from "@/components/ui/card"
import { TrendingUp } from "lucide-react"

export default function PortfolioOverview() {
  return (
    <Card className="bg-card border-border p-6">
      <div className="flex justify-between items-start mb-6">
        <div>
          <p className="text-sm text-muted-foreground mb-1">Portfolio Overview</p>
          <p className="text-2xl font-bold">+12.4%</p>
        </div>
        <TrendingUp className="w-5 h-5 text-accent" />
      </div>
      <div className="space-y-4">
        <div className="bg-secondary rounded p-3">
          <p className="text-xs text-muted-foreground">Total Balance</p>
          <p className="text-lg font-bold">$128,420</p>
        </div>
        <div className="bg-secondary rounded p-3">
          <p className="text-xs text-muted-foreground">Today's P&L</p>
          <p className="text-lg font-bold">
            +$2,840 <span className="text-xs text-muted-foreground">+2.2%</span>
          </p>
        </div>
      </div>
    </Card>
  )
}
