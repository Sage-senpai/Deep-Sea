"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Copy, Users, Gift, TrendingUp } from "lucide-react"
import { useState } from "react"

const referralLink = "https://deepsea.app/ref/DaviSage123"

const referrals = [
  { name: "John Doe", email: "john@example.com", joinDate: "Dec 08, 2025", status: "Active", commission: "$150.00" },
  { name: "Jane Smith", email: "jane@example.com", joinDate: "Dec 05, 2025", status: "Active", commission: "$200.00" },
]

export default function Referrals() {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Referral Program</h1>
        <p className="text-muted-foreground">Earn commissions by referring friends</p>
      </div>

      {/* Referral Stats */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="bg-card border-border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Referrals</p>
              <p className="text-3xl font-bold">2</p>
            </div>
            <Users className="w-8 h-8 text-accent opacity-50" />
          </div>
        </Card>

        <Card className="bg-card border-border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Commissions</p>
              <p className="text-3xl font-bold">$350.00</p>
            </div>
            <Gift className="w-8 h-8 text-accent opacity-50" />
          </div>
        </Card>

        <Card className="bg-card border-border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Commission Rate</p>
              <p className="text-3xl font-bold">10%</p>
            </div>
            <TrendingUp className="w-8 h-8 text-accent opacity-50" />
          </div>
        </Card>
      </div>

      {/* Share Link */}
      <Card className="bg-card border-border p-6">
        <h2 className="text-xl font-bold mb-4">Your Referral Link</h2>
        <div className="flex gap-3">
          <div className="flex-1 bg-secondary border border-border rounded-lg px-4 py-3 flex items-center">
            <code className="text-sm break-all">{referralLink}</code>
          </div>
          <Button onClick={handleCopy} variant="outline" size="icon">
            {copied ? "✓" : <Copy className="w-4 h-4" />}
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-3">Share this link to earn 10% commission on your referrals</p>
      </Card>

      {/* Referral List */}
      <Card className="bg-card border-border overflow-hidden">
        <div className="p-6 border-b border-border">
          <h2 className="text-xl font-bold">Your Referrals</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-secondary/50">
                <th className="text-left p-4 text-sm font-semibold text-muted-foreground">Name</th>
                <th className="text-left p-4 text-sm font-semibold text-muted-foreground">Email</th>
                <th className="text-left p-4 text-sm font-semibold text-muted-foreground">Join Date</th>
                <th className="text-center p-4 text-sm font-semibold text-muted-foreground">Status</th>
                <th className="text-right p-4 text-sm font-semibold text-muted-foreground">Commission</th>
              </tr>
            </thead>
            <tbody>
              {referrals.map((ref, idx) => (
                <tr key={idx} className="border-b border-border hover:bg-secondary/30 transition">
                  <td className="p-4 text-sm font-medium">{ref.name}</td>
                  <td className="p-4 text-sm">{ref.email}</td>
                  <td className="p-4 text-sm">{ref.joinDate}</td>
                  <td className="p-4 text-sm text-center">
                    <span className="px-3 py-1 bg-green-500/20 text-green-500 rounded-full text-xs font-medium">
                      {ref.status}
                    </span>
                  </td>
                  <td className="p-4 text-sm font-semibold text-right text-green-500">{ref.commission}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* How It Works */}
      <Card className="bg-accent/10 border border-accent/30 p-6">
        <h3 className="font-semibold mb-3">How It Works</h3>
        <ol className="space-y-2 text-sm text-muted-foreground">
          <li>1. Share your unique referral link with friends</li>
          <li>2. Your friend joins DeepSea using your link</li>
          <li>3. You earn 10% commission on their deposits and profits</li>
          <li>4. Commissions are added to your account automatically</li>
        </ol>
      </Card>
    </div>
  )
}
