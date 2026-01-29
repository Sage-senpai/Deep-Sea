"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react"

interface FAQItem {
  question: string
  answer: string
  category: string
}

const faqs: FAQItem[] = [
  {
    category: "Getting Started",
    question: "What is DeepSea Investment?",
    answer: "DeepSea Investment is a cryptocurrency investment platform that allows you to invest in various digital assets and grow your portfolio. We offer different investment plans tailored to your risk tolerance and financial goals."
  },
  {
    category: "Getting Started",
    question: "How do I create an account?",
    answer: "Click on the 'Sign Up' button at the top right of the page. Fill in your details including email, name, and password. You'll receive a verification email to activate your account."
  },
  {
    category: "Getting Started",
    question: "Is there a minimum investment amount?",
    answer: "Yes, the minimum investment amount is $50. This allows us to maintain quality service while keeping our platform accessible to various investors."
  },
  {
    category: "Deposits & Withdrawals",
    question: "How do I deposit funds?",
    answer: "Navigate to Dashboard > Deposit. Select your preferred cryptocurrency or payment method, enter the amount, and follow the instructions. Deposits are typically processed within 24-48 hours."
  },
  {
    category: "Deposits & Withdrawals",
    question: "What cryptocurrencies do you support?",
    answer: "We support Bitcoin (BTC), Ethereum (ETH), USDT, BNB, and other major cryptocurrencies. Check the deposit page for the complete list of supported assets."
  },
  {
    category: "Deposits & Withdrawals",
    question: "How long do withdrawals take?",
    answer: "Withdrawal requests are typically processed within 24-48 hours. Processing time may vary depending on blockchain network congestion and verification requirements."
  },
  {
    category: "Deposits & Withdrawals",
    question: "Are there any withdrawal fees?",
    answer: "We charge a small network fee (typically 2%) to cover blockchain transaction costs. This fee varies depending on the cryptocurrency and network conditions."
  },
  {
    category: "Investment Plans",
    question: "What investment plans do you offer?",
    answer: "We offer four plans: Basic (starter level), Standard (balanced approach), Variety (diversified portfolio), and Asset (premium tier). Each plan has different features, ROI potential, and AI assistance levels."
  },
  {
    category: "Investment Plans",
    question: "Can I change my investment plan?",
    answer: "Yes, you can upgrade your plan at any time. Contact our support team or navigate to Dashboard > My Plans to view upgrade options."
  },
  {
    category: "Investment Plans",
    question: "What is the expected ROI?",
    answer: "ROI varies based on your chosen plan and market conditions. Our plans offer competitive returns ranging from 8-20% annually. Past performance doesn't guarantee future results."
  },
  {
    category: "Security",
    question: "How secure is my account?",
    answer: "We use industry-standard encryption, two-factor authentication, and cold storage for crypto assets. Your funds are protected with multi-signature wallets and regular security audits."
  },
  {
    category: "Security",
    question: "Do you offer two-factor authentication?",
    answer: "Yes, we highly recommend enabling 2FA for enhanced security. You can set it up in your account settings using Google Authenticator or similar apps."
  },
  {
    category: "Security",
    question: "What happens if I forget my password?",
    answer: "Click 'Forgot Password' on the login page. You'll receive a password reset link via email. Follow the instructions to create a new password."
  },
  {
    category: "AI Trading Assistant",
    question: "What is the AI Trading Assistant?",
    answer: "Our AI Trading Assistant analyzes market trends, provides investment recommendations, and helps optimize your portfolio based on your risk profile and investment goals."
  },
  {
    category: "AI Trading Assistant",
    question: "How accurate is the AI Assistant?",
    answer: "Our AI uses advanced algorithms and historical data analysis. While it provides valuable insights, no system can guarantee 100% accuracy. Always make informed decisions."
  },
  {
    category: "Account & Support",
    question: "How do I contact customer support?",
    answer: "You can reach us through the Messages section in your dashboard, email us at support@deepsea.com, or use the contact form on our website. Support is available 24/7."
  },
  {
    category: "Account & Support",
    question: "Can I have multiple accounts?",
    answer: "Each person is allowed one account to ensure security and compliance. Multiple accounts may result in suspension."
  },
  {
    category: "Account & Support",
    question: "How do I verify my account?",
    answer: "Navigate to Dashboard > Verify Account. Upload a government-issued ID and proof of address. Verification typically takes 24-48 hours."
  },
  {
    category: "Referrals",
    question: "Do you have a referral program?",
    answer: "Yes! Earn 10% commission on your referrals' deposits. Share your unique referral link from Dashboard > Referrals and start earning."
  },
  {
    category: "Referrals",
    question: "How do I get paid for referrals?",
    answer: "Referral commissions are automatically credited to your account balance and can be withdrawn or reinvested."
  }
]

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string>("All")

  const categories = ["All", ...Array.from(new Set(faqs.map(faq => faq.category)))]
  const filteredFAQs = selectedCategory === "All"
    ? faqs
    : faqs.filter(faq => faq.category === selectedCategory)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-accent/20 to-accent/5 border-b border-border py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
              <HelpCircle className="w-8 h-8 text-accent-foreground" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
            <p className="text-lg text-muted-foreground">
              Find answers to common questions about DeepSea Investment
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                  selectedCategory === category
                    ? "bg-accent text-accent-foreground"
                    : "bg-secondary text-foreground hover:bg-secondary/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* FAQ List */}
          <div className="space-y-4">
            {filteredFAQs.map((faq, index) => (
              <Card
                key={index}
                className="bg-card border-border overflow-hidden hover:border-accent/50 transition"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full p-6 text-left flex items-start justify-between gap-4"
                >
                  <div>
                    <span className="text-xs text-accent font-semibold mb-2 block">{faq.category}</span>
                    <h3 className="text-lg font-semibold">{faq.question}</h3>
                  </div>
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-1" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-1" />
                  )}
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-6">
                    <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </Card>
            ))}
          </div>

          {/* Still Have Questions */}
          <Card className="bg-gradient-to-r from-accent/20 to-accent/5 border-accent/50 p-8 mt-12 text-center">
            <h2 className="text-2xl font-bold mb-3">Still have questions?</h2>
            <p className="text-muted-foreground mb-6">
              Can't find what you're looking for? Our support team is here to help.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="/contact"
                className="px-6 py-3 bg-accent text-accent-foreground rounded-lg font-medium hover:bg-accent/90 transition"
              >
                Contact Support
              </a>
              <a
                href="/dashboard/messages"
                className="px-6 py-3 bg-secondary text-foreground rounded-lg font-medium hover:bg-secondary/80 transition"
              >
                Live Chat
              </a>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
