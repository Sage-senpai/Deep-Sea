"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Home, User, Download, Upload, History, TrendingUp, BarChart3, Share2, Menu, X, LogOut } from "lucide-react"

const mainNavigation = [
  { name: "Dashboard", href: "/dashboard", icon: Home },
  { name: "Profile", href: "/dashboard/profile", icon: User },
]

const financeNavigation = [
  { name: "Deposit", href: "/dashboard/deposit", icon: Download },
  { name: "Withdraw", href: "/dashboard/withdraw", icon: Upload },
  { name: "Transactions", href: "/dashboard/transactions", icon: History },
]

const investmentNavigation = [
  { name: "Trading Plans", href: "/dashboard/trading-plans", icon: TrendingUp },
  { name: "My Plans", href: "/dashboard/my-plans", icon: BarChart3 },
  { name: "Profit History", href: "/dashboard/profit-history", icon: History },
]

const servicesNavigation = [{ name: "Referrals", href: "/dashboard/referrals", icon: Share2 }]

export default function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)

  const handleLogout = () => {
    localStorage.removeItem("user")
    setIsOpen(false)
    router.push("/login")
  }

  const NavLink = ({ item }: { item: { name: string; href: string; icon: any } }) => {
    const Icon = item.icon
    const isActive = pathname === item.href
    return (
      <Link
        href={item.href}
        onClick={() => setIsOpen(false)}
        className={`flex items-center gap-3 px-4 py-2 rounded-lg transition ${
          isActive ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground"
        }`}
      >
        <Icon className="w-5 h-5" />
        <span>{item.name}</span>
      </Link>
    )
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 hover:bg-secondary rounded-lg"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      <div
        className={`fixed md:static top-0 left-0 h-screen z-40 transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        } w-64 bg-card border-r border-border p-6 overflow-y-auto`}
      >
        {/* Logo */}
        <div className="flex items-center gap-2 mb-8">
          <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
            <span className="text-accent-foreground font-bold">D</span>
          </div>
          <div>
            <p className="font-bold text-sm">Davi Sage</p>
            <p className="text-xs text-muted-foreground">online</p>
          </div>
        </div>

        {/* Balance Widget */}
        <div className="bg-secondary rounded-lg p-4 mb-8 border border-border">
          <p className="text-xs text-muted-foreground mb-1">Balance</p>
          <p className="text-2xl font-bold">$0.00</p>
        </div>

        {/* Navigation Sections */}
        <div className="space-y-8">
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase mb-3">MAIN</p>
            <div className="space-y-1">
              {mainNavigation.map((item) => (
                <NavLink key={item.href} item={item} />
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase mb-3">FINANCE</p>
            <div className="space-y-1">
              {financeNavigation.map((item) => (
                <NavLink key={item.href} item={item} />
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase mb-3">INVESTMENTS</p>
            <div className="space-y-1">
              {investmentNavigation.map((item) => (
                <NavLink key={item.href} item={item} />
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase mb-3">SERVICES</p>
            <div className="space-y-1">
              {servicesNavigation.map((item) => (
                <NavLink key={item.href} item={item} />
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-border">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition"
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      {isOpen && <div className="fixed inset-0 bg-black/50 md:hidden z-30" onClick={() => setIsOpen(false)} />}
    </>
  )
}
