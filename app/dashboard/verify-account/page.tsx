"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertCircle, CheckCircle2 } from "lucide-react"

export default function VerifyAccount() {
  return (
    <div className="p-6 space-y-6 max-w-2xl">
      <div>
        <h1 className="text-3xl font-bold">KYC Verification</h1>
        <p className="text-muted-foreground">Complete identity verification to unlock all features</p>
      </div>

      {/* Main Card */}
      <Card className="bg-card border-border p-12 text-center">
        <AlertCircle className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-30" />
        <h2 className="text-2xl font-bold mb-4">KYC Verification</h2>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          To comply with regulations, each participant will have to go through identity verification (KYC/AML) to
          prevent fraud.
        </p>

        <div className="bg-secondary rounded-lg p-6 mb-8">
          <p className="text-sm text-muted-foreground mb-3">Current Status</p>
          <div className="flex items-center justify-center gap-2">
            <AlertCircle className="w-5 h-5 text-red-500" />
            <span className="font-semibold text-red-500">Not Verified</span>
          </div>
        </div>

        <Button className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-3">Complete Your KYC</Button>
      </Card>

      {/* Requirements Card */}
      <Card className="bg-card border-border p-6">
        <h3 className="font-semibold mb-4">What You'll Need</h3>
        <div className="space-y-3">
          {[
            "Valid government-issued ID",
            "Proof of address (utility bill or bank statement)",
            "Selfie for identity verification",
          ].map((item) => (
            <div key={item} className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
              <span className="text-sm">{item}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Benefits Card */}
      <Card className="bg-accent/10 border border-accent/30 p-6">
        <h3 className="font-semibold mb-4">Benefits of Verified Account</h3>
        <ul className="space-y-2 text-sm">
          <li>✓ Unlimited deposits and withdrawals</li>
          <li>✓ Access to all investment plans</li>
          <li>✓ Full trading and referral features</li>
          <li>✓ Priority customer support</li>
        </ul>
      </Card>
    </div>
  )
}
