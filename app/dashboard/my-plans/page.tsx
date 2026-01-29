"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertCircle } from "lucide-react"
import { useRouter } from "next/navigation"

/**
 * My Plans Page Component
 *
 * Description: User's personal investment plans page
 *
 * Sections:
 * - Header: Page title and description
 * - Total Investments Widget: Summary of total investments
 * - Empty State: Message when no plans are active
 * - Buy a Plan Button: Now navigates to trading plans
 */

export default function MyPlans() {
  const router = useRouter()

  const handleBuyPlan = () => {
    router.push("/dashboard/trading-plans")
  }

  return (
    <div className="p-4 md:p-6 space-y-6 animate-fadeIn">
      {/* Page Header */}
      <div className="animate-slideDown">
        <h1 className="text-2xl md:text-3xl font-bold">Investment Plans</h1>
        <p className="text-muted-foreground">All Plans</p>
      </div>

      {/* Total Investments Widget */}
      <Card className="bg-gradient-to-br from-card to-card/80 border-border/50 p-4 md:p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 backdrop-blur-md hover:border-accent/50 transition-all duration-300">
        <h2 className="text-2xl font-bold">Investment Plans</h2>
        <div className="text-right w-full md:w-auto">
          <p className="text-xs md:text-sm text-muted-foreground">Total Investments</p>
          <p className="text-2xl md:text-3xl font-bold">$0.00</p>
        </div>
      </Card>

      {/* Empty State */}
      <Card className="bg-gradient-to-br from-card to-card/80 border-border/50 p-8 md:p-12 text-center backdrop-blur-md animate-slideUp">
        <AlertCircle className="w-12 md:w-16 h-12 md:h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
        <h3 className="text-xl md:text-2xl font-bold mb-2">No Investment Plans</h3>
        <p className="text-muted-foreground mb-6 text-sm md:text-base">
          You do not have an investment plan at the moment or no value match your query.
        </p>
        <Button
          className="bg-gradient-to-r from-accent to-blue-600 hover:opacity-90 text-accent-foreground transition-all duration-200 hover:shadow-lg w-full md:w-auto"
          onClick={handleBuyPlan}
        >
          🛍️ Buy a plan
        </Button>
      </Card>
    </div>
  )
}
