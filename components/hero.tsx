"use client"

import { Button } from "@/components/ui/button"
import CryptoChart from "@/components/crypto-chart"
import { useRouter } from "next/navigation"
import type { Language } from "@/lib/translations"
import { translations } from "@/lib/translations"

interface HeroProps {
  language?: Language
}

export default function Hero({ language = "en" }: HeroProps) {
  const router = useRouter()
  const t = translations[language]

  return (
    <section className="relative py-16 md:py-24 bg-gradient-to-b from-secondary to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block mb-6 px-4 py-2 bg-accent/20 rounded-full border border-accent/30">
              <p className="text-sm text-accent font-medium">• {t.hero.badge}</p>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              {t.hero.title} <span className="text-accent">{t.hero.highlight}</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8">{t.hero.description}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                className="bg-accent hover:bg-accent/90 text-accent-foreground px-8"
                onClick={() => router.push("/login")}
              >
                {t.hero.startTrading}
              </Button>
              <Button variant="outline" onClick={() => router.push("/login")}>
                {t.hero.login}
              </Button>
            </div>
          </div>
          <CryptoChart />
        </div>
      </div>
    </section>
  )
}
