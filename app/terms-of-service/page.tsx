"use client"

import { Card } from "@/components/ui/card"
import { FileText, AlertCircle, Shield, DollarSign, Ban, Scale } from "lucide-react"

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-accent/20 to-accent/5 border-b border-border py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
              <FileText className="w-8 h-8 text-accent-foreground" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Terms of Service</h1>
            <p className="text-lg text-muted-foreground">
              Last updated: January 29, 2026
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Introduction */}
          <Card className="bg-card border-border p-8">
            <p className="text-muted-foreground leading-relaxed">
              Welcome to DeepSea Investment. By accessing or using our cryptocurrency investment platform, you agree to be bound by these Terms of Service. Please read these terms carefully before using our services.
            </p>
          </Card>

          {/* Agreement to Terms */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <Scale className="w-6 h-6 text-accent" />
              <h2 className="text-2xl font-bold">1. Agreement to Terms</h2>
            </div>
            <Card className="bg-card border-border p-6 space-y-4">
              <p className="text-muted-foreground text-sm">
                By creating an account and using DeepSea Investment, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree with these terms, you must not use our platform.
              </p>
              <p className="text-muted-foreground text-sm">
                We reserve the right to modify these terms at any time. Continued use of our services after changes are posted constitutes acceptance of the modified terms.
              </p>
            </Card>
          </section>

          {/* Eligibility */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-6 h-6 text-accent" />
              <h2 className="text-2xl font-bold">2. Eligibility Requirements</h2>
            </div>
            <Card className="bg-card border-border p-6">
              <p className="text-muted-foreground text-sm mb-4">
                To use our services, you must:
              </p>
              <ul className="space-y-3 text-muted-foreground text-sm">
                <li className="flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Be at least 18 years of age or the age of majority in your jurisdiction</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Have the legal capacity to enter into binding contracts</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Not be located in a restricted jurisdiction</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Complete our KYC (Know Your Customer) verification process</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Comply with all applicable laws and regulations in your jurisdiction</span>
                </li>
              </ul>
            </Card>
          </section>

          {/* Account Responsibilities */}
          <section>
            <h2 className="text-2xl font-bold mb-4">3. Account Responsibilities</h2>
            <Card className="bg-card border-border p-6 space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Account Security</h3>
                <p className="text-muted-foreground text-sm">
                  You are responsible for maintaining the confidentiality of your account credentials. You must immediately notify us of any unauthorized access or security breach.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Accurate Information</h3>
                <p className="text-muted-foreground text-sm">
                  You agree to provide accurate, current, and complete information during registration and to update such information as necessary.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">One Account Per Person</h3>
                <p className="text-muted-foreground text-sm">
                  You may only maintain one account. Multiple accounts may result in suspension or termination.
                </p>
              </div>
            </Card>
          </section>

          {/* Investment Terms */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <DollarSign className="w-6 h-6 text-accent" />
              <h2 className="text-2xl font-bold">4. Investment Terms</h2>
            </div>
            <Card className="bg-card border-border p-6 space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Investment Risks</h3>
                <p className="text-muted-foreground text-sm">
                  Cryptocurrency investments carry significant risk. You acknowledge that you may lose some or all of your investment. Past performance does not guarantee future results.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Deposits and Withdrawals</h3>
                <p className="text-muted-foreground text-sm">
                  Deposits are subject to a minimum amount of $50. Withdrawals are processed within 24-48 hours, subject to verification and network fees. We reserve the right to limit withdrawal amounts for security purposes.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Investment Plans</h3>
                <p className="text-muted-foreground text-sm">
                  Different investment plans offer varying levels of service and potential returns. ROI estimates are not guaranteed and are subject to market conditions.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Fees</h3>
                <p className="text-muted-foreground text-sm">
                  We charge a 2% withdrawal fee to cover network transaction costs. Fees are subject to change with notice.
                </p>
              </div>
            </Card>
          </section>

          {/* Prohibited Activities */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <Ban className="w-6 h-6 text-red-500" />
              <h2 className="text-2xl font-bold">5. Prohibited Activities</h2>
            </div>
            <Card className="bg-card border-border p-6">
              <p className="text-muted-foreground text-sm mb-4">
                You agree not to:
              </p>
              <ul className="space-y-3 text-muted-foreground text-sm">
                <li className="flex gap-2">
                  <span className="text-red-500 mt-1">✗</span>
                  <span>Use the platform for money laundering, terrorist financing, or other illegal activities</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-red-500 mt-1">✗</span>
                  <span>Provide false or misleading information</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-red-500 mt-1">✗</span>
                  <span>Attempt to gain unauthorized access to other accounts or systems</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-red-500 mt-1">✗</span>
                  <span>Use automated systems or bots to access the platform</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-red-500 mt-1">✗</span>
                  <span>Manipulate prices or engage in market manipulation</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-red-500 mt-1">✗</span>
                  <span>Reverse engineer or attempt to extract source code</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-red-500 mt-1">✗</span>
                  <span>Share your account credentials with third parties</span>
                </li>
              </ul>
            </Card>
          </section>

          {/* AI Trading Assistant */}
          <section>
            <h2 className="text-2xl font-bold mb-4">6. AI Trading Assistant</h2>
            <Card className="bg-card border-border p-6 space-y-4">
              <p className="text-muted-foreground text-sm">
                Our AI Trading Assistant provides analysis and recommendations based on algorithms and historical data. However:
              </p>
              <ul className="space-y-3 text-muted-foreground text-sm">
                <li className="flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>AI recommendations are not financial advice</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>We do not guarantee accuracy or profitability</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>You are responsible for all investment decisions</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>AI access levels vary by investment plan</span>
                </li>
              </ul>
            </Card>
          </section>

          {/* Intellectual Property */}
          <section>
            <h2 className="text-2xl font-bold mb-4">7. Intellectual Property</h2>
            <Card className="bg-card border-border p-6">
              <p className="text-muted-foreground text-sm">
                All content on the DeepSea Investment platform, including logos, trademarks, text, graphics, and software, is the property of DeepSea Investment or its licensors. You may not copy, modify, distribute, or create derivative works without our express written permission.
              </p>
            </Card>
          </section>

          {/* Limitation of Liability */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <AlertCircle className="w-6 h-6 text-amber-500" />
              <h2 className="text-2xl font-bold">8. Limitation of Liability</h2>
            </div>
            <Card className="bg-card border-border p-6 space-y-4">
              <p className="text-muted-foreground text-sm">
                TO THE MAXIMUM EXTENT PERMITTED BY LAW:
              </p>
              <ul className="space-y-3 text-muted-foreground text-sm">
                <li className="flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>DeepSea Investment is provided "as is" without warranties of any kind</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>We are not liable for investment losses or market volatility</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>We are not responsible for blockchain network failures or delays</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Our total liability shall not exceed the amount you paid in fees</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>We are not liable for damages resulting from unauthorized account access</span>
                </li>
              </ul>
            </Card>
          </section>

          {/* Termination */}
          <section>
            <h2 className="text-2xl font-bold mb-4">9. Account Termination</h2>
            <Card className="bg-card border-border p-6 space-y-4">
              <p className="text-muted-foreground text-sm">
                We reserve the right to suspend or terminate your account at any time for:
              </p>
              <ul className="space-y-2 text-muted-foreground text-sm">
                <li className="flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Violation of these Terms of Service</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Suspicious or fraudulent activity</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Failure to complete KYC verification</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Extended period of inactivity</span>
                </li>
              </ul>
              <p className="text-muted-foreground text-sm mt-4">
                You may close your account at any time by withdrawing all funds and contacting support.
              </p>
            </Card>
          </section>

          {/* Dispute Resolution */}
          <section>
            <h2 className="text-2xl font-bold mb-4">10. Dispute Resolution</h2>
            <Card className="bg-card border-border p-6">
              <p className="text-muted-foreground text-sm mb-4">
                Any disputes arising from these terms shall be resolved through:
              </p>
              <ol className="space-y-3 text-muted-foreground text-sm list-decimal list-inside">
                <li>Good faith negotiation between the parties</li>
                <li>Mediation if negotiation fails</li>
                <li>Binding arbitration in accordance with international arbitration rules</li>
              </ol>
            </Card>
          </section>

          {/* Governing Law */}
          <section>
            <h2 className="text-2xl font-bold mb-4">11. Governing Law</h2>
            <Card className="bg-card border-border p-6">
              <p className="text-muted-foreground text-sm">
                These Terms of Service shall be governed by and construed in accordance with international financial regulations and the laws of the jurisdiction where DeepSea Investment is registered.
              </p>
            </Card>
          </section>

          {/* Contact */}
          <Card className="bg-gradient-to-r from-accent/20 to-accent/5 border-accent/50 p-8 text-center">
            <h2 className="text-2xl font-bold mb-3">Questions About These Terms?</h2>
            <p className="text-muted-foreground mb-6">
              If you have questions about these Terms of Service, please contact us.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a
                href="mailto:legal@deepsea.com"
                className="px-6 py-3 bg-accent text-accent-foreground rounded-lg font-medium hover:bg-accent/90 transition"
              >
                Email: legal@deepsea.com
              </a>
              <a
                href="/contact"
                className="px-6 py-3 bg-secondary text-foreground rounded-lg font-medium hover:bg-secondary/80 transition"
              >
                Contact Support
              </a>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
