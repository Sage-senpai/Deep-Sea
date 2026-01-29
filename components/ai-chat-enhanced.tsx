"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/card"
import { Send, Loader2, Sparkles, AlertCircle } from "lucide-react"
import { sendAIMessage, getAIUsageStats, type AIMessage, type AIChatContext } from "@/lib/ai-service"
import { User } from "@/lib/auth"

interface Message {
  id: string
  text: string
  sender: "user" | "ai"
  timestamp: Date
}

interface AIChat EnhancedProps {
  user: User
}

export default function AIChatEnhanced({ user }: AIChatEnhancedProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: `Welcome to DeepSea AI, ${user.name}! As a ${user.plan.toUpperCase()} plan member, I can help you with ${getPlanFeatures(user.plan)}. What would you like to know?`,
      sender: "ai",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [usageStats, setUsageStats] = useState(getAIUsageStats(user.userId, user.plan))
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Update usage stats periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setUsageStats(getAIUsageStats(user.userId, user.plan))
    }, 5000)
    return () => clearInterval(interval)
  }, [user.userId, user.plan])

  const handleSendMessage = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    const userInput = input
    setInput("")
    setLoading(true)
    setError(null)

    try {
      // Build conversation history for context
      const conversationHistory: AIMessage[] = messages.slice(-5).map(msg => ({
        role: msg.sender === 'user' ? 'user' : 'assistant',
        content: msg.text,
        timestamp: msg.timestamp.toISOString()
      }))

      // Build user context
      const context: AIChatContext = {
        userId: user.userId,
        userName: user.name,
        planType: user.plan,
        balance: user.balance,
        portfolioValue: user.cryptoHoldings.reduce((sum, h) => sum + h.valueUSD, 0),
        cryptoHoldings: user.cryptoHoldings.map(h => ({
          symbol: h.symbol,
          amount: h.amount,
          value: h.valueUSD
        }))
      }

      // Send message to AI service
      const result = await sendAIMessage(userInput, context, conversationHistory)

      if (result.success && result.response) {
        const aiResponse: Message = {
          id: (Date.now() + 1).toString(),
          text: result.response.message,
          sender: "ai",
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, aiResponse])

        // Update usage stats
        if (result.rateLimitInfo) {
          setUsageStats({
            used: result.rateLimitInfo.remaining < usageStats.limit ? usageStats.limit - result.rateLimitInfo.remaining : usageStats.used + 1,
            limit: usageStats.limit,
            remaining: result.rateLimitInfo.remaining,
            resetTime: result.rateLimitInfo.resetTime,
            unlimited: usageStats.unlimited
          })
        }
      } else {
        setError(result.error || "Failed to get AI response")
        // Add error message to chat
        const errorMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: result.error || "I apologize, but I'm having trouble processing your request right now. Please try again later.",
          sender: "ai",
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, errorMessage])
      }
    } catch (err) {
      console.error("AI Chat Error:", err)
      setError("Failed to send message. Please try again.")
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "I apologize, but I encountered an error. Please try again in a moment.",
        sender: "ai",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const getPlanBadgeColor = (plan: string) => {
    switch (plan) {
      case 'basic':
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30'
      case 'standard':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30'
      case 'variety':
        return 'bg-purple-500/20 text-purple-400 border-purple-500/30'
      case 'asset':
        return 'bg-amber-500/20 text-amber-400 border-amber-500/30'
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30'
    }
  }

  return (
    <div className="flex flex-col h-full bg-card border border-border rounded-lg overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-900/30 to-blue-900/30 p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-lg text-foreground">DeepSea AI Assistant</h3>
              <p className="text-xs text-muted-foreground">Powered by Advanced AI</p>
            </div>
          </div>
          <div className={`px-3 py-1 rounded-full text-xs font-medium border ${getPlanBadgeColor(user.plan)}`}>
            {user.plan.toUpperCase()} Plan
          </div>
        </div>

        {/* Usage Stats */}
        {!usageStats.unlimited && (
          <div className="mt-3 space-y-1">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>AI Requests Today</span>
              <span>
                {usageStats.used} / {usageStats.limit}
              </span>
            </div>
            <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  usageStats.remaining < 5 ? 'bg-red-500' : usageStats.remaining < 20 ? 'bg-yellow-500' : 'bg-cyan-500'
                }`}
                style={{ width: `${((usageStats.limit - usageStats.remaining) / usageStats.limit) * 100}%` }}
              />
            </div>
            {usageStats.remaining < 5 && usageStats.remaining > 0 && (
              <p className="text-xs text-yellow-500 flex items-center gap-1 mt-1">
                <AlertCircle className="w-3 h-3" />
                Only {usageStats.remaining} requests remaining today
              </p>
            )}
          </div>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-transparent to-blue-950/5">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"} animate-fadeIn`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                message.sender === "user"
                  ? "bg-gradient-to-br from-cyan-600 to-blue-600 text-white ml-auto"
                  : "bg-secondary text-foreground border border-border"
              }`}
            >
              {message.sender === "ai" && (
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs font-medium text-cyan-400">DeepSea AI</span>
                </div>
              )}
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.text}</p>
              <p className="text-xs opacity-60 mt-2">
                {message.timestamp.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start animate-fadeIn">
            <div className="bg-secondary border border-border rounded-2xl px-4 py-3 max-w-[80%]">
              <div className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-cyan-400" />
                <span className="text-sm text-muted-foreground">AI is thinking...</span>
              </div>
            </div>
          </div>
        )}
        {error && (
          <div className="flex justify-center">
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-2 max-w-[80%]">
              <div className="flex items-center gap-2 text-red-400 text-sm">
                <AlertCircle className="w-4 h-4" />
                <span>{error}</span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-secondary/50 border-t border-border">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={usageStats.remaining === 0 ? "Daily limit reached" : "Ask me anything about investments..."}
            disabled={loading || usageStats.remaining === 0}
            className="flex-1 bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          />
          <Button
            onClick={handleSendMessage}
            disabled={loading || !input.trim() || usageStats.remaining === 0}
            className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white px-6 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </Button>
        </div>
        {usageStats.remaining === 0 && !usageStats.unlimited && (
          <p className="text-xs text-red-400 mt-2 flex items-center gap-1">
            <AlertCircle className="w-3 h-3" />
            You've reached your daily limit. Upgrade your plan for more AI requests!
          </p>
        )}
      </div>
    </div>
  )
}

function getPlanFeatures(plan: string): string {
  switch (plan) {
    case 'basic':
      return 'basic market information and general crypto education'
    case 'standard':
      return 'market analysis, price trends, and investment insights'
    case 'variety':
      return 'comprehensive portfolio analysis, market predictions, and strategic recommendations'
    case 'asset':
      return 'premium insights, advanced trading strategies, custom investment plans, and unlimited access to all AI features'
    default:
      return 'investment advice and market insights'
  }
}
