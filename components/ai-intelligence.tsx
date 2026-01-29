"use client"

import { Button } from "@/components/ui/button"
import { CheckCircle } from "lucide-react"
import type { Language } from "@/lib/translations"
import { translations } from "@/lib/translations"

interface AIIntelligenceProps {
  language?: Language
}

export default function AIIntelligence({ language = "en" }: AIIntelligenceProps) {
  const t = translations[language]

  const features = [t.ai.features.predictive, t.ai.features.rebalancing, t.ai.features.sentiment, t.ai.features.risk]

  return (
    <section className="py-16 md:py-24 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative h-80 bg-card rounded-xl border border-border p-6">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent rounded-xl"></div>
            <div className="z-10 relative">
              <p className="text-muted-foreground text-sm mb-2">AI Analysis</p>
              <p className="text-xl font-bold mb-4">Market Visualization</p>
              <div className="space-y-2">
                <div className="h-2 bg-border rounded w-3/4"></div>
                <div className="h-2 bg-border rounded w-1/2"></div>
                <div className="h-2 bg-border rounded w-2/3"></div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t.ai.title.split(" ")[0]} <span className="text-accent">{t.ai.title.split(" ").slice(1).join(" ")}</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">{t.ai.description}</p>

            <div className="space-y-4 mb-8">
              {features.map((feature) => (
                <div key={feature} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{feature}</span>
                </div>
              ))}
            </div>

            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground px-8">{t.ai.button}</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
