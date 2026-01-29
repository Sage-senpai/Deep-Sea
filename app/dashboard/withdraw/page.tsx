"use client"

import type React from "react"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertCircle, CheckCircle, Lock } from "lucide-react"
import { useState } from "react"
import { showToast } from "@/lib/toast-notifications"

/**
 * Withdrawal Page Component
 *
 * Description: Allows users to request fund withdrawals to cryptocurrency wallets
 *
 * Sections:
 * - Page Header: Title and description
 * - Available Balance: Shows current account balance available for withdrawal
 * - Withdrawal Request Form: Method selection, amount, and address input
 * - Processing Information: Fee and time estimates
 * - Security Info: 2FA requirement and processing details
 */

const withdrawalMethods = [
  { name: "Bitcoin", symbol: "BTC", fee: "0.5%", minWithdrawal: "0.001" },
  { name: "Ethereum", symbol: "ETH", fee: "0.5%", minWithdrawal: "0.01" },
  { name: "Tether USDT", symbol: "USDT", fee: "1%", minWithdrawal: "10" },
]

export default function Withdraw() {
  const [selectedMethod, setSelectedMethod] = useState("BTC")
  const [amount, setAmount] = useState("")
  const [address, setAddress] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!amount || !address) {
      showToast("Please enter amount and withdrawal address", "error", "Validation Error")
      return
    }

    setSubmitted(true)

    showToast(`Withdrawal request for ${amount} USD via ${selectedMethod} submitted`, "success", "Withdrawal Requested")

    setTimeout(() => {
      setSubmitted(false)
      setAmount("")
      setAddress("")
    }, 3000)
  }

  return (
    <div className="space-y-6 w-full max-w-4xl animate-fadeIn">
      {/* Page Header */}
      <div className="animate-slideDown">
        <h1 className="text-2xl md:text-3xl font-bold">Withdraw Funds</h1>
        <p className="text-muted-foreground">Transfer funds from your account to your wallet</p>
      </div>

      {/* Withdrawal Request Form Card */}
      <Card className="bg-gradient-to-br from-card/80 to-card/40 border border-border/50 p-4 md:p-6 backdrop-blur-md hover:border-accent/30 transition-all duration-300 animate-slideUp">
        <h2 className="text-2xl font-bold mb-6">Withdrawal Request</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Available Balance Display */}
          <div className="bg-gradient-to-r from-accent/20 to-blue-500/20 rounded-lg p-4 border border-accent/30 backdrop-blur-sm">
            <p className="text-sm text-muted-foreground mb-1">Available Balance</p>
            <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-accent to-blue-400 bg-clip-text text-transparent">
              $0.00
            </p>
            <p className="text-xs text-muted-foreground mt-2">Available for withdrawal</p>
          </div>

          {/* Withdrawal Method Selection */}
          <div>
            <label className="text-sm font-medium block mb-3">Select Withdrawal Method</label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {withdrawalMethods.map((method) => (
                <button
                  key={method.symbol}
                  type="button"
                  onClick={() => setSelectedMethod(method.symbol)}
                  className={`p-4 rounded-lg border-2 transition-all duration-300 text-left hover-glow ${
                    selectedMethod === method.symbol
                      ? "border-accent bg-gradient-to-br from-accent/20 to-accent/10 backdrop-blur-sm"
                      : "border-border/50 bg-card/50 hover:border-accent/50 backdrop-blur-sm"
                  }`}
                >
                  <p className="font-semibold">{method.name}</p>
                  <p className="text-xs text-muted-foreground mt-1">Fee: {method.fee}</p>
                  <p className="text-xs text-muted-foreground">
                    Min: {method.minWithdrawal} {method.symbol}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Withdrawal Amount Input */}
          <div>
            <label className="text-sm font-medium block mb-2">Withdrawal Amount (USD)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
              className="w-full bg-secondary/50 border border-border/50 rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:border-accent outline-none transition backdrop-blur-sm"
            />
            <p className="text-xs text-muted-foreground mt-2">
              Processing fee: ${(Number.parseFloat(amount) * 0.01).toFixed(2)}
            </p>
          </div>

          {/* Withdrawal Address Input */}
          <div>
            <label className="text-sm font-medium block mb-2">Withdrawal Address</label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter your wallet address"
              rows={3}
              className="w-full bg-secondary/50 border border-border/50 rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:border-accent outline-none transition resize-none backdrop-blur-sm"
            />
            <p className="text-xs text-muted-foreground mt-2">Make sure the address is correct for {selectedMethod}</p>
          </div>

          {/* Terms Checkbox */}
          <div className="flex items-start gap-3 p-3 bg-warning/10 border border-warning/20 rounded-lg">
            <input type="checkbox" id="terms" className="mt-1 cursor-pointer" />
            <label htmlFor="terms" className="text-sm text-muted-foreground cursor-pointer">
              I confirm that the withdrawal address is correct and I understand that transfers cannot be reversed
            </label>
          </div>

          {/* Submit Button with Toast Feedback */}
          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-accent to-blue-600 hover:opacity-90 text-accent-foreground py-3 font-semibold transition-all duration-200 hover:shadow-lg"
            disabled={submitted}
          >
            {submitted ? "✓ Withdrawal Submitted" : "Withdraw Funds"}
          </Button>
        </form>
      </Card>

      {/* Information Cards Section */}
      <div className="grid md:grid-cols-2 gap-4 animate-slideUp delay-100">
        {/* Processing Time Info */}
        <Card className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/30 p-4 backdrop-blur-md hover:border-blue-500/50 transition-all duration-300">
          <h3 className="font-semibold text-sm mb-2 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-blue-500" />
            Processing Time
          </h3>
          <p className="text-sm text-muted-foreground">
            Withdrawals typically process within 24-48 hours depending on network conditions
          </p>
        </Card>

        {/* Security Info */}
        <Card className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/30 p-4 backdrop-blur-md hover:border-green-500/50 transition-all duration-300">
          <h3 className="font-semibold text-sm mb-2 flex items-center gap-2">
            <Lock className="w-4 h-4 text-green-500" />
            Security
          </h3>
          <p className="text-sm text-muted-foreground">All withdrawals require 2FA verification for your protection</p>
        </Card>
      </div>

      {/* Additional Security Notice */}
      <Card className="bg-gradient-to-r from-accent/10 to-blue-500/10 border border-accent/30 p-4 md:p-6 backdrop-blur-md animate-slideUp delay-200">
        <h3 className="font-semibold mb-2 flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-green-500" />
          Security Notice
        </h3>
        <p className="text-sm text-muted-foreground">
          Always double-check wallet addresses before confirming withdrawals. DeepSea will never ask for your private
          keys or recovery phrases.
        </p>
      </Card>
    </div>
  )
}
