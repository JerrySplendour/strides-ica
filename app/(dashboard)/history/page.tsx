'use client'

import { motion } from "framer-motion"
import DashboardHeader from "@/components/dashboard-header"
import { useState } from "react"

export default function HistoryPage() {
  const [expandedDay, setExpandedDay] = useState<string | null>(null)

  const bookedHistory = [
    { route: "Ukebu – Abayi Junction", time: "08:40 PM", rating: "5 ⭐", amount: "$45" },
    { route: "Downtown – Shopping Mall", time: "06:15 PM", rating: "4.8 ⭐", amount: "$38" },
    { route: "Ukebu – Abayi Junction", time: "08:40 PM", rating: "5 ⭐", amount: "$45" },
    { route: "Airport – City Center", time: "02:20 AM", rating: "4.9 ⭐", amount: "$52" },
    { route: "Ukebu – Abayi Junction", time: "08:40 PM", rating: "5 ⭐", amount: "$45" },
  ]

  const earningsHistory = [
    { day: "Monday", amount: "₦5,000", rides: 8 },
    { day: "Tuesday", amount: "₦5,500", rides: 9 },
    { day: "Wednesday", amount: "₦0", rides: 0 },
    { day: "Thursday", amount: "₦5,500", rides: 9 },
    { day: "Friday", amount: "₦2,500", rides: 4 },
    { day: "Saturday", amount: "₦5,500", rides: 9 },
    { day: "Sunday", amount: "₦2,500", rides: 4 },
  ]

  return (
    <>
      <DashboardHeader title="History" />
      
      <main className="flex-1 overflow-auto p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Ride History */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <h2 className="text-2xl font-bold text-foreground">Ride History</h2>
            <div className="space-y-3">
              <h3 className="font-semibold text-foreground text-lg">Today</h3>
              {bookedHistory.slice(0, 2).map((item, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ x: 4 }}
                  className="bg-card border border-border rounded-lg p-4 hover:border-primary/50 transition"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="font-semibold text-foreground">{item.route}</div>
                      <div className="text-sm text-muted-foreground mt-1">{item.time}</div>
                      <div className="text-sm text-primary mt-1">{item.rating}</div>
                    </div>
                    <span className="font-bold text-primary text-lg">{item.amount}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="space-y-3 mt-8">
              <button
                onClick={() => setExpandedDay(expandedDay === "yesterday" ? null : "yesterday")}
                className="flex items-center gap-2 font-semibold text-foreground hover:text-primary transition"
              >
                <span>Previous Rides</span>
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
                    <div key={idx} className="bg-card border border-border rounded-lg p-4 hover:border-primary/50 transition">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="font-semibold text-foreground">{item.route}</div>
                          <div className="text-sm text-muted-foreground mt-1">{item.time}</div>
                        </div>
                        <span className="font-bold text-primary">{item.amount}</span>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Earnings History */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Weekly Earnings</h2>
              <div className="text-sm text-muted-foreground">
                Total this week: <span className="text-primary font-bold">₦26,500</span>
              </div>
            </div>

            <div className="space-y-3">
              {earningsHistory.map((item, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ x: 4 }}
                  className="bg-card border border-border rounded-lg p-4 hover:border-primary/50 transition"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-foreground">{item.day}</div>
                      <div className="text-xs text-muted-foreground mt-1">{item.rides} rides completed</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-primary">{item.amount}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
    </>
  )
}
