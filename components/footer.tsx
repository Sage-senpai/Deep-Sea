"use client"

import Link from "next/link"
import { Facebook, Linkedin, Twitter, Youtube } from "lucide-react"
import type { Language } from "@/lib/translations"
import { translations } from "@/lib/translations"

interface FooterProps {
  language?: Language
}

export default function Footer({ language = "en" }: FooterProps) {
  const t = translations[language]

  const footerLinks = {
    Products: [
      { label: "AI Investment", href: "/products" },
      { label: "Crypto Trading", href: "/products" },
      { label: "FX Trading", href: "/products" },
      { label: "Real Estate", href: "/products" },
      { label: "Pricing", href: "/pricing" },
    ],
    Company: [
      { label: "About Us", href: "/about" },
      { label: "Careers", href: "/about" },
      { label: "Press", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
    Resources: [
      { label: "Blog", href: "/resources/blog" },
      { label: "Help Center", href: "/resources/help" },
      { label: "API Docs", href: "/resources/api" },
      { label: "Status", href: "/resources/status" },
    ],
  }

  const socialLinks = [
    { icon: Twitter, href: "#" },
    { icon: Linkedin, href: "#" },
    { icon: Facebook, href: "#" },
    { icon: Youtube, href: "#" },
  ]

  return (
    <footer className="bg-secondary border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-sm">D</span>
              </div>
              <span className="font-bold">DeepSea</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Empowering investors worldwide with AI-driven insights and cutting-edge trading technology.
            </p>
            <div className="flex gap-3 mt-4">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <Link
                    key={social.href}
                    href={social.href}
                    className="text-muted-foreground hover:text-accent transition"
                  >
                    <Icon className="w-5 h-5" />
                  </Link>
                )
              })}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-muted-foreground text-sm hover:text-foreground transition">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">© 2025 DeepSea. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="text-muted-foreground text-sm hover:text-foreground transition">
              Privacy Policy
            </Link>
            <Link href="#" className="text-muted-foreground text-sm hover:text-foreground transition">
              Terms of Service
            </Link>
            <Link href="#" className="text-muted-foreground text-sm hover:text-foreground transition">
              Cookie Settings
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
