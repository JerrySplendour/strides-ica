'use client'

import { motion } from "framer-motion"
import { Bell, Settings, Search } from 'lucide-react'
import { useState } from "react"

interface DashboardHeaderProps {
  title: string
  user?: { name: string; initials?: string }
}

export default function DashboardHeader({ title, user }: DashboardHeaderProps) {
  const [notifications, setNotifications] = useState(2)

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-background border-b border-border/30 px-8 py-6 flex justify-between items-center sticky top-0 z-20"
    >
      <div>
        <h1 className="text-3xl font-bold text-foreground tracking-tight">{title}</h1>
        <p className="text-sm text-muted-foreground mt-1">Welcome back, manage your services</p>
      </div>
      <div className="flex items-center gap-6">
        {/* Search Bar */}
        <div className="hidden md:flex relative bg-card rounded-lg px-4 py-2 w-80 items-center border border-border/30 hover:border-primary/50 transition-colors group">
          <Search className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
          <input
            type="text"
            placeholder="Search services, history..."
            className="bg-transparent flex-1 ml-3 outline-none text-sm text-foreground placeholder-muted-foreground"
          />
        </div>
        
        {/* Actions */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative text-muted-foreground hover:text-foreground transition p-2 hover:bg-card rounded-lg"
        >
          <Bell className="w-5 h-5" />
          {notifications > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full"
            />
          )}
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="text-muted-foreground hover:text-foreground transition p-2 hover:bg-card rounded-lg"
        >
          <Settings className="w-5 h-5" />
        </motion.button>
        
        {/* User Avatar */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center font-bold text-primary-foreground cursor-pointer hover:shadow-lg hover:shadow-primary/30 transition-all"
        >
          {user?.initials || "JD"}
        </motion.div>
      </div>
    </motion.header>
  )
}
