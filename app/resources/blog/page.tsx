"use client"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { useState } from "react"
import type { Language } from "@/lib/translations"
import { Card } from "@/components/ui/card"
import { Calendar, User } from "lucide-react"

export default function BlogPage() {
  const [language, setLanguage] = useState<Language>("en")

  const articles = [
    {
      title: "Getting Started with AI-Powered Investing",
      excerpt: "Learn how to leverage artificial intelligence to make smarter investment decisions.",
      author: "Sarah Chen",
      date: "Dec 15, 2025",
    },
    {
      title: "Cryptocurrency Market Trends in 2025",
      excerpt: "Explore the latest trends and opportunities in the cryptocurrency market.",
      author: "John Smith",
      date: "Dec 12, 2025",
    },
    {
      title: "Portfolio Diversification Strategies",
      excerpt: "Master the art of building a balanced and resilient investment portfolio.",
      author: "Mike Johnson",
      date: "Dec 10, 2025",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar language={language} onLanguageChange={setLanguage} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Blog</h1>
        <p className="text-xl text-muted-foreground mb-12">Latest insights and updates about investing and trading.</p>

        <div className="grid md:grid-cols-2 gap-8">
          {articles.map((article, idx) => (
            <Card key={idx} className="bg-card border-border p-6 hover:border-accent/50 transition cursor-pointer">
              <h3 className="text-xl font-bold mb-2">{article.title}</h3>
              <p className="text-muted-foreground mb-4">{article.excerpt}</p>
              <div className="flex gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <User className="w-4 h-4" />
                  {article.author}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {article.date}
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
