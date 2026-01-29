"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Eye, EyeOff } from "lucide-react"
import { useState } from "react"

export default function Profile() {
  const [showPassword, setShowPassword] = useState(false)

  const passwordRequirements = [
    { text: "Must be at least 8 characters long", met: true },
    { text: "Should contain at least one uppercase letter", met: true },
    { text: "Should contain at least one number", met: true },
    { text: "Should contain at least one special character", met: true },
  ]

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">Profile Settings</h1>
        <p className="text-muted-foreground">Manage your account and security preferences</p>
      </div>

      {/* Personal Information */}
      <Card className="bg-card border-border p-4 md:p-6">
        <h2 className="text-lg md:text-xl font-bold mb-6">Personal Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium block mb-2">First Name</label>
            <input
              type="text"
              defaultValue="Davi"
              className="w-full bg-secondary border border-border rounded-lg px-4 py-2 text-foreground"
            />
          </div>
          <div>
            <label className="text-sm font-medium block mb-2">Last Name</label>
            <input
              type="text"
              defaultValue="Sage"
              className="w-full bg-secondary border border-border rounded-lg px-4 py-2 text-foreground"
            />
          </div>
          <div className="md:col-span-2">
            <label className="text-sm font-medium block mb-2">Email</label>
            <input
              type="email"
              defaultValue="user@deepsea.com"
              disabled
              className="w-full bg-secondary border border-border rounded-lg px-4 py-2 text-foreground opacity-50"
            />
          </div>
        </div>
      </Card>

      {/* Change Password */}
      <Card className="bg-card border-border p-4 md:p-6">
        <h2 className="text-lg md:text-xl font-bold mb-6">Change Password</h2>

        <div className="space-y-4 mb-6">
          <div>
            <label className="text-sm font-medium block mb-2">Current Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                className="w-full bg-secondary border border-border rounded-lg px-4 py-2 text-foreground"
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium block mb-2">New Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                className="w-full bg-secondary border border-border rounded-lg px-4 py-2 text-foreground"
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium block mb-2">Confirm New Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                className="w-full bg-secondary border border-border rounded-lg px-4 py-2 text-foreground"
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Password Requirements */}
        <div className="mb-6 p-4 bg-secondary rounded-lg">
          <p className="font-semibold text-sm mb-3">Password Requirements</p>
          <ul className="space-y-2">
            {passwordRequirements.map((req) => (
              <li key={req.text} className="flex items-center gap-2 text-sm">
                <span className={req.met ? "text-green-500" : "text-muted-foreground"}>✓</span>
                <span className={req.met ? "text-green-500" : "text-muted-foreground"}>{req.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <Button className="w-full md:w-auto bg-gradient-to-r from-accent to-blue-600 hover:opacity-90 text-accent-foreground">
          🔒 Update Password
        </Button>
      </Card>

      {/* Advanced Security */}
      <Card className="bg-card border-border p-4 md:p-6">
        <h2 className="text-lg md:text-xl font-bold mb-4">Advanced Security</h2>
        <p className="text-muted-foreground text-sm">
          Enhance your account security with two-factor authentication, device management, and login history.
        </p>
        <Button variant="outline" className="mt-4 bg-transparent w-full md:w-auto">
          Configure Security Settings
        </Button>
      </Card>
    </div>
  )
}
