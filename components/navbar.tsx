"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import LanguageSwitcher from "@/components/language-switcher"
import { Menu, X } from "lucide-react"
import type { Language } from "@/lib/translations"
import { translations } from "@/lib/translations"

interface NavbarProps {
  language?: Language
  onLanguageChange?: (lang: Language) => void
}

/**
 * Navbar Component
 *
 * Description: Main navigation bar with language switching, authentication, and user controls
 *
 * Sections:
 * - Logo and Brand: Water-themed logo with DeepSea branding
 * - Navigation Links: Product, pricing, resources links
 * - Right Controls: Language switcher, notifications, KYC status, user profile
 * - Mobile Menu: Responsive hamburger menu
 */

export default function Navbar({ language = "en", onLanguageChange }: NavbarProps) {
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const t = translations[language]

  const handleGetStarted = () => {
    router.push("/login")
  }

  const handleSignIn = () => {
    router.push("/login")
  }

  const handleKYC = () => {
    router.push("/dashboard/verify-account")
  }

  const handleUserProfile = () => {
    router.push("/dashboard/profile")
  }

  return (
    <nav className="bg-gradient-to-r from-background/80 via-background/90 to-background/80 border-b border-border/30 sticky top-0 z-50 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity duration-200">
            {/* Water-themed logo */}
            <div className="w-8 h-8 bg-gradient-to-br from-accent to-blue-500 rounded-full flex items-center justify-center relative overflow-hidden shadow-lg hover:shadow-accent/50 transition-shadow duration-200">
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-accent-foreground" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
              </svg>
            </div>
            <span className="font-bold text-lg bg-gradient-to-r from-accent to-blue-400 bg-clip-text text-transparent">
              DeepSea
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <Link
              href="/products"
              className="text-sm text-muted-foreground hover:text-accent transition-colors duration-200"
            >
              {t.nav.products}
            </Link>
            <Link
              href="/pricing"
              className="text-sm text-muted-foreground hover:text-accent transition-colors duration-200"
            >
              {t.nav.pricing}
            </Link>
            <Link
              href="/resources/blog"
              className="text-sm text-muted-foreground hover:text-accent transition-colors duration-200"
            >
              {t.nav.resources}
            </Link>
            <Link
              href="/about"
              className="text-sm text-muted-foreground hover:text-accent transition-colors duration-200"
            >
              {t.nav.about}
            </Link>
            <Link
              href="/contact"
              className="text-sm text-muted-foreground hover:text-accent transition-colors duration-200"
            >
              {t.nav.contact}
            </Link>
          </div>

          {/* Right side: Language Switcher and Auth Buttons */}
          <div className="flex items-center gap-2 md:gap-4">
            {/* Language Switcher */}
            {onLanguageChange && (
              <LanguageSwitcher
                currentLanguage={language}
                onLanguageChange={onLanguageChange}
                className="hidden sm:block"
              />
            )}

            {/* Authentication Buttons - Desktop */}
            <Button
              variant="ghost"
              size="sm"
              className="text-sm hidden sm:inline-flex hover:text-accent transition-colors duration-200"
              onClick={handleSignIn}
            >
              {t.nav.signIn}
            </Button>
            <Button
              size="sm"
              className="bg-gradient-to-r from-accent to-blue-600 hover:opacity-90 text-accent-foreground hidden sm:inline-flex transition-all duration-200 hover:shadow-lg"
              onClick={handleGetStarted}
            >
              {t.nav.getStarted}
            </Button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 hover:bg-secondary rounded-md transition-all duration-200"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden pb-4 space-y-2 animate-slideDown">
            <Link
              href="/products"
              className="block px-4 py-2 text-sm text-muted-foreground hover:text-accent hover:bg-secondary rounded transition-all duration-200"
            >
              {t.nav.products}
            </Link>
            <Link
              href="/pricing"
              className="block px-4 py-2 text-sm text-muted-foreground hover:text-accent hover:bg-secondary rounded transition-all duration-200"
            >
              {t.nav.pricing}
            </Link>
            <Link
              href="/resources/blog"
              className="block px-4 py-2 text-sm text-muted-foreground hover:text-accent hover:bg-secondary rounded transition-all duration-200"
            >
              {t.nav.resources}
            </Link>
            <Link
              href="/about"
              className="block px-4 py-2 text-sm text-muted-foreground hover:text-accent hover:bg-secondary rounded transition-all duration-200"
            >
              {t.nav.about}
            </Link>
            <Link
              href="/contact"
              className="block px-4 py-2 text-sm text-muted-foreground hover:text-accent hover:bg-secondary rounded transition-all duration-200"
            >
              {t.nav.contact}
            </Link>
            <div className="px-4 pt-2 space-y-2">
              {onLanguageChange && (
                <LanguageSwitcher currentLanguage={language} onLanguageChange={onLanguageChange} className="w-full" />
              )}
              <Button
                variant="outline"
                size="sm"
                className="w-full text-sm bg-transparent hover:bg-secondary transition-all duration-200"
                onClick={handleSignIn}
              >
                {t.nav.signIn}
              </Button>
              <Button
                size="sm"
                className="w-full bg-gradient-to-r from-accent to-blue-600 hover:opacity-90 text-accent-foreground transition-all duration-200"
                onClick={handleGetStarted}
              >
                {t.nav.getStarted}
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
