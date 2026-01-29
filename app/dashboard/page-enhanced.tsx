"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Eye, EyeOff, ArrowDown, ArrowUp, TrendingUp, TrendingDown, Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { USER_CREDENTIALS, type User } from "@/lib/auth"
import { calculatePortfolioSummary, calculateAssetAllocation, generatePortfolioInsights, calculateExpectedReturns, calculateRiskScore, getRiskLevel, type PortfolioSummary } from "@/lib/portfolio-service"
import CryptoChartAdvanced from "@/components/crypto-chart-advanced"
import WaterLoading from "@/components/water-loading"

export default function DashboardEnhanced() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [portfolioSummary, setPortfolioSummary] = useState<PortfolioSummary | null>(null)
  const [loading, setLoading] = useState(true)
  const [balanceVisible, setBalanceVisible] = useState(true)
  const [insights, setInsights] = useState<string[]>([])

  useEffect(() => {
    // Load user from localStorage
    const loadUserData = async () => {
      try {
        const storedUser = localStorage.getItem('user')
        if (storedUser) {
          const userData = JSON.parse(storedUser)
          setUser(userData)

          // Calculate portfolio summary with live prices
          const summary = await calculatePortfolioSummary(userData)
          setPortfolioSummary(summary)

          // Generate insights
          const allocation = calculateAssetAllocation(summary.holdings)
          const riskScore = calculateRiskScore(summary.holdings, allocation)
          const diversityScore = 75 // Placeholder, would calculate properly
          const portfolioInsights = generatePortfolioInsights(summary, allocation, diversityScore)
          setInsights(portfolioInsights)
        } else {
          // Fallback to default user
          setUser(USER_CREDENTIALS)
          const summary = await calculatePortfolioSummary(USER_CREDENTIALS)
          setPortfolioSummary(summary)
        }
      } catch (error) {
        console.error("Error loading user data:", error)
        // Fallback
        setUser(USER_CREDENTIALS)
        setPortfolioSummary({
          totalValue: USER_CREDENTIALS.balance,
          totalChange24h: 0,
          totalChangePercent24h: 0,
          totalProfit: USER_CREDENTIALS.totalProfit,
          totalDeposit: USER_CREDENTIALS.totalDeposit,
          totalWithdrawal: USER_CREDENTIALS.totalWithdrawal,
          roi: 0,
          holdings: []
        })
      } finally {
        setLoading(false)
      }
    }

    loadUserData()

    // Refresh data every 60 seconds
    const interval = setInterval(loadUserData, 60000)
    return () => clearInterval(interval)
  }, [])

  if (loading || !user || !portfolioSummary) {
    return <WaterLoading message="Loading your dashboard..." fullScreen={false} />
  }

  const expectedReturns = calculateExpectedReturns(user)
  const allocation = calculateAssetAllocation(portfolioSummary.holdings)
  const riskScore = calculateRiskScore(portfolioSummary.holdings, allocation)
  const riskLevel = getRiskLevel(riskScore)

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value)
  }

  const formatPercentage = (value: number) => {
    const sign = value >= 0 ? '+' : ''
    return `${sign}${value.toFixed(2)}%`
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Welcome Header Section */}
      <div className="animate-slideDown">
        <h1 className="text-2xl md:text-3xl font-bold">Welcome back, {user.name}!</h1>
        <p className="text-muted-foreground flex items-center gap-2">
          {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-accent/20 text-accent border border-accent/30">
            {user.plan.toUpperCase()} Plan
          </span>
        </p>
      </div>

      {/* Main Account Overview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 animate-slideUp">
        {/* Balance Card */}
        <Card className="lg:col-span-2 bg-gradient-to-br from-cyan-900/20 via-card to-blue-900/20 border border-cyan-500/20 p-4 md:p-6 hover:border-cyan-500/40 transition-all duration-300 backdrop-blur-md shadow-xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-start mb-6 gap-4">
            <div className="w-full md:w-auto">
              <p className="text-xs md:text-sm text-cyan-400/80 mb-2 font-medium">Portfolio Value</p>
              <div className="flex items-center gap-3">
                <h2 className="text-2xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                  {balanceVisible ? formatCurrency(portfolioSummary.totalValue) : "••••••"}
                </h2>
                <button
                  onClick={() => setBalanceVisible(!balanceVisible)}
                  className="p-2 hover:bg-white/10 rounded-full transition-all"
                >
                  {balanceVisible ? (
                    <Eye className="w-5 h-5 text-cyan-400" />
                  ) : (
                    <EyeOff className="w-5 h-5 text-cyan-400" />
                  )}
                </button>
              </div>
              <div className="flex items-center gap-4 mt-3">
                <div className={`flex items-center gap-1 text-xs md:text-sm font-semibold ${
                  portfolioSummary.totalChangePercent24h >= 0 ? 'text-green-500' : 'text-red-500'
                }`}>
                  {portfolioSummary.totalChangePercent24h >= 0 ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  {formatPercentage(portfolioSummary.totalChangePercent24h)}
                </div>
                <span className="text-xs text-muted-foreground">24h Change</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-2 md:gap-3">
            <Button
              className="flex-1 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white transition-all duration-200 hover:shadow-lg hover:shadow-cyan-500/50"
              onClick={() => router.push("/dashboard/deposit")}
            >
              <ArrowDown className="w-4 h-4 mr-2" /> Deposit Funds
            </Button>
            <Button
              variant="outline"
              className="flex-1 bg-transparent border-cyan-500/30 hover:bg-cyan-500/10 hover:border-cyan-500/50 text-cyan-400 transition-all duration-200"
              onClick={() => router.push("/dashboard/withdraw")}
            >
              <ArrowUp className="w-4 h-4 mr-2" /> Withdraw
            </Button>
          </div>

          {/* Quick Info */}
          <div className="mt-4 p-3 bg-cyan-500/5 border border-cyan-500/20 rounded-lg">
            <div className="flex items-center justify-between text-xs">
              <span className="text-cyan-400/70">Available Balance:</span>
              <span className="font-semibold text-cyan-400">{formatCurrency(user.balance)}</span>
            </div>
          </div>
        </Card>

        {/* Risk & Expected Returns Card */}
        <Card className="bg-gradient-to-br from-card to-card/80 border border-border/50 p-4 md:p-6 hover:border-accent/50 transition-all duration-300 backdrop-blur-md">
          <div className="space-y-4">
            <div>
              <p className="text-xs text-muted-foreground mb-2">Risk Level</p>
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${riskLevel.color.replace('text-', 'bg-')}`}></div>
                <span className={`font-semibold ${riskLevel.color}`}>{riskLevel.label}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">{riskLevel.description}</p>
            </div>

            <div className="border-t border-border/50 pt-4">
              <p className="text-xs text-muted-foreground mb-2">Expected Returns</p>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground">Daily</span>
                  <span className="text-sm font-semibold text-green-500">{formatCurrency(expectedReturns.daily)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground">Monthly</span>
                  <span className="text-sm font-semibold text-green-500">{formatCurrency(expectedReturns.monthly)}</span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Statistics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4 animate-slideUp delay-100">
        <Card className="bg-gradient-to-br from-green-900/20 to-card/80 border border-green-500/20 p-3 md:p-4 hover:border-green-500/40 transition-all duration-300 backdrop-blur-md hover:scale-105">
          <p className="text-xs text-green-400/70 mb-1 md:mb-2 font-medium">Total Profit</p>
          <p className="text-lg md:text-2xl font-bold text-green-400">{formatCurrency(portfolioSummary.totalProfit)}</p>
          <p className="text-xs text-green-500 mt-1 md:mt-2 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            {formatPercentage(portfolioSummary.roi)} ROI
          </p>
        </Card>

        <Card className="bg-gradient-to-br from-blue-900/20 to-card/80 border border-blue-500/20 p-3 md:p-4 hover:border-blue-500/40 transition-all duration-300 backdrop-blur-md hover:scale-105">
          <p className="text-xs text-blue-400/70 mb-1 md:mb-2 font-medium">Active Plans</p>
          <p className="text-lg md:text-2xl font-bold text-blue-400">
            {user.investmentPlans.filter(p => p.status === 'active').length}
          </p>
          <p className="text-xs text-blue-500 mt-1 md:mt-2">🚀 Running</p>
        </Card>

        <Card className="bg-gradient-to-br from-cyan-900/20 to-card/80 border border-cyan-500/20 p-3 md:p-4 hover:border-cyan-500/40 transition-all duration-300 backdrop-blur-md hover:scale-105">
          <p className="text-xs text-cyan-400/70 mb-1 md:mb-2 font-medium">Total Deposit</p>
          <p className="text-lg md:text-2xl font-bold text-cyan-400">{formatCurrency(user.totalDeposit)}</p>
          <p className="text-xs text-cyan-500 mt-1 md:mt-2">📊 All time</p>
        </Card>

        <Card className="bg-gradient-to-br from-purple-900/20 to-card/80 border border-purple-500/20 p-3 md:p-4 hover:border-purple-500/40 transition-all duration-300 backdrop-blur-md hover:scale-105">
          <p className="text-xs text-purple-400/70 mb-1 md:mb-2 font-medium">Total Withdrawal</p>
          <p className="text-lg md:text-2xl font-bold text-purple-400">{formatCurrency(user.totalWithdrawal)}</p>
          <p className="text-xs text-purple-500 mt-1 md:mt-2">📈 All time</p>
        </Card>
      </div>

      {/* Portfolio Insights */}
      {insights.length > 0 && (
        <Card className="bg-gradient-to-br from-amber-900/10 to-card/80 border border-amber-500/20 p-4 animate-slideUp delay-150">
          <h3 className="text-sm font-semibold text-amber-400 mb-3 flex items-center gap-2">
            <span>💡</span> Portfolio Insights
          </h3>
          <div className="space-y-2">
            {insights.map((insight, index) => (
              <p key={index} className="text-sm text-muted-foreground leading-relaxed">
                {insight}
              </p>
            ))}
          </div>
        </Card>
      )}

      {/* Crypto Holdings */}
      {portfolioSummary.holdings.length > 0 && (
        <Card className="bg-card border border-border p-4 md:p-6 animate-slideUp delay-200">
          <h3 className="text-lg font-semibold mb-4">Your Crypto Holdings</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {portfolioSummary.holdings.slice(0, 6).map((holding, index) => (
              <div
                key={index}
                className="bg-secondary border border-border rounded-lg p-4 hover:border-accent/50 transition-all"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-semibold text-lg">{holding.symbol}</p>
                    <p className="text-xs text-muted-foreground">{holding.name}</p>
                  </div>
                  <span className={`text-xs font-semibold ${holding.change24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                    {formatPercentage(holding.change24h)}
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Amount:</span>
                    <span className="font-medium">{holding.amount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Value:</span>
                    <span className="font-semibold text-accent">{formatCurrency(holding.totalValue)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Live Cryptocurrency Chart */}
      <div className="animate-slideUp delay-300">
        <CryptoChartAdvanced />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 animate-slideUp delay-400">
        <Button
          variant="outline"
          className="h-20 flex flex-col items-center justify-center gap-2 hover:bg-accent/10 hover:border-accent/50"
          onClick={() => router.push("/dashboard/trading-plans")}
        >
          <span className="text-2xl">📊</span>
          <span className="text-xs font-medium">Trading Plans</span>
        </Button>
        <Button
          variant="outline"
          className="h-20 flex flex-col items-center justify-center gap-2 hover:bg-accent/10 hover:border-accent/50"
          onClick={() => router.push("/dashboard/transactions")}
        >
          <span className="text-2xl">💳</span>
          <span className="text-xs font-medium">Transactions</span>
        </Button>
        <Button
          variant="outline"
          className="h-20 flex flex-col items-center justify-center gap-2 hover:bg-accent/10 hover:border-accent/50"
          onClick={() => router.push("/dashboard/referrals")}
        >
          <span className="text-2xl">🎁</span>
          <span className="text-xs font-medium">Referrals</span>
        </Button>
        <Button
          variant="outline"
          className="h-20 flex flex-col items-center justify-center gap-2 hover:bg-accent/10 hover:border-accent/50"
          onClick={() => router.push("/dashboard/profile")}
        >
          <span className="text-2xl">⚙️</span>
          <span className="text-xs font-medium">Settings</span>
        </Button>
      </div>
    </div>
  )
}
