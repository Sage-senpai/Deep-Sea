"use client"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { useState } from "react"
import type { Language } from "@/lib/translations"
import { Card } from "@/components/ui/card"
import { Users, Target, Zap } from "lucide-react"

export default function AboutPage() {
  const [language, setLanguage] = useState<Language>("en")

  return (
    <div className="min-h-screen bg-background">
      <Navbar language={language} onLanguageChange={setLanguage} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About DeepSea</h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            DeepSea is a global investment platform powered by cutting-edge AI technology, empowering investors
            worldwide with intelligent insights and sophisticated trading solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="bg-card border-border p-8">
            <Users className="w-12 h-12 text-accent mb-4" />
            <h3 className="text-2xl font-bold mb-2">500,000+ Investors</h3>
            <p className="text-muted-foreground">Join a global community of successful traders and investors.</p>
          </Card>
          <Card className="bg-card border-border p-8">
            <Target className="w-12 h-12 text-accent mb-4" />
            <h3 className="text-2xl font-bold mb-2">94% Accuracy</h3>
            <p className="text-muted-foreground">Our AI-powered algorithms deliver consistent, predictable results.</p>
          </Card>
          <Card className="bg-card border-border p-8">
            <Zap className="w-12 h-12 text-accent mb-4" />
            <h3 className="text-2xl font-bold mb-2">$2.4B+ Managed</h3>
            <p className="text-muted-foreground">Trust your investments with one of the industry leaders.</p>
          </Card>
        </div>

        <div className="space-y-12">
          <div>
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-lg text-muted-foreground">
              At DeepSea, our mission is to democratize advanced investment technology and make sophisticated trading
              strategies accessible to everyone. We believe that intelligent investing should not be limited to
              institutional investors with massive capital reserves.
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-bold mb-4">Why Choose DeepSea?</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Advanced Technology</h3>
                <p className="text-muted-foreground">
                  Leveraging machine learning and AI to identify market opportunities in real-time.
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Security First</h3>
                <p className="text-muted-foreground">
                  Military-grade encryption, cold storage, and 24/7 monitoring protect your assets.
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Global Support</h3>
                <p className="text-muted-foreground">
                  Available in 8 languages with 24/7 customer support from our expert team.
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Proven Results</h3>
                <p className="text-muted-foreground">
                  Consistent returns and transparent reporting build investor confidence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer language={language} />
    </div>
  )
}
