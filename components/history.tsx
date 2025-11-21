"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import Sidebar from "./sidebar"

interface HistoryProps {
  onNavigate: (page: any) => void
}

export default function History({ onNavigate }: HistoryProps) {
  const [expandedDay, setExpandedDay] = useState<string | null>(null)

  const bookedHistory = [
    { route: "Ukebu – Abayi Junction", time: "08:40 PM", kekeId: 4549488 },
    { route: "Ukebu – Abayi Junction", time: "08:40 PM", kekeId: 4549488 },
    { route: "Ukebu – Abayi Junction", time: "08:40 PM", kekeId: 4549488 },
    { route: "Ukebu – Abayi Junction", time: "08:40 PM", kekeId: 4549488 },
    { route: "Ukebu – Abayi Junction", time: "08:40 PM", kekeId: 4549488 },
  ]

  const checkoutHistory = [
    { day: "Monday", amount: "₦1,000", time: "N1,000" },
    { day: "Tuesday", amount: "N1,100", time: "N1,100" },
    { day: "Wednesday", amount: "N 00", time: "N 00" },
    { day: "Thursday", amount: "N1,100", time: "N1,100" },
    { day: "Friday", amount: "N 500", time: "N 500" },
    { day: "Saturday", amount: "N1,100", time: "N1,100" },
    { day: "Sunday", amount: "N 500", time: "N 500" },
  ]

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar onNavigate={onNavigate} />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border-b border-gray-200 px-8 py-6 flex justify-between items-center shadow-sm"
        >
          <h1 className="text-3xl font-bold text-gray-900">History</h1>
          <div className="flex items-center gap-4">
            <div className="relative bg-gray-200 rounded-full px-6 py-3 w-64 flex items-center">
              <input type="text" placeholder="Search" className="bg-transparent flex-1 outline-none" />
            </div>
            <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center font-bold">JD</div>
          </div>
        </motion.header>

        {/* Main Content */}
        <main className="flex-1 overflow-auto p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Booked History */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Booked History</h2>
              <div className="space-y-3">
                <h3 className="font-bold text-gray-900 text-lg">Today !</h3>
                {bookedHistory.slice(0, 2).map((item, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ x: 4 }}
                    className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition flex justify-between items-center"
                  >
                    <div>
                      <div className="font-semibold text-gray-900">{item.route}</div>
                      <div className="text-sm text-gray-500">{item.time}</div>
                    </div>
                    <span className="text-2xl">🚕</span>
                    <span className="font-bold text-gray-900">{item.kekeId}</span>
                  </motion.div>
                ))}
              </div>

              <div className="space-y-3 mt-8">
                <button
                  onClick={() => setExpandedDay(expandedDay === "yesterday" ? null : "yesterday")}
                  className="flex items-center gap-2 font-bold text-gray-900 hover:text-gray-700 transition"
                >
                  <span>Yesterday</span>
                  <svg
                    className={`w-5 h-5 transition ${expandedDay === "yesterday" ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </button>
                {expandedDay === "yesterday" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="space-y-3"
                  >
                    {bookedHistory.slice(2, 5).map((item, idx) => (
                      <div key={idx} className="bg-white rounded-lg p-4 shadow-sm flex justify-between items-center">
                        <div>
                          <div className="font-semibold text-gray-900">{item.route}</div>
                          <div className="text-sm text-gray-500">{item.time}</div>
                        </div>
                        <span className="text-2xl">🚕</span>
                        <span className="font-bold text-gray-900">{item.kekeId}</span>
                      </div>
                    ))}
                  </motion.div>
                )}
              </div>
            </motion.div>

            {/* Checkout History */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-4"
            >
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">CheckOut History</h2>
                <div className="text-sm text-orange-500 font-semibold hover:text-orange-600 cursor-pointer">
                  Click to close summary
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 mb-4">
                <div className="text-sm text-gray-600 mb-1">Summary:</div>
                <div className="font-bold text-gray-900">N5,300 - 12th - 19th</div>
              </div>

              <div className="space-y-3">
                {checkoutHistory.map((item, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ x: 4 }}
                    className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition flex justify-between items-center"
                  >
                    <div className="font-semibold text-gray-900">{item.day}</div>
                    <div className="font-semibold text-gray-900">{item.amount}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  )
}
