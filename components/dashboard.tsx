"use client"

import { motion } from "framer-motion"
import Sidebar from "./sidebar"
import { useState } from "react"

interface DashboardProps {
  onNavigate: (page: any) => void
  user: any
}

export default function Dashboard({ onNavigate, user }: DashboardProps) {
  const [notifications, setNotifications] = useState(3)

  const cards = [
    {
      title: "Book a Ride",
      icon: "✓",
      color: "from-yellow-100 to-yellow-50",
      onClick: () => onNavigate("book-a-ride"),
    },
    {
      title: "My Cash",
      icon: "💵",
      color: "from-green-100 to-green-50",
      onClick: () => {},
    },
    {
      title: "History",
      icon: "📋",
      color: "from-gray-100 to-gray-50",
      onClick: () => onNavigate("history"),
    },
  ]

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar onNavigate={onNavigate} />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border-b border-gray-200 px-8 py-6 flex justify-between items-center shadow-sm"
        >
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Welcome, {user.name}</h1>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative bg-gray-200 rounded-full px-6 py-3 w-64 flex items-center">
              <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                type="text"
                placeholder="Search"
                className="bg-transparent flex-1 ml-3 outline-none text-gray-700"
              />
            </div>
            <button className="relative text-gray-600 hover:text-gray-900 transition">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
              {notifications > 0 && <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full"></span>}
            </button>
            <button className="text-gray-600 hover:text-gray-900 transition">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </button>
            <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center font-bold text-gray-900 cursor-pointer hover:ring-2 ring-yellow-500 transition">
              JD
            </div>
          </div>
        </motion.header>

        {/* Main Content */}
        <main className="flex-1 overflow-auto p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ translateY: -8 }}
                onClick={card.onClick}
                className={`bg-gradient-to-br ${card.color} rounded-2xl p-12 shadow-lg cursor-pointer transition duration-300 hover:shadow-xl`}
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-8">{card.title}</h3>
                <div className="text-6xl">{card.icon}</div>
              </motion.div>
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}
