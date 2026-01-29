"use client"

import { useState } from "react"
import { Bell, Shield, User, Menu, X, LogOut, Settings, MessageSquare } from "lucide-react"
import { useRouter } from "next/navigation"
import { showToast } from "@/lib/toast-notifications"

/**
 * Dashboard TopBar Component
 *
 * Description: Top navigation bar for dashboard with KYC status, notifications, and user profile
 *
 * Sections:
 * - Left: Welcome message and status info
 * - Center: Empty (reserved for title)
 * - Right: KYC button, Notifications bell, User profile dropdown
 * - Mobile: Collapsible menu with all options
 */

export default function TopBar() {
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/login")
    showToast("You have been logged out", "info", "Goodbye!")
  }

  const handleKYC = () => {
    router.push("/dashboard/verify-account")
    setShowUserMenu(false)
    setIsOpen(false)
  }

  const handleProfile = () => {
    router.push("/dashboard/profile")
    setShowUserMenu(false)
    setIsOpen(false)
  }

  return (
    <div className="bg-gradient-to-r from-card/50 to-card/30 border-b border-border/50 px-4 md:px-6 py-3 md:py-4 flex justify-between items-center backdrop-blur-md sticky top-0 z-40">
      {/* Left Section - Empty on desktop, menu toggle on mobile */}
      <div className="hidden md:flex items-center gap-2">
        <div className="w-1 h-6 bg-gradient-to-b from-accent to-blue-500 rounded-full"></div>
      </div>

      {/* Center - Title area (can be filled with page title) */}
      <div className="hidden lg:flex items-center"></div>

      {/* Right Section - Controls */}
      <div className="flex items-center gap-2 md:gap-4 ml-auto">
        <button
          onClick={handleKYC}
          className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg bg-gradient-to-r from-accent/20 to-accent/10 hover:from-accent/30 hover:to-accent/20 border border-accent/30 hover:border-accent/50 transition-all duration-200 text-xs md:text-sm font-medium text-accent"
          title="KYC Verification"
        >
          <Shield size={16} />
          <span className="hidden md:inline">KYC</span>
        </button>

        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 hover:bg-secondary/50 rounded-lg transition-all duration-200 group"
            title="Notifications"
          >
            <Bell size={18} className="text-muted-foreground group-hover:text-accent transition-colors duration-200" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-72 bg-card border border-border/50 rounded-lg shadow-xl backdrop-blur-md p-4 space-y-3 animate-slideDown z-50">
              <h3 className="font-semibold text-sm">Notifications</h3>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                <div className="p-3 bg-secondary/50 rounded-lg border border-border/30 hover:border-accent/30 transition-all cursor-pointer">
                  <p className="text-xs font-medium">KYC Verification Required</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Complete your verification to unlock all features
                  </p>
                </div>
                <div className="p-3 bg-secondary/50 rounded-lg border border-border/30 hover:border-accent/30 transition-all cursor-pointer">
                  <p className="text-xs font-medium">Welcome Bonus Available</p>
                  <p className="text-xs text-muted-foreground mt-1">Claim your $50 welcome bonus now</p>
                </div>
              </div>
              <div className="text-center">
                <button className="text-xs text-accent hover:underline">View all notifications</button>
              </div>
            </div>
          )}
        </div>

        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-secondary/50 transition-all duration-200 group"
            title="User Profile"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-accent to-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-accent-foreground font-bold text-xs">Da</span>
            </div>
            <div className="hidden md:flex flex-col">
              <p className="font-semibold text-xs">Davi Sage</p>
              <p className="text-xs text-muted-foreground">davi@example.com</p>
            </div>
          </button>

          {/* User Menu Dropdown */}
          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-56 bg-card border border-border/50 rounded-lg shadow-xl backdrop-blur-md overflow-hidden animate-slideDown z-50">
              {/* Header */}
              <div className="bg-gradient-to-r from-accent/20 to-blue-500/20 border-b border-border/30 p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-accent to-blue-500 rounded-lg flex items-center justify-center">
                    <span className="text-accent-foreground font-bold">Da</span>
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Davi Sage</p>
                    <p className="text-xs text-muted-foreground">davi@example.com</p>
                  </div>
                </div>
              </div>

              {/* Menu Items */}
              <div className="p-2 space-y-1">
                <button
                  onClick={handleProfile}
                  className="w-full flex items-center gap-2 px-4 py-2 text-sm hover:bg-secondary rounded transition-colors"
                >
                  <User size={16} className="text-muted-foreground" />
                  My Profile
                </button>
                <button
                  onClick={() => {
                    router.push("/dashboard/messages")
                    setShowUserMenu(false)
                  }}
                  className="w-full flex items-center gap-2 px-4 py-2 text-sm hover:bg-secondary rounded transition-colors"
                >
                  <MessageSquare size={16} className="text-muted-foreground" />
                  Messages
                </button>
                <button
                  onClick={() => {
                    router.push("/dashboard/settings")
                    setShowUserMenu(false)
                  }}
                  className="w-full flex items-center gap-2 px-4 py-2 text-sm hover:bg-secondary rounded transition-colors"
                >
                  <Settings size={16} className="text-muted-foreground" />
                  Settings
                </button>
                <hr className="border-border/30 my-2" />
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-red-500/10 rounded transition-colors"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 hover:bg-secondary rounded-lg transition-all duration-200"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-16 right-4 w-56 bg-card border border-border/50 rounded-lg shadow-xl backdrop-blur-md md:hidden z-50 animate-slideDown">
          <button
            onClick={handleKYC}
            className="w-full flex items-center gap-2 px-4 py-3 text-sm hover:bg-secondary rounded-t border-b border-border/30 transition-colors"
          >
            <Shield className="w-4 h-4 text-accent" />
            KYC Verification
          </button>
          <button
            onClick={() => {
              setShowNotifications(!showNotifications)
              setIsOpen(false)
            }}
            className="w-full flex items-center gap-2 px-4 py-3 text-sm hover:bg-secondary border-b border-border/30 transition-colors relative"
          >
            <Bell className="w-4 h-4" />
            Notifications
            <span className="absolute right-4 top-3 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
          </button>
          <button
            onClick={handleProfile}
            className="w-full flex items-center gap-2 px-4 py-3 text-sm hover:bg-secondary border-b border-border/30 transition-colors"
          >
            <User className="w-4 h-4" />
            My Profile
          </button>
          <button
            onClick={() => {
              router.push("/dashboard/messages")
              setIsOpen(false)
            }}
            className="w-full flex items-center gap-2 px-4 py-3 text-sm hover:bg-secondary border-b border-border/30 transition-colors"
          >
            <MessageSquare className="w-4 h-4" />
            Messages
          </button>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-4 py-3 text-sm text-red-500 hover:bg-red-500/10 rounded-b transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      )}
    </div>
  )
}
