"use client"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { useState } from "react"
import type { Language } from "@/lib/translations"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

export default function PricingPage() {
  const [language, setLanguage] = useState<Language>("en")

  const plans = [
    {
      name: "Starter",
      price: "$50",
      min: "1 Week",
      daily: "50% Daily",
      roi: "350%",
      features: ["Basic Market Analysis", "Email Support", "Portfolio Management", "Daily Updates"],
    },
    {
      name: "Variety",
      price: "$5,000",
      min: "2 Weeks",
      daily: "40% Daily",
      roi: "580%",
      features: ["Advanced Analytics", "Priority Support", "Risk Management", "Real-time Alerts", "Custom Strategy"],
      popular: true,
    },
    {
      name: "Standard",
      price: "$500",
      min: "1 Month",
      daily: "30% Daily",
      roi: "900%",
      features: ["AI-Powered Trading", "24/7 Support", "Advanced Charts", "Sentiment Analysis", "Trading Signals"],
    },
    {
      name: "Asset Manfaat",
      price: "$100,000+",
      min: "3+ Months",
      daily: "25% Daily",
      roi: "7500%+",
      features: [
        "Dedicated Account Manager",
        "VIP Support",
        "Custom Trading Algorithms",
        "Market Opportunities",
        "Profit Guarantees",
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar language={language} onLanguageChange={setLanguage} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="mb-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Investment Plans</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose the plan that best fits your investment goals and start growing your wealth today.
          </p>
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
                  MOST POPULAR
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="space-y-2 mb-6">
                <div>
                  <p className="text-3xl font-bold text-accent">{plan.price}</p>
                  <p className="text-sm text-muted-foreground">Minimum Investment</p>
                </div>
                <div className="pt-4 border-t border-border space-y-1">
                  <p className="text-sm">
                    <span className="font-semibold">Duration:</span> {plan.min}
                  </p>
                  <p className="text-sm">
                    <span className="font-semibold">Daily Returns:</span> {plan.daily}
                  </p>
                  <p className="text-sm">
                    <span className="font-semibold">Total ROI:</span>{" "}
                    <span className="text-green-500 font-bold">{plan.roi}</span>
                  </p>
                </div>
              </div>
              <div className="space-y-3 mb-6">
                {plan.features.map((feature, fidx) => (
                  <div key={fidx} className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <Button
                className={`w-full ${plan.popular ? "bg-accent hover:bg-accent/90" : "bg-secondary hover:bg-secondary/80"}`}
              >
                Invest Now
              </Button>
            </Card>
          ))}
        </div>
      </div>

      <Footer language={language} />
    </div>
  )
}
