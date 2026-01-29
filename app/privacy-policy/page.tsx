"use client"

import { Card } from "@/components/ui/card"
import { Shield, Lock, Eye, Database, UserCheck, Globe } from "lucide-react"

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-accent/20 to-accent/5 border-b border-border py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
              <Shield className="w-8 h-8 text-accent-foreground" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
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
              At DeepSea Investment, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our cryptocurrency investment platform.
            </p>
          </Card>

          {/* Information We Collect */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <Database className="w-6 h-6 text-accent" />
              <h2 className="text-2xl font-bold">Information We Collect</h2>
            </div>
            <Card className="bg-card border-border p-6 space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Personal Information</h3>
                <p className="text-muted-foreground text-sm">
                  When you create an account, we collect: full name, email address, phone number, date of birth, residential address, and government-issued identification documents for KYC verification.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Financial Information</h3>
                <p className="text-muted-foreground text-sm">
                  We collect cryptocurrency wallet addresses, transaction history, investment preferences, and account balance information.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Technical Information</h3>
                <p className="text-muted-foreground text-sm">
                  IP address, browser type, device information, operating system, login timestamps, and usage patterns are automatically collected.
                </p>
              </div>
            </Card>
          </section>

          {/* How We Use Your Information */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <Eye className="w-6 h-6 text-accent" />
              <h2 className="text-2xl font-bold">How We Use Your Information</h2>
            </div>
            <Card className="bg-card border-border p-6">
              <ul className="space-y-3 text-muted-foreground text-sm">
                <li className="flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>To create and manage your account and provide access to our services</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>To process deposits, withdrawals, and investment transactions</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>To verify your identity and comply with KYC/AML regulations</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>To provide customer support and respond to your inquiries</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>To send important notifications about your account and transactions</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>To improve our platform and develop new features</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>To detect and prevent fraud, security breaches, and illegal activities</span>
                </li>
              </ul>
            </Card>
          </section>

          {/* Data Security */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <Lock className="w-6 h-6 text-accent" />
              <h2 className="text-2xl font-bold">Data Security</h2>
            </div>
            <Card className="bg-card border-border p-6 space-y-4">
              <p className="text-muted-foreground text-sm">
                We implement industry-standard security measures to protect your information:
              </p>
              <ul className="space-y-3 text-muted-foreground text-sm">
                <li className="flex gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>256-bit SSL/TLS encryption for all data transmission</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Cold storage for cryptocurrency assets with multi-signature wallets</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Two-factor authentication (2FA) for account access</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Regular security audits and penetration testing</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Encrypted database storage with access controls</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>24/7 security monitoring and fraud detection systems</span>
                </li>
              </ul>
            </Card>
          </section>

          {/* Information Sharing */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <Globe className="w-6 h-6 text-accent" />
              <h2 className="text-2xl font-bold">Information Sharing</h2>
            </div>
            <Card className="bg-card border-border p-6 space-y-4">
              <p className="text-muted-foreground text-sm">
                We do not sell your personal information. We may share your data only in the following circumstances:
              </p>
              <ul className="space-y-3 text-muted-foreground text-sm">
                <li className="flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span><strong>Legal Requirements:</strong> When required by law, court order, or regulatory authorities</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span><strong>Service Providers:</strong> With trusted third-party service providers who assist in platform operations</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span><strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span><strong>Fraud Prevention:</strong> To prevent fraud and protect the security of our platform</span>
                </li>
              </ul>
            </Card>
          </section>

          {/* Your Rights */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <UserCheck className="w-6 h-6 text-accent" />
              <h2 className="text-2xl font-bold">Your Rights</h2>
            </div>
            <Card className="bg-card border-border p-6 space-y-4">
              <p className="text-muted-foreground text-sm">
                You have the following rights regarding your personal information:
              </p>
              <ul className="space-y-3 text-muted-foreground text-sm">
                <li className="flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span><strong>Access:</strong> Request a copy of your personal data</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span><strong>Correction:</strong> Update or correct inaccurate information</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span><strong>Deletion:</strong> Request deletion of your account and data (subject to legal requirements)</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span><strong>Export:</strong> Download your data in a portable format</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span><strong>Opt-out:</strong> Unsubscribe from marketing communications</span>
                </li>
              </ul>
            </Card>
          </section>

          {/* Cookies */}
          <section>
            <h2 className="text-2xl font-bold mb-4">Cookies and Tracking</h2>
            <Card className="bg-card border-border p-6">
              <p className="text-muted-foreground text-sm mb-4">
                We use cookies and similar tracking technologies to improve your experience, analyze platform usage, and provide personalized content. You can control cookie settings through your browser preferences.
              </p>
            </Card>
          </section>

          {/* Children's Privacy */}
          <section>
            <h2 className="text-2xl font-bold mb-4">Children's Privacy</h2>
            <Card className="bg-card border-border p-6">
              <p className="text-muted-foreground text-sm">
                Our platform is not intended for users under 18 years of age. We do not knowingly collect personal information from children. If you believe we have inadvertently collected such information, please contact us immediately.
              </p>
            </Card>
          </section>

          {/* Changes to Policy */}
          <section>
            <h2 className="text-2xl font-bold mb-4">Changes to This Policy</h2>
            <Card className="bg-card border-border p-6">
              <p className="text-muted-foreground text-sm">
                We may update this Privacy Policy from time to time. We will notify you of significant changes by email or through a prominent notice on our platform. Continued use of our services after changes constitute acceptance of the updated policy.
              </p>
            </Card>
          </section>

          {/* Contact */}
          <Card className="bg-gradient-to-r from-accent/20 to-accent/5 border-accent/50 p-8 text-center">
            <h2 className="text-2xl font-bold mb-3">Questions About Privacy?</h2>
            <p className="text-muted-foreground mb-6">
              If you have questions about this Privacy Policy or how we handle your data, please contact us.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a
                href="mailto:privacy@deepsea.com"
                className="px-6 py-3 bg-accent text-accent-foreground rounded-lg font-medium hover:bg-accent/90 transition"
              >
                Email: privacy@deepsea.com
              </a>
              <a
                href="/contact"
                className="px-6 py-3 bg-secondary text-foreground rounded-lg font-medium hover:bg-secondary/80 transition"
              >
                Contact Form
              </a>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
