"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import Link from "next/link"

export default function InvestmentPlansShowcase() {
  const plans = [
    {
      name: "Starter",
      price: "$50",
      duration: "1 Week",
      daily: "50% Daily",
      roi: "350%",
      features: ["Basic Analysis", "Email Support", "Portfolio Tools"],
    },
    {
      name: "Variety",
      price: "$5,000",
      duration: "2 Weeks",
      daily: "40% Daily",
      roi: "580%",
      features: ["Advanced Analytics", "Priority Support", "Custom Strategy"],
      popular: true,
    },
    {
      name: "Standard",
      price: "$500",
      duration: "1 Month",
      daily: "30% Daily",
      roi: "900%",
      features: ["AI Trading", "24/7 Support", "Sentiment Analysis"],
    },
    {
      name: "Asset Manfaat",
      price: "$100K+",
      duration: "3+ Months",
      daily: "25% Daily",
      roi: "7500%+",
      features: ["VIP Manager", "VIP Support", "Custom Algorithms"],
    },
  ]

  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Investment Plans</h2>
          <p className="text-muted-foreground text-lg">Choose the perfect plan for your investment journey</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, idx) => (
            <Card
              key={idx}
              className={`bg-card border p-6 transition ${
                plan.popular ? "border-accent ring-1 ring-accent md:scale-105" : "border-border"
              }`}
            >
              {plan.popular && (
                <div className="bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full inline-block mb-4">
                  POPULAR
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="mb-4 pb-4 border-b border-border">
                <p className="text-3xl font-bold text-accent">{plan.price}</p>
                <p className="text-xs text-muted-foreground mt-1">Minimum Investment</p>
              </div>
              <div className="space-y-2 mb-6 text-sm">
                <p>
                  <span className="font-semibold">Duration:</span> {plan.duration}
                </p>
                <p>
                  <span className="font-semibold">Daily:</span> {plan.daily}
                </p>
                <p>
                  <span className="font-semibold">Total ROI:</span>{" "}
                  <span className="text-green-500 font-bold">{plan.roi}</span>
                </p>
              </div>
              <div className="space-y-2 mb-6">
                {plan.features.map((feature, fidx) => (
                  <div key={fidx} className="flex items-center gap-2 text-xs">
                    <Check className="w-4 h-4 text-green-500" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <Link href="/login" className="block">
                <Button className="w-full bg-accent hover:bg-accent/90 text-sm">Invest Now</Button>
              </Link>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/pricing">
            <Button variant="outline" className="bg-transparent border-accent/50 text-accent hover:bg-accent/10">
              View All Plans
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
