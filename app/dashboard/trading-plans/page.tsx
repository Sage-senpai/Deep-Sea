"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp } from "lucide-react"
import { useRouter } from "next/navigation"

const plans = [
  {
    name: "Asset Manfaat Plan",
    duration: "1 Week",
    returnRate: "50% Daily",
    minInvestment: "$100,000+",
    description: "Premium plan with highest returns",
  },
  {
    name: "Variety Plan",
    duration: "2 Weeks",
    returnRate: "35% Daily",
    minInvestment: "$5,000+",
    description: "Balanced plan for moderate returns",
  },
  {
    name: "Standard Plan",
    duration: "1 Month",
    returnRate: "20% Daily",
    minInvestment: "$500+",
    description: "Stable plan with consistent returns",
  },
  {
    name: "Basic Plan",
    duration: "3 Months",
    returnRate: "10% Daily",
    minInvestment: "$50+",
    description: "Entry-level plan for beginners",
  },
]

export default function TradingPlans() {
  const router = useRouter()

  const handleInvest = () => {
    router.push("/dashboard/deposit")
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">Trading Plans</h1>
        <p className="text-muted-foreground">Choose your investment plan and start earning</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {plans.map((plan) => (
          <Card key={plan.name} className="bg-card border-border p-6 hover:border-accent transition">
            <div className="flex items-start justify-between mb-4">
              <TrendingUp className="w-6 h-6 text-accent" />
            </div>

            <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
            <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>

            <div className="space-y-3 mb-6 py-4 border-y border-border">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Duration</span>
                <span className="font-semibold">{plan.duration}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Return Rate</span>
                <span className="font-semibold">{plan.returnRate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Min Investment</span>
                <span className="font-semibold">{plan.minInvestment}</span>
              </div>
            </div>

            <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" onClick={handleInvest}>
              Invest Now
            </Button>
          </Card>
        ))}
      </div>
    </div>
  )
}
