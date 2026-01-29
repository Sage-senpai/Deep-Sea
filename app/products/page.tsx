"use client"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { useState } from "react"
import type { Language } from "@/lib/translations"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp, Zap, BarChart3, Home } from "lucide-react"

export default function ProductsPage() {
  const [language, setLanguage] = useState<Language>("en")

  const products = [
    {
      icon: TrendingUp,
      title: "AI Investment",
      description:
        "Leverage our proprietary AI algorithms to identify the best investment opportunities in the market.",
      features: ["Machine Learning Analysis", "94% Accuracy Rate", "Real-time Insights", "Risk Assessment"],
    },
    {
      icon: Zap,
      title: "Crypto Trading",
      description: "Trade cryptocurrencies with advanced tools and real-time market data across 50+ digital assets.",
      features: ["50+ Cryptocurrencies", "Live Price Updates", "Advanced Charts", "Instant Execution"],
    },
    {
      icon: BarChart3,
      title: "FX Trading",
      description: "Access global forex markets with competitive spreads and sophisticated trading algorithms.",
      features: ["28 Currency Pairs", "Leverage Up to 100:1", "Hedging Tools", "Economic Calendar"],
    },
    {
      icon: Home,
      title: "Real Estate",
      description: "Invest in real estate opportunities with fractional ownership and steady returns.",
      features: ["Property Diversification", "Monthly Payouts", "Low Minimums", "Legal Protection"],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar language={language} onLanguageChange={setLanguage} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="mb-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Products</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore our comprehensive suite of investment and trading products designed for all experience levels.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {products.map((product, idx) => {
            const Icon = product.icon
            return (
              <Card key={idx} className="bg-card border-border p-8 hover:border-accent/50 transition">
                <div className="flex items-start gap-4 mb-4">
                  <div className="bg-accent/10 p-3 rounded-lg">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">{product.title}</h3>
                  </div>
                </div>
                <p className="text-muted-foreground mb-6">{product.description}</p>
                <div className="space-y-2 mb-6">
                  {product.features.map((feature, fidx) => (
                    <div key={fidx} className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
                <Button className="w-full bg-accent hover:bg-accent/90">Get Started</Button>
              </Card>
            )
          })}
        </div>
      </div>

      <Footer language={language} />
    </div>
  )
}
