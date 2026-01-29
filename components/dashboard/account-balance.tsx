"use client"

import { Card } from "@/components/ui/card"

export default function AccountBalance() {
  return (
    <Card className="bg-card border-border p-6">
      <p className="text-sm text-muted-foreground mb-2">Your Current Balance</p>
      <p className="text-4xl font-bold">$0.00</p>
      <p className="text-xs text-green-500 mt-2">✓ Available for Withdrawal</p>
    </Card>
  )
}
