"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Eye, ArrowDown, ArrowUp } from "lucide-react"
import { useRouter } from "next/navigation"
import PortfolioOverview from "@/components/dashboard/portfolio-overview"
import InvestmentPlans from "@/components/dashboard/investment-plans"
import CryptoChartAdvanced from "@/components/crypto-chart-advanced"
import InvestmentStatisticsChart from "@/components/investment-statistics-chart"

/**
 * User Dashboard Page
 *
 * Description: Main user dashboard showing account overview, portfolio stats, and investment tracking
 *
 * Key Sections:
 * - Welcome Header: Personalized greeting with current date
 * - Account Balance Card: Current balance with deposit/withdraw buttons
 * - Portfolio Overview: Quick stats on total profit, bonus, deposits, withdrawals
 * - Investment Statistics Chart: Pie/Bar/Line charts for portfolio analysis
 * - Crypto Chart Advanced: Switchable cryptocurrency price chart with 50+ options
 * - Investment Plans: Available and active investment plans
 */

export default function Dashboard() {
  const router = useRouter()

  const handleDeposit = () => router.push("/dashboard/deposit")
  const handleWithdraw = () => router.push("/dashboard/withdraw")
  const handleMessages = () => router.push("/dashboard/messages")
  const handleProfile = () => router.push("/dashboard/profile")
  const handleTradingPlans = () => router.push("/dashboard/trading-plans")
  const handleMyPlans = () => router.push("/dashboard/my-plans")
  const handleProfitHistory = () => router.push("/dashboard/profit-history")
  const handleReferrals = () => router.push("/dashboard/referrals")

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Welcome Header Section */}
      <div className="animate-slideDown">
        <h1 className="text-2xl md:text-3xl font-bold">Welcome back, Davi Sage!</h1>
        <p className="text-muted-foreground">
          {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
        </p>
      </div>

      {/* Main Account Overview Grid - Improved responsive layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 animate-slideUp">
        <Card className="lg:col-span-2 bg-gradient-to-br from-card to-card/80 border border-border/50 p-4 md:p-6 hover:border-accent/50 transition-all duration-300 backdrop-blur-md">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-start mb-6 gap-4">
            <div className="w-full md:w-auto">
              <p className="text-xs md:text-sm text-muted-foreground mb-2">Account Balance</p>
              <h2 className="text-2xl md:text-4xl font-bold">$0.00</h2>
              <div className="flex items-center gap-2 mt-3 text-green-500 text-xs md:text-sm">
                <span>✓</span> Available for Withdrawal
              </div>
            </div>
            <Eye className="w-5 h-5 text-muted-foreground flex-shrink-0" />
          </div>
          <p className="text-xs text-muted-foreground mb-4">Last updated: {new Date().toLocaleString()}</p>
          <div className="flex flex-col sm:flex-row gap-2 md:gap-3">
            <Button
              className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground transition-all duration-200 hover:shadow-lg"
              onClick={handleDeposit}
            >
              <ArrowDown className="w-4 h-4 mr-2" /> Deposit
            </Button>
            <Button
              variant="outline"
              className="flex-1 bg-transparent border-border hover:bg-secondary transition-all duration-200"
              onClick={handleWithdraw}
            >
              <ArrowUp className="w-4 h-4 mr-2" /> Withdraw
            </Button>
          </div>
        </Card>

        {/* Portfolio Overview Card */}
        <PortfolioOverview />
      </div>

      {/* Quick Statistics Grid - Improved mobile responsiveness */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4 animate-slideUp delay-100">
        <Card className="bg-gradient-to-br from-card to-card/80 border border-border/50 p-3 md:p-4 hover:border-accent/50 transition-all duration-300 backdrop-blur-md hover:scale-105">
          <p className="text-xs text-muted-foreground mb-1 md:mb-2">Total Profit</p>
          <p className="text-lg md:text-2xl font-bold">$0.00</p>
          <p className="text-xs text-green-500 mt-1 md:mt-2">↗ +2.5% Last period</p>
        </Card>
        <Card className="bg-gradient-to-br from-card to-card/80 border border-border/50 p-3 md:p-4 hover:border-accent/50 transition-all duration-300 backdrop-blur-md hover:scale-105">
          <p className="text-xs text-muted-foreground mb-1 md:mb-2">Bonus</p>
          <p className="text-lg md:text-2xl font-bold">$0.00</p>
          <p className="text-xs text-accent mt-1 md:mt-2">🎁 Rewards & Promotions</p>
        </Card>
        <Card className="bg-gradient-to-br from-card to-card/80 border border-border/50 p-3 md:p-4 hover:border-accent/50 transition-all duration-300 backdrop-blur-md hover:scale-105">
          <p className="text-xs text-muted-foreground mb-1 md:mb-2">Total Deposit</p>
          <p className="text-lg md:text-2xl font-bold">$0.00</p>
          <p className="text-xs text-muted-foreground mt-1 md:mt-2">📊 All time</p>
        </Card>
        <Card className="bg-gradient-to-br from-card to-card/80 border border-border/50 p-3 md:p-4 hover:border-accent/50 transition-all duration-300 backdrop-blur-md hover:scale-105">
          <p className="text-xs text-muted-foreground mb-1 md:mb-2">Total Withdrawal</p>
          <p className="text-lg md:text-2xl font-bold">$0.00</p>
          <p className="text-xs text-muted-foreground mt-1 md:mt-2">📈 All time</p>
        </Card>
      </div>

      {/* Investment Statistics Charts */}
      <div className="animate-slideUp delay-200">
        <InvestmentStatisticsChart />
      </div>

      {/* Live Cryptocurrency Chart - Main crypto display section */}
      <div className="animate-slideUp delay-300">
        <CryptoChartAdvanced />
      </div>

      {/* Available Investment Plans */}
      <div className="animate-slideUp delay-400">
        <InvestmentPlans />
      </div>
    </div>
  )
}
