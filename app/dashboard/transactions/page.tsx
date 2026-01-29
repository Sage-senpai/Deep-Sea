"use client"

import { Card } from "@/components/ui/card"
import { ArrowDown, ArrowUp, Zap } from "lucide-react"

const transactions = [
  {
    id: 1,
    type: "deposit",
    description: "Bitcoin Deposit",
    amount: "+$5,000.00",
    date: "Dec 08, 2025",
    status: "Completed",
  },
  {
    id: 2,
    type: "withdrawal",
    description: "Ethereum Withdrawal",
    amount: "-$2,500.00",
    date: "Dec 07, 2025",
    status: "Completed",
  },
  {
    id: 3,
    type: "profit",
    description: "Plan Profit",
    amount: "+$1,200.00",
    date: "Dec 06, 2025",
    status: "Completed",
  },
]

export default function Transactions() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Transactions</h1>
        <p className="text-muted-foreground">View your transaction history</p>
      </div>

      {/* Filters */}
      <div className="flex gap-3">
        <button className="px-4 py-2 rounded-lg bg-accent text-accent-foreground text-sm font-medium">All</button>
        <button className="px-4 py-2 rounded-lg bg-card border border-border text-sm font-medium hover:border-accent transition">
          Deposits
        </button>
        <button className="px-4 py-2 rounded-lg bg-card border border-border text-sm font-medium hover:border-accent transition">
          Withdrawals
        </button>
        <button className="px-4 py-2 rounded-lg bg-card border border-border text-sm font-medium hover:border-accent transition">
          Profits
        </button>
      </div>

      {/* Transaction List */}
      <div className="space-y-3">
        {transactions.map((tx) => {
          let Icon = ArrowDown
          let color = "text-green-500"

          if (tx.type === "withdrawal") {
            Icon = ArrowUp
            color = "text-red-500"
          } else if (tx.type === "profit") {
            Icon = Zap
            color = "text-yellow-500"
          }

          return (
            <Card key={tx.id} className="bg-card border-border p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-lg bg-secondary ${color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold">{tx.description}</p>
                  <p className="text-xs text-muted-foreground">{tx.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-semibold ${tx.amount.startsWith("+") ? "text-green-500" : "text-red-500"}`}>
                  {tx.amount}
                </p>
                <p className="text-xs text-muted-foreground">{tx.status}</p>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Empty State Message */}
      <Card className="bg-secondary border border-border p-12 text-center">
        <p className="text-muted-foreground">No transactions yet. Start by making your first deposit.</p>
      </Card>
    </div>
  )
}
