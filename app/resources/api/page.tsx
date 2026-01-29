"use client"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { useState } from "react"
import type { Language } from "@/lib/translations"
import { Card } from "@/components/ui/card"
import { Database, Shield, Zap } from "lucide-react"

export default function APIDocsPage() {
  const [language, setLanguage] = useState<Language>("en")

  const endpoints = [
    {
      method: "GET",
      path: "/api/markets",
      description: "Get real-time market data for all cryptocurrencies",
    },
    {
      method: "POST",
      path: "/api/orders",
      description: "Create a new trading order",
    },
    {
      method: "GET",
      path: "/api/portfolio",
      description: "Retrieve user portfolio details",
    },
    {
      method: "POST",
      path: "/api/withdraw",
      description: "Initiate a withdrawal request",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar language={language} onLanguageChange={setLanguage} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">API Documentation</h1>
        <p className="text-xl text-muted-foreground mb-12">
          Integrate DeepSea into your applications with our comprehensive REST API.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <Card className="bg-card border-border p-8">
            <Database className="w-12 h-12 text-accent mb-4" />
            <h3 className="text-2xl font-bold mb-2">REST API</h3>
            <p className="text-muted-foreground mb-4">
              Access market data, trading, and portfolio management through our REST endpoints.
            </p>
            <code className="bg-secondary p-3 rounded text-sm block">Base URL: api.deepsea.com/v1</code>
          </Card>

          <Card className="bg-card border-border p-8">
            <Shield className="w-12 h-12 text-accent mb-4" />
            <h3 className="text-2xl font-bold mb-2">Authentication</h3>
            <p className="text-muted-foreground mb-4">Secure API keys for authentication and rate limiting.</p>
            <code className="bg-secondary p-3 rounded text-sm block">Authorization: Bearer YOUR_API_KEY</code>
          </Card>
        </div>

        <Card className="bg-card border-border p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6">Available Endpoints</h2>
          <div className="space-y-4">
            {endpoints.map((endpoint, idx) => (
              <div key={idx} className="border-b border-border pb-4 last:border-b-0">
                <div className="flex items-center gap-4 mb-2">
                  <span className="bg-accent/20 text-accent px-3 py-1 rounded font-mono text-sm font-bold">
                    {endpoint.method}
                  </span>
                  <code className="font-mono text-sm font-semibold">{endpoint.path}</code>
                </div>
                <p className="text-muted-foreground text-sm">{endpoint.description}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="bg-card border-border p-8">
          <Zap className="w-8 h-8 text-accent mb-4" />
          <h3 className="text-xl font-bold mb-2">Getting Started</h3>
          <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
            <li>Sign up for a developer account</li>
            <li>Generate your API key from the dashboard</li>
            <li>Include the key in your request headers</li>
            <li>Start making API calls</li>
          </ol>
        </Card>
      </div>

      <Footer language={language} />
    </div>
  )
}
