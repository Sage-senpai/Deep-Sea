"use client"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { useState } from "react"
import type { Language } from "@/lib/translations"
import { Card } from "@/components/ui/card"
import { ChevronDown } from "lucide-react"

export default function HelpPage() {
  const [language, setLanguage] = useState<Language>("en")
  const [openFAQ, setOpenFAQ] = useState<number | null>(0)

  const faqs = [
    {
      question: "How do I get started with DeepSea?",
      answer:
        "Simply sign up, complete KYC verification, deposit funds, and choose an investment plan. Our AI will handle the rest.",
    },
    {
      question: "What is the minimum investment?",
      answer: "Our Starter plan requires a minimum of $50. Higher plans start at $500.",
    },
    {
      question: "How often will I receive profits?",
      answer: "Profits are calculated daily and can be withdrawn at any time or reinvested automatically.",
    },
    {
      question: "Is my money safe?",
      answer:
        "We use military-grade encryption, cold storage for 95% of assets, and are fully insured against breaches.",
    },
    {
      question: "What happens if I need to withdraw?",
      answer: "You can withdraw at any time. Funds are processed within 24-48 hours depending on your payment method.",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar language={language} onLanguageChange={setLanguage} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Help Center</h1>
        <p className="text-xl text-muted-foreground mb-12">Find answers to common questions.</p>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <Card
              key={idx}
              className="bg-card border-border overflow-hidden cursor-pointer"
              onClick={() => setOpenFAQ(openFAQ === idx ? null : idx)}
            >
              <div className="p-6 flex items-center justify-between">
                <h3 className="font-semibold text-lg">{faq.question}</h3>
                <ChevronDown className={`w-5 h-5 transition ${openFAQ === idx ? "rotate-180" : ""}`} />
              </div>
              {openFAQ === idx && (
                <div className="px-6 pb-6 border-t border-border text-muted-foreground">{faq.answer}</div>
              )}
            </Card>
          ))}
        </div>
      </div>

      <Footer language={language} />
    </div>
  )
}
