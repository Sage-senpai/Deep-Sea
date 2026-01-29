"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, TrendingUp } from "lucide-react"
import { useState } from "react"
import { showToast } from "@/lib/toast-notifications"

/**
 * Investment Plans Component
 *
 * Description: Displays available investment plans with carousel navigation
 *
 * Sections:
 * - Plan Carousel: Scrollable list of 4 investment plans
 * - Plan Details: Description, duration, return rate, bonus
 * - Investment Modal: Detailed plan info with investment button
 * - Toast Notifications: Feedback on plan selection and investment
 */

const PLANS = [
  {
    id: "asset-manfaat",
    name: "Asset Manfaat Plan",
    minInvestment: "$100,000+",
    duration: "1 Week",
    returnRate: "50% Daily",
    bonus: "$0",
    description: "Premium investment plan with highest returns",
  },
  {
    id: "variety",
    name: "Variety Plan",
    minInvestment: "$5,000+",
    duration: "2 Weeks",
    returnRate: "30% Daily",
    bonus: "$500",
    description: "Diversified portfolio investment plan",
  },
  {
    id: "standard",
    name: "Standard Plan",
    minInvestment: "$500+",
    duration: "3 Weeks",
    returnRate: "20% Daily",
    bonus: "$100",
    description: "Balanced investment plan for steady growth",
  },
  {
    id: "basic",
    name: "Basic Plan",
    minInvestment: "$50+",
    duration: "4 Weeks",
    returnRate: "10% Daily",
    bonus: "$25",
    description: "Entry-level investment plan for beginners",
  },
]

export default function InvestmentPlans() {
  const [selectedPlan, setSelectedPlan] = useState(PLANS[0])
  const [showModal, setShowModal] = useState(false)

  const handlePlanSelect = (plan: (typeof PLANS)[0]) => {
    setSelectedPlan(plan)
    showToast(`Selected ${plan.name}`, "info", "Plan Selected")
    setShowModal(true)
  }

  const handleInvestNow = () => {
    showToast(
      `Investment in ${selectedPlan.name} initiated. Minimum required: ${selectedPlan.minInvestment}`,
      "success",
      "Investment Started",
    )
    setShowModal(false)
  }

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="border border-border rounded-xl p-6 bg-card">
        <h2 className="text-2xl font-bold mb-2">Investment Hub</h2>
        <p className="text-muted-foreground">Grow your wealth with our curated investment plans</p>
      </div>

      {/* Plans Display Card */}
      <Card className="bg-card border-border p-6">
        {/* Header with Title and Status */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-accent" />
              Curated Investment Plans
            </h3>
            <p className="text-xs text-green-500 mt-1">● Markets active</p>
          </div>
        </div>

        {/* Plan Carousel - Left Arrow, Plans Grid, Right Arrow */}
        <div className="flex items-center gap-4 mb-6">
          <Button variant="outline" size="icon">
            <ChevronLeft className="w-4 h-4" />
          </Button>

          <div className="grid md:grid-cols-4 gap-4 flex-1">
            {PLANS.map((plan) => (
              <button
                key={plan.id}
                onClick={() => handlePlanSelect(plan)}
                className={`rounded-lg p-4 text-left transition cursor-pointer ${
                  selectedPlan.id === plan.id
                    ? "bg-gradient-to-br from-accent to-blue-600 text-accent-foreground ring-2 ring-accent"
                    : "bg-card border border-border hover:border-accent hover:shadow-lg"
                }`}
              >
                <TrendingUp className="w-5 h-5 mb-2" />
                <p className="text-sm font-semibold">{plan.name}</p>
                <p
                  className={`text-xs mt-1 ${selectedPlan.id === plan.id ? "text-accent-foreground" : "text-muted-foreground"}`}
                >
                  {plan.minInvestment}
                </p>
              </button>
            ))}
          </div>

          <Button variant="outline" size="icon">
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Selected Plan Details Section */}
        <div className="border-t border-border pt-6">
          <h4 className="font-semibold mb-2">{selectedPlan.name}</h4>
          <p className="text-sm text-muted-foreground mb-4">{selectedPlan.description}</p>

          {/* Plan Metrics Grid */}
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="bg-secondary rounded p-4">
              <p className="text-xs text-muted-foreground">Duration</p>
              <p className="text-lg font-bold">{selectedPlan.duration}</p>
            </div>
            <div className="bg-secondary rounded p-4">
              <p className="text-xs text-muted-foreground">Return Rate</p>
              <p className="text-lg font-bold text-green-500">{selectedPlan.returnRate}</p>
            </div>
            <div className="bg-secondary rounded p-4">
              <p className="text-xs text-muted-foreground">Bonus</p>
              <p className="text-lg font-bold text-accent">{selectedPlan.bonus}</p>
            </div>
          </div>

          {/* Invest Now Button */}
          <Button
            className="bg-accent hover:bg-accent/90 text-accent-foreground w-full"
            onClick={() => setShowModal(true)}
          >
            Invest Now
          </Button>
        </div>
      </Card>

      {/* Investment Confirmation Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="bg-card border-border max-w-md w-full p-6">
            <h3 className="text-2xl font-bold mb-4">{selectedPlan.name}</h3>
            <p className="text-muted-foreground mb-6">{selectedPlan.description}</p>

            {/* Plan Details in Modal */}
            <div className="space-y-3 mb-6">
              <div className="flex justify-between p-3 bg-secondary rounded">
                <span className="text-muted-foreground">Minimum Investment:</span>
                <span className="font-semibold">{selectedPlan.minInvestment}</span>
              </div>
              <div className="flex justify-between p-3 bg-secondary rounded">
                <span className="text-muted-foreground">Duration:</span>
                <span className="font-semibold">{selectedPlan.duration}</span>
              </div>
              <div className="flex justify-between p-3 bg-secondary rounded">
                <span className="text-muted-foreground">Return Rate:</span>
                <span className="font-semibold text-green-500">{selectedPlan.returnRate}</span>
              </div>
              <div className="flex justify-between p-3 bg-secondary rounded">
                <span className="text-muted-foreground">Bonus:</span>
                <span className="font-semibold text-accent">{selectedPlan.bonus}</span>
              </div>
            </div>

            {/* Modal Action Buttons */}
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setShowModal(false)}>
                Close
              </Button>
              <Button className="flex-1 bg-accent hover:bg-accent/90" onClick={handleInvestNow}>
                Proceed to Investment
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
