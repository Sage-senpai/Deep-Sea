"use client"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { useState } from "react"
import type { Language } from "@/lib/translations"
import { Card } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"

export default function StatusPage() {
  const [language, setLanguage] = useState<Language>("en")

  const services = [
    { name: "Trading Platform", status: "operational", uptime: "99.99%" },
    { name: "API Gateway", status: "operational", uptime: "99.98%" },
    { name: "Wallet Services", status: "operational", uptime: "100%" },
    { name: "Market Data", status: "operational", uptime: "99.97%" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar language={language} onLanguageChange={setLanguage} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">System Status</h1>
        <p className="text-xl text-muted-foreground mb-12">Real-time status of DeepSea services and infrastructure.</p>

        <Card className="bg-card border-border p-8 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <CheckCircle className="w-8 h-8 text-green-500" />
            <div>
              <p className="font-semibold">All Systems Operational</p>
              <p className="text-sm text-muted-foreground">Last updated: just now</p>
            </div>
          </div>
        </Card>

        <div className="space-y-4">
          {services.map((service, idx) => (
            <Card key={idx} className="bg-card border-border p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <div>
                    <p className="font-semibold">{service.name}</p>
                    <p className="text-sm text-muted-foreground">Operational</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{service.uptime} uptime</p>
                  <p className="text-sm text-green-500">Healthy</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <Footer language={language} />
    </div>
  )
}
