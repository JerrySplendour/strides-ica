'use client'

import { motion } from "framer-motion"
import Link from "next/link"
import { usePathname } from 'next/navigation'
import { LogOut, Home, BookOpen, Clock, User } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function DashboardSidebar() {
  const pathname = usePathname()
  const router = useRouter()

  const menuItems = [
    { icon: Home, label: "Dashboard", href: "/dashboard" },
    { icon: BookOpen, label: "Book Ride", href: "/book-ride" },
    { icon: Clock, label: "History", href: "/history" },
    { icon: User, label: "Profile", href: "/profile" },
  ]

  const handleLogout = () => {
    localStorage.removeItem("contractorCode")
    router.push("/login")
  }

  return (
    <motion.aside
      initial={{ x: -100 }}
      animate={{ x: 0 }}
      className="w-64 bg-background border-r border-border/30 flex flex-col h-screen sticky top-0 z-30"
    >
      {/* Logo Section */}
      <div className="p-8 border-b border-border/30">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-lg font-bold text-primary-foreground">ICA</span>
          </div>
          <div>
            <h1 className="text-sm font-bold text-foreground">Independent Contractor App</h1>
            <p className="text-xs text-muted-foreground">ST-Rides</p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 space-y-2 px-4 py-6 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon
          return (
            <Link key={item.href} href={item.href}>
              <motion.div
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                className={`px-4 py-3 rounded-lg font-medium transition-all duration-200 flex items-center gap-3 cursor-pointer group ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                    : "text-muted-foreground hover:text-foreground hover:bg-card"
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? "" : "group-hover:text-primary"}`} />
                <span>{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="ml-auto w-2 h-2 bg-primary-foreground rounded-full"
                  />
                )}
              </motion.div>
            </Link>
          )
        })}
      </nav>

      {/* Footer Section */}
      <div className="px-4 py-6 border-t border-border/30 space-y-4">
        <div className="bg-card rounded-lg p-4 border border-border/30">
          <p className="text-xs text-muted-foreground mb-2">Version</p>
          <p className="font-semibold text-foreground">2.1.0</p>
        </div>
        <motion.button
          whileHover={{ x: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleLogout}
          className="w-full px-4 py-3 rounded-lg font-medium text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all duration-200 flex items-center gap-3"
        >
          <LogOut className="w-5 h-5" />
          <span>Sign Out</span>
        </motion.button>
      </div>
    </motion.aside>
  )
}
