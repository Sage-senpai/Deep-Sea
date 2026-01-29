"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { showToast } from "@/lib/toast-notifications"
import { User, Mail, Phone, Lock, Globe, Users, Shield, LockIcon } from "lucide-react"

/**
 * Signup Page Component
 *
 * Description: Two-column registration page matching login design
 *
 * Sections:
 * - Left Decorative Section: Animated feature checklist and branding
 * - Right Form Section: Account creation form with all required fields
 * - Form Validation: Client-side validation for all inputs
 */

export default function SignupPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    username: "",
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    country: "",
    referralId: "",
  })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (
      !formData.username ||
      !formData.fullName ||
      !formData.email ||
      !formData.phone ||
      !formData.password ||
      !formData.country
    ) {
      setError("Please fill in all required fields")
      showToast("Please fill in all required fields", "error", "Validation Error")
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match")
      showToast("Passwords do not match", "error", "Validation Error")
      return
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters")
      showToast("Password must be at least 6 characters", "error", "Validation Error")
      return
    }

    setLoading(true)

    try {
      // Simulate account creation
      const newUser = {
        username: formData.username,
        email: formData.email,
        role: "user",
      }
      localStorage.setItem("user", JSON.stringify(newUser))
      showToast("Account created successfully!", "success", "Welcome!")
      router.push("/dashboard")
    } catch {
      setError("Failed to create account. Please try again.")
      showToast("Failed to create account", "error", "Error")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card/30 to-background flex items-center justify-center">
      <div className="w-full h-screen flex">
        {/* Left Decorative Section */}
        <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-card to-background/50 border-r border-border/30 backdrop-blur-md flex-col justify-between p-8 relative overflow-hidden">
          {/* Animated background elements */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-10 w-32 h-32 bg-accent rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-40 h-40 bg-blue-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
          </div>

          {/* Logo */}
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-gradient-to-br from-accent to-blue-500 rounded-lg flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-xl">D</span>
              </div>
              <span className="font-bold text-xl bg-gradient-to-r from-accent to-blue-400 bg-clip-text text-transparent">
                DeepSea
              </span>
            </div>
          </div>

          {/* Feature List */}
          <div className="relative z-10 space-y-6">
            <h2 className="text-3xl font-bold">Simple, Secure, Reliable</h2>
            <p className="text-muted-foreground text-sm">
              Our advanced platform provides the tools and resources you need to succeed in today's market.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3 animate-slideRight">
                <div className="w-5 h-5 rounded-full bg-green-500/20 border border-green-500 flex items-center justify-center flex-shrink-0 mt-1">
                  <Shield size={12} className="text-green-400" />
                </div>
                <div>
                  <p className="font-semibold text-sm">Secure Trading</p>
                  <p className="text-xs text-muted-foreground">State-of-the-art security features</p>
                </div>
              </div>
              <div className="flex items-start gap-3 animate-slideRight delay-100">
                <div className="w-5 h-5 rounded-full bg-green-500/20 border border-green-500 flex items-center justify-center flex-shrink-0 mt-1">
                  <LockIcon size={12} className="text-green-400" />
                </div>
                <div>
                  <p className="font-semibold text-sm">Real-Time Analytics</p>
                  <p className="text-xs text-muted-foreground">Up-to-the-minute market data</p>
                </div>
              </div>
              <div className="flex items-start gap-3 animate-slideRight delay-200">
                <div className="w-5 h-5 rounded-full bg-green-500/20 border border-green-500 flex items-center justify-center flex-shrink-0 mt-1">
                  <Users size={12} className="text-green-400" />
                </div>
                <div>
                  <p className="font-semibold text-sm">Expert Support</p>
                  <p className="text-xs text-muted-foreground">24/7 customer support available</p>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative Avatars */}
          <div className="relative z-10 flex items-end gap-3 justify-center">
            {[1, 2, 3, 4, 5].map((_, i) => (
              <div
                key={i}
                className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-blue-500 flex items-center justify-center text-xs font-bold animate-bounce"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {String.fromCharCode(65 + i)}
              </div>
            ))}
          </div>
        </div>

        {/* Right Form Section */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-4 md:p-8 overflow-y-auto">
          <div className="w-full max-w-md my-8">
            {/* Form Header */}
            <div className="space-y-8">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-white">Create an Account</h1>
                <p className="text-muted-foreground mt-2">Fill in your details to get started</p>
              </div>

              {/* Signup Form */}
              <form onSubmit={handleSignup} className="space-y-4">
                {/* Username Input */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Username <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                    <Input
                      type="text"
                      name="username"
                      placeholder="Enter unique username"
                      value={formData.username}
                      onChange={handleChange}
                      className="pl-10 bg-card/50 border-border/50 focus:border-accent backdrop-blur-sm"
                      disabled={loading}
                    />
                  </div>
                </div>

                {/* Full Name Input */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                    <Input
                      type="text"
                      name="fullName"
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="pl-10 bg-card/50 border-border/50 focus:border-accent backdrop-blur-sm"
                      disabled={loading}
                    />
                  </div>
                </div>

                {/* Email Input */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                    <Input
                      type="email"
                      name="email"
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="pl-10 bg-card/50 border-border/50 focus:border-accent backdrop-blur-sm"
                      disabled={loading}
                    />
                  </div>
                </div>

                {/* Phone Input */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                    <Input
                      type="tel"
                      name="phone"
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={handleChange}
                      className="pl-10 bg-card/50 border-border/50 focus:border-accent backdrop-blur-sm"
                      disabled={loading}
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Password <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                    <Input
                      type="password"
                      name="password"
                      placeholder="Create password"
                      value={formData.password}
                      onChange={handleChange}
                      className="pl-10 bg-card/50 border-border/50 focus:border-accent backdrop-blur-sm"
                      disabled={loading}
                    />
                  </div>
                </div>

                {/* Confirm Password Input */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Confirm Password <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                    <Input
                      type="password"
                      name="confirmPassword"
                      placeholder="Confirm password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="pl-10 bg-card/50 border-border/50 focus:border-accent backdrop-blur-sm"
                      disabled={loading}
                    />
                  </div>
                </div>

                {/* Country Select */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Country <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                    <select
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      className="w-full pl-10 pr-3 py-2 bg-card/50 border border-border/50 rounded-lg focus:border-accent outline-none text-foreground backdrop-blur-sm disabled:opacity-50"
                      disabled={loading}
                    >
                      <option value="">Select your country</option>
                      <option value="US">United States</option>
                      <option value="UK">United Kingdom</option>
                      <option value="CA">Canada</option>
                      <option value="AU">Australia</option>
                      <option value="DE">Germany</option>
                      <option value="FR">France</option>
                      <option value="JP">Japan</option>
                      <option value="SG">Singapore</option>
                    </select>
                  </div>
                </div>

                {/* Referral ID Input */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Referral ID (Optional)</label>
                  <div className="relative">
                    <Users className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                    <Input
                      type="text"
                      name="referralId"
                      placeholder="Enter referral ID if you have one"
                      value={formData.referralId}
                      onChange={handleChange}
                      className="pl-10 bg-card/50 border-border/50 focus:border-accent backdrop-blur-sm"
                      disabled={loading}
                    />
                  </div>
                </div>

                {/* Error Message */}
                {error && (
                  <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-3 text-red-400 text-sm animate-slideDown">
                    {error}
                  </div>
                )}

                {/* Create Account Button */}
                <Button
                  className="w-full bg-gradient-to-r from-accent to-blue-600 hover:opacity-90 text-accent-foreground h-11 font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-accent/50 mt-2"
                  disabled={loading}
                >
                  {loading ? "Creating Account..." : "Create Account"}
                </Button>
              </form>

              {/* Footer */}
              <p className="text-center text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link href="/login" className="text-accent font-semibold hover:underline">
                  Sign in here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
