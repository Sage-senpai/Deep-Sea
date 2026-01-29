"use client"

import { useState } from "react"
import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import SecurityFeatures from "@/components/security-features"
import AIIntelligence from "@/components/ai-intelligence"
import CryptoFlowingTicker from "@/components/crypto-flowing-ticker"
import Footer from "@/components/footer"
import FloatingButtons from "@/components/floating-buttons"
import type { Language } from "@/lib/translations"
import InvestmentPlansShowcase from "@/components/investment-plans-showcase"
import AIMarketVisualization from "@/components/ai-market-visualization"
import CryptoChartAdvanced from "@/components/crypto-chart-advanced"

/**
 * Landing Page Component
 *
 * Description: Main landing page showcasing DeepSea investment platform features
 *
 * Sections:
 * - Navbar: Navigation and language switching
 * - CryptoFlowingTicker: Continuously scrolling cryptocurrency ticker with 50+ assets
 * - Hero: Main headline and call-to-action
 * - CryptoChartAdvanced: Live cryptocurrency market chart with 50+ options
 * - InvestmentPlansShowcase: Available investment plans showcase
 * - AIMarketVisualization: Live AI market prediction chart
 * - SecurityFeatures: Platform security certifications and features
 * - AIIntelligence: AI-powered investment features
 * - Footer: Links and company information
 * - FloatingButtons: WhatsApp and Telegram contact buttons
 */

export default function Home() {
  const [language, setLanguage] = useState<Language>("en")

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-background/80">
      {/* Navigation Header */}
      <Navbar language={language} onLanguageChange={setLanguage} />

      {/* Continuously Flowing Cryptocurrency Ticker */}
      <CryptoFlowingTicker />

      {/* Hero Section with Main Value Proposition */}
      <Hero language={language} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <CryptoChartAdvanced />
      </div>

      {/* Available Investment Plans Showcase */}
      <InvestmentPlansShowcase />

      {/* AI-Powered Market Visualization */}
      <AIMarketVisualization />

      {/* Security Features and Certifications */}
      <SecurityFeatures language={language} />

      {/* AI Investment Intelligence Features */}
      <AIIntelligence language={language} />

      {/* Footer with Links and Company Info */}
      <Footer language={language} />

      {/* Fixed Floating Contact Buttons */}
      <FloatingButtons />
    </div>
  )
}
