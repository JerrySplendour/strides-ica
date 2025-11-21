'use client'

import { motion } from "framer-motion"
import DashboardHeader from "@/components/dashboard-header"
import Link from "next/link"
import { TrendingUp, Users, DollarSign, Activity, ArrowRight, Zap, CheckCircle, Star } from 'lucide-react'

export default function DashboardPage() {
  const stats = [
    { label: "Total Bookings", value: "247", icon: TrendingUp, change: "+12%", trend: "up" },
    { label: "Average Rating", value: "4.8", icon: Users, change: "+0.2", trend: "up" },
    { label: "Monthly Earnings", value: "$ - - -", icon: DollarSign, change: "+18%", trend: "up" },
    { label: "Active Hours", value: "142h", icon: Activity, change: "+8h", trend: "up" },
  ]

  const quickActions = [
    { title: "Book a Ride", description: "Create and new ride for an st-rides passenger", href: "/book-ride", icon: Zap, color: "from-primary/20 to-primary/5" },
    { title: "View History", description: "Track all your completed services", href: "/history", icon: Activity, color: "from-blue-500/20 to-blue-500/5" },
  ]

  return (
    <>
      <DashboardHeader title="Dashboard" user={{ name: "Jane Doe", initials: "JD" }} />
      
      <main className="flex-1 overflow-auto p-8 bg-background">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="bg-card border border-border/30 rounded-xl p-6 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 group"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-muted-foreground text-sm font-medium">{stat.label}</p>
                      <p className="text-3xl font-bold text-foreground mt-3">{stat.value}</p>
                      <div className="flex items-center gap-1 mt-3">
                        <div className="w-2 h-2 bg-primary rounded-full" />
                        <p className="text-xs text-primary font-medium">{stat.change}</p>
                      </div>
                    </div>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Quick Actions */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {quickActions.map((action, index) => {
                const Icon = action.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                    whileHover={{ y: -4 }}
                  >
                    <Link href={action.href} className="block h-full">
                      <div className={`bg-gradient-to-br ${action.color} border border-border/30 rounded-2xl p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 cursor-pointer group h-full`}>
                        <div className="flex items-start justify-between mb-4">
                          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Icon className="w-6 h-6 text-primary" />
                          </div>
                          <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                        </div>
                        <h3 className="text-xl font-bold text-foreground mb-1">{action.title}</h3>
                        <p className="text-muted-foreground text-sm">{action.description}</p>
                      </div>
                    </Link>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-card border border-border/30 rounded-2xl p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                <Activity className="w-6 h-6 text-primary" />
                Recent Activity
              </h2>
              <Link href="/history" className="text-primary hover:text-primary/80 text-sm font-semibold flex items-center gap-1 transition-colors">
                View All
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="space-y-1">
              {[
                { time: "2 hours ago", action: "ST-Rides Upgraded your tear", amount: <CheckCircle />, status: "completed" },
                { time: "4 hours ago", action: "Ride Booking for Passenger Chisom Nedu was successful", amount: "+N600", status: "accepted" },
                { time: "6 hours ago", action: "Received 5-star rating", amount: <Star />, status: "rated" },
                { time: "1 day ago", action: "Monthly payout processed", amount: "$ - - -", status: "paid" },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between py-4 px-4 rounded-lg hover:bg-secondary/30 transition-colors group">
                  <div className="flex-1">
                    <p className="text-foreground font-medium group-hover:text-primary transition-colors">{item.action}</p>
                    <p className="text-xs text-muted-foreground mt-1">{item.time}</p>
                  </div>
                  <p className="text-primary font-semibold whitespace-nowrap ml-4">{item.amount}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
    </>
  )
}
