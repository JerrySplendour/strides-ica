"use client"

import { motion } from "framer-motion"

interface SidebarProps {
  onNavigate: (page: any) => void
}

export default function Sidebar({ onNavigate }: SidebarProps) {
  const menuItems = [
    { icon: "🏠", label: "Dashboard", action: "dashboard" },
    { icon: "🚕", label: "Book a ride", action: "book-a-ride" },
    { icon: "📋", label: "History", action: "history" },
    { icon: "🔒", label: "Log out", action: "login" },
  ]

  return (
    <motion.aside
      // initial={{ x: -100 }}
      // animate={{ x: 0 }}
      className="w-64 bg-gradient-to-b from-yellow-400 to-yellow-500 flex flex-col"
    >
      {/* Logo */}
      <div className="p-10">
        <div className="text-8xl font-bold text-white">ICA</div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 px-6 bg-gray-900">
        {menuItems.map((item, index) => (
          <motion.button
            key={index}
            whileHover={{ x: 8 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate(item.action)}
            className="w-full text-left px-6 py-4 rounded-lg text-gray-100 font-semibold hover:bg-yellow-600 hover:text-white transition duration-200 flex items-center gap-3"
          >
            <span className="text-xl">{item.icon}</span>
            {item.label}
          </motion.button>
        ))}
      </nav>

      {/* Bottom Section - Black Area */}
      <div className=""></div>
    </motion.aside>
  )
}
