"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { verifyCredentials, ADMIN_CREDENTIALS, USER_CREDENTIALS } from "@/lib/auth"
import { showToast } from "@/lib/toast-notifications"
import { Users, Lock, Mail, Shield, LogIn } from "lucide-react"

/**
 * Login Page Component
 *
 * Description: Two-column authentication page with role selection (Admin/User)
 *
 * Sections:
 * - Left Decorative Section: Animated user avatars and feature checklist
 * - Right Form Section: Role selector buttons, login form with email/password
 * - Demo Credentials: Display credentials for both admin and user roles
 * - Toast Notifications: Success/error feedback on login attempts
 */

export default function LoginPage() {
  const router = useRouter()
  const [role, setRole] = useState<"admin" | "user">("user")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleRoleSelect = (selectedRole: "admin" | "user") => {
    setRole(selectedRole)
    if (selectedRole === "admin") {
      setEmail(ADMIN_CREDENTIALS.email)
      setPassword(ADMIN_CREDENTIALS.password)
    } else {
      setEmail(USER_CREDENTIALS.email)
      setPassword(USER_CREDENTIALS.password)
    }
    setError("")
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    const result = verifyCredentials(email, password)
    if (result.success) {
      showToast(`Welcome back, ${result.name}!`, "success", "Login Successful")
      localStorage.setItem("user", JSON.stringify(result))
      // Route to appropriate dashboard based on role
      router.push(result.role === "admin" ? "/admin" : "/dashboard")
    } else {
      setError("Invalid email or password")
      showToast("Invalid email or password", "error", "Login Failed")
    }

    setLoading(false)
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
            <h2 className="text-3xl font-bold">Welcome Back</h2>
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
                  <Lock size={12} className="text-green-400" />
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
        <div className="w-full lg:w-1/2 flex items-center justify-center p-4 md:p-8">
          <div className="w-full max-w-md">
            {/* Form Card */}
            <div className="space-y-8 animate-fadeIn">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-white">Welcome Back</h1>
                <p className="text-muted-foreground mt-2">Sign in to your account to continue</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => handleRoleSelect("user")}
                  className={`p-3 md:p-4 rounded-lg border-2 transition-all duration-200 flex flex-col items-center gap-2 ${
                    role === "user"
                      ? "border-accent bg-accent/10 text-accent font-semibold"
                      : "border-border/50 bg-card/50 text-muted-foreground hover:border-accent/50"
                  }`}
                >
                  <Users size={20} />
                  <span className="text-xs md:text-sm">User Login</span>
                </button>
                <button
                  onClick={() => handleRoleSelect("admin")}
                  className={`p-3 md:p-4 rounded-lg border-2 transition-all duration-200 flex flex-col items-center gap-2 ${
                    role === "admin"
                      ? "border-accent bg-accent/10 text-accent font-semibold"
                      : "border-border/50 bg-card/50 text-muted-foreground hover:border-accent/50"
                  }`}
                >
                  <Shield size={20} />
                  <span className="text-xs md:text-sm">Admin Login</span>
                </button>
              </div>

              {/* Login Form */}
              <form onSubmit={handleLogin} className="space-y-4 animate-slideUp">
                {/* Email Input */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                    <Input
                      type="email"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10 bg-card/50 border-border/50 focus:border-accent backdrop-blur-sm"
                      disabled={loading}
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                    <Input
                      type="password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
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

                {/* Sign In Button */}
                <Button
                  className="w-full bg-gradient-to-r from-accent to-blue-600 hover:opacity-90 text-accent-foreground h-11 font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-accent/50"
                  disabled={loading}
                >
                  {loading ? "Signing in..." : "Sign In"}
                  {!loading && <LogIn className="w-4 h-4 ml-2" />}
                </Button>
              </form>

              <div className="bg-card/50 border border-border/30 rounded-lg p-4 backdrop-blur-sm space-y-3 animate-slideUp delay-100">
                <p className="text-xs font-semibold text-muted-foreground mb-3">Demo Credentials:</p>

                <div className="space-y-2">
                  <p className="text-xs font-medium text-accent flex items-center gap-2">
                    <Shield size={14} /> Admin Account
                  </p>
                  <p className="text-xs text-muted-foreground font-mono bg-background/50 p-2 rounded border border-border/30">
                    {ADMIN_CREDENTIALS.email}
                  </p>
                  <p className="text-xs text-muted-foreground font-mono bg-background/50 p-2 rounded border border-border/30">
                    {ADMIN_CREDENTIALS.password}
                  </p>
                </div>

                <div className="border-t border-border/30 pt-3">
                  <p className="text-xs font-medium text-foreground flex items-center gap-2">
                    <Users size={14} /> User Account
                  </p>
                  <p className="text-xs text-muted-foreground font-mono bg-background/50 p-2 rounded border border-border/30">
                    {USER_CREDENTIALS.email}
                  </p>
                  <p className="text-xs text-muted-foreground font-mono bg-background/50 p-2 rounded border border-border/30">
                    {USER_CREDENTIALS.password}
                  </p>
                </div>
              </div>

              {/* Footer */}
              <p className="text-center text-sm text-muted-foreground">
                Don't have an account?{" "}
                <Link href="/signup" className="text-accent font-semibold hover:underline transition-colors">
                  Sign up here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
