"use client"

import type React from "react"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Copy, CheckCircle, XCircle, Upload, FileText } from "lucide-react"
import { useState } from "react"
import { showToast } from "@/lib/toast-notifications"

/**
 * Deposit Page Component
 *
 * Description: Allows users to deposit funds via cryptocurrency payment methods
 *
 * Sections:
 * - Deposit Header: Page title and description
 * - Available Payment Methods: Shows wallet addresses for BTC, ETH, USDT with copy functionality
 * - Submit Deposit Form: Collects amount, method, and transaction screenshot
 * - Deposit History: Lists all user deposit requests and their status
 * - Security Notice: Important security warnings
 */

const paymentMethods = [
  { name: "Bitcoin", address: "1A1z7agoat2YLZW51Bc7M7kfqJ5v5nSnLw", symbol: "BTC" },
  { name: "Ethereum", address: "0x742d35Cc6634C0532925a3b844Bc7e7595f7bEb0", symbol: "ETH" },
  { name: "Tether USDT", address: "TQn2o7DL4PMY2vH8eVtbHhJ3xM12y", symbol: "USDT" },
]

interface DepositRequest {
  id: string
  amount: string
  method: string
  screenshot: string | null
  status: "pending" | "approved" | "rejected"
  reason?: string
  date: string
}

export default function Deposit() {
  const [copied, setCopied] = useState<string | null>(null)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [depositAmount, setDepositAmount] = useState("")
  const [selectedMethod, setSelectedMethod] = useState(paymentMethods[0].symbol)
  const [deposits, setDeposits] = useState<DepositRequest[]>([
    {
      id: "DEP001",
      amount: "2500",
      method: "BTC",
      screenshot: "screenshot.png",
      status: "approved",
      date: "Dec 10, 2025",
    },
  ])
  const [showUploadForm, setShowUploadForm] = useState(false)

  const handleCopy = (address: string) => {
    navigator.clipboard.writeText(address)
    setCopied(address)
    setTimeout(() => setCopied(null), 2000)
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setSelectedFile(e.target.files[0])
    }
  }

  const handleSubmitDeposit = () => {
    if (!depositAmount || !selectedMethod || !selectedFile) {
      showToast("Please fill all fields and select a screenshot", "error", "Validation Error")
      return
    }

    const newDeposit: DepositRequest = {
      id: `DEP${String(deposits.length + 1).padStart(3, "0")}`,
      amount: depositAmount,
      method: selectedMethod,
      screenshot: selectedFile.name,
      status: "pending",
      date: new Date().toLocaleDateString(),
    }

    setDeposits([newDeposit, ...deposits])
    setDepositAmount("")
    setSelectedFile(null)
    setShowUploadForm(false)

    showToast(`Deposit of ${depositAmount} ${selectedMethod} submitted for review`, "success", "Deposit Submitted")
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-500/20 text-green-500"
      case "rejected":
        return "bg-red-500/20 text-red-500"
      default:
        return "bg-yellow-500/20 text-yellow-500"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="w-4 h-4" />
      case "rejected":
        return <XCircle className="w-4 h-4" />
      default:
        return <FileText className="w-4 h-4" />
    }
  }

  return (
    <div className="space-y-6 w-full max-w-4xl animate-fadeIn">
      {/* Page Header */}
      <div className="animate-slideDown">
        <h1 className="text-2xl md:text-3xl font-bold">Deposit Funds</h1>
        <p className="text-muted-foreground">Add funds to your account via cryptocurrency</p>
      </div>

      {/* Available Payment Methods Section */}
      <Card className="bg-gradient-to-br from-card/80 to-card/40 border border-border/50 p-4 md:p-6 backdrop-blur-md hover:border-accent/30 transition-all duration-300 animate-slideUp">
        <h2 className="text-xl md:text-2xl font-bold mb-6">Available Payment Methods</h2>

        <div className="space-y-4">
          {paymentMethods.map((method, idx) => (
            <div
              key={method.symbol}
              className="border border-border/50 rounded-lg p-4 hover:border-accent/50 hover:bg-accent/5 transition-all duration-300 animate-slideUp backdrop-blur-sm"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-3 gap-2">
                <h3 className="font-semibold text-lg">{method.name}</h3>
                <span className="text-sm bg-gradient-to-r from-accent/20 to-blue-500/20 text-accent px-3 py-1 rounded-full border border-accent/30">
                  {method.symbol}
                </span>
              </div>

              <div className="bg-secondary/50 backdrop-blur-sm rounded p-3 mb-3 border border-border/30">
                <p className="text-xs text-muted-foreground mb-2">Wallet Address</p>
                <div className="flex items-center justify-between gap-2">
                  <code className="text-xs md:text-sm break-all text-accent/90">{method.address}</code>
                  <button
                    onClick={() => handleCopy(method.address)}
                    className="ml-2 p-2 hover:bg-accent/20 rounded transition flex-shrink-0 hover-glow"
                  >
                    {copied === method.address ? (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    ) : (
                      <Copy className="w-5 h-5 text-muted-foreground hover:text-accent" />
                    )}
                  </button>
                </div>
              </div>

              <p className="text-xs text-muted-foreground">
                Send your {method.name} to the address above. Minimum deposit: 0.001 {method.symbol}
              </p>
            </div>
          ))}
        </div>
      </Card>

      {/* Deposit Submission Form Section */}
      <Card className="bg-gradient-to-br from-card/80 to-card/40 border border-border/50 p-4 md:p-6 backdrop-blur-md hover:border-accent/30 transition-all duration-300 animate-slideUp delay-100">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
          <h2 className="text-xl md:text-2xl font-bold">Submit Deposit</h2>
          <Button
            onClick={() => setShowUploadForm(!showUploadForm)}
            className="w-full sm:w-auto bg-gradient-to-r from-accent to-blue-600 hover:opacity-90 text-accent-foreground"
          >
            {showUploadForm ? "Cancel" : "Submit Deposit"}
          </Button>
        </div>

        {showUploadForm && (
          <div className="space-y-4 p-4 bg-gradient-to-br from-secondary/50 to-secondary/30 rounded-lg border border-accent/30 backdrop-blur-sm animate-slideDown">
            {/* Select Payment Method Dropdown */}
            <div>
              <label className="text-sm font-semibold block mb-2">Select Payment Method</label>
              <select
                value={selectedMethod}
                onChange={(e) => setSelectedMethod(e.target.value)}
                className="w-full bg-background/50 border border-border/50 rounded-lg px-4 py-2 text-sm focus:border-accent outline-none transition backdrop-blur-sm"
              >
                {paymentMethods.map((method) => (
                  <option key={method.symbol} value={method.symbol}>
                    {method.name} ({method.symbol})
                  </option>
                ))}
              </select>
            </div>

            {/* Deposit Amount Input */}
            <div>
              <label className="text-sm font-semibold block mb-2">Amount Sent</label>
              <input
                type="number"
                value={depositAmount}
                onChange={(e) => setDepositAmount(e.target.value)}
                placeholder="e.g., 0.5"
                className="w-full bg-background/50 border border-border/50 rounded-lg px-4 py-2 text-sm focus:border-accent outline-none transition backdrop-blur-sm"
              />
            </div>

            {/* Screenshot Upload Area */}
            <div>
              <label className="text-sm font-semibold block mb-2">Transaction Screenshot</label>
              <div className="border-2 border-dashed border-accent/30 rounded-lg p-6 text-center cursor-pointer hover:border-accent/60 hover:bg-accent/5 transition-all">
                <input type="file" accept="image/*" onChange={handleFileSelect} className="hidden" id="file-input" />
                <label htmlFor="file-input" className="cursor-pointer block">
                  {selectedFile ? (
                    <div className="flex items-center justify-center gap-2 text-green-500 animate-slideDown">
                      <CheckCircle className="w-6 h-6" />
                      <span className="font-semibold">{selectedFile.name}</span>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Upload className="w-8 h-8 mx-auto text-muted-foreground" />
                      <p className="text-sm font-semibold">Click to upload screenshot</p>
                      <p className="text-xs text-muted-foreground">PNG, JPG up to 10MB</p>
                    </div>
                  )}
                </label>
              </div>
            </div>

            {/* Submit Button with Toast Notification */}
            <Button
              onClick={handleSubmitDeposit}
              className="w-full bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white font-semibold"
            >
              Submit Deposit Request
            </Button>
          </div>
        )}
      </Card>

      {/* Deposit History Section */}
      <Card className="bg-gradient-to-br from-card/80 to-card/40 border border-border/50 p-4 md:p-6 backdrop-blur-md hover:border-accent/30 transition-all duration-300 animate-slideUp delay-200">
        <h2 className="text-xl md:text-2xl font-bold mb-6">Deposit History</h2>

        {deposits.length === 0 ? (
          <p className="text-muted-foreground text-center py-8">No deposits yet</p>
        ) : (
          <div className="space-y-3 overflow-x-auto">
            {deposits.map((deposit) => (
              <div
                key={deposit.id}
                className="flex flex-col md:flex-row md:items-center md:justify-between p-4 bg-gradient-to-r from-secondary/50 to-secondary/30 rounded-lg border border-border/50 hover:border-accent/30 transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-4 md:mb-0">
                  <div className={`p-2 rounded-lg ${getStatusColor(deposit.status)}`}>
                    {getStatusIcon(deposit.status)}
                  </div>
                  <div>
                    <p className="font-semibold">
                      {deposit.amount} {deposit.method}
                    </p>
                    <p className="text-xs text-muted-foreground">{deposit.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  {deposit.screenshot && (
                    <button className="text-accent hover:text-accent/80 text-sm font-semibold transition">
                      View Screenshot
                    </button>
                  )}
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(deposit.status)}`}>
                    {deposit.status.charAt(0).toUpperCase() + deposit.status.slice(1)}
                  </span>
                </div>
                {deposit.reason && <p className="text-xs text-red-500 mt-2 md:mt-0">{deposit.reason}</p>}
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Security Notice Section */}
      <Card className="bg-gradient-to-r from-accent/10 to-blue-500/10 border border-accent/30 p-4 md:p-6 backdrop-blur-md animate-slideUp delay-300">
        <h3 className="font-semibold mb-2">Security Notice</h3>
        <p className="text-sm text-muted-foreground">
          Always verify wallet addresses before sending funds. DeepSea will never ask for your private keys or seed
          phrases.
        </p>
      </Card>
    </div>
  )
}
