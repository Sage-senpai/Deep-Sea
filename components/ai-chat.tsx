"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Send, Loader2 } from "lucide-react"

interface Message {
  id: string
  text: string
  sender: "user" | "ai"
  timestamp: Date
}

export default function AIChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Welcome to DeepSea AI! I can help you analyze market trends, manage your portfolio, and provide investment insights. What would you like to know?",
      sender: "ai",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const generateAIResponse = (userMessage: string): string => {
    const responses: { [key: string]: string } = {
      bitcoin:
        "Bitcoin is currently trading at $91,567. With a 2.9% increase in 24h, it's showing strong momentum. Consider your risk tolerance before investing.",
      ethereum:
        "Ethereum is at $3,143 with a 3.66% gain. The network continues to process thousands of transactions daily. Would you like to know more about ETH staking?",
      portfolio:
        "To optimize your portfolio, I recommend diversifying across different asset classes. Current market conditions favor a 40% crypto, 30% forex, 20% real estate split.",
      risk: "Your risk tolerance is moderate. I suggest using stop-loss orders and keeping your portfolio diversified to minimize potential losses.",
      market:
        "Market sentiment is currently bullish. Major indices are up, and trading volume is healthy. Consider taking advantage of current opportunities.",
      profit:
        "Your current profit is tracking at +12.4% this month. Maintain your strategy and avoid overtrading. Would you like to adjust your trading plan?",
    }

    const lowerMessage = userMessage.toLowerCase()
    for (const [key, response] of Object.entries(responses)) {
      if (lowerMessage.includes(key)) {
        return response
      }
    }

    return "I understand you're asking about investments. Based on current market data, I'd recommend checking your portfolio dashboard or consulting with our support team for personalized advice. Is there something specific you'd like to know?"
  }

  const handleSendMessage = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setLoading(true)

    // Simulate AI processing delay
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const aiResponse: Message = {
      id: (Date.now() + 1).toString(),
      text: generateAIResponse(input),
      sender: "ai",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, aiResponse])
    setLoading(false)
  }

  return (
    <div className="flex flex-col h-full bg-card rounded-lg border border-border overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-accent/20 to-accent/10 border-b border-border px-4 py-3">
        <h3 className="font-semibold text-sm">DeepSea AI Assistant</h3>
        <p className="text-xs text-muted-foreground">Ask about markets, portfolios, and investments</p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                message.sender === "user"
                  ? "bg-accent text-accent-foreground rounded-br-none"
                  : "bg-secondary text-foreground rounded-bl-none"
              }`}
            >
              {message.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-secondary text-foreground px-3 py-2 rounded-lg rounded-bl-none">
              <Loader2 className="w-4 h-4 animate-spin" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t border-border p-4 space-y-2">
        <input
          type="text"
          placeholder="Ask me anything about investments..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
          disabled={loading}
          className="w-full bg-secondary border border-border rounded-lg px-3 py-2 text-sm placeholder-muted-foreground focus:outline-none focus:border-accent transition"
        />
        <Button
          onClick={handleSendMessage}
          disabled={loading || !input.trim()}
          className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
          size="sm"
        >
          <Send className="w-4 h-4 mr-2" />
          Send
        </Button>
      </div>
    </div>
  )
}
