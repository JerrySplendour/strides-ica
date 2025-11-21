'use client'

import { motion } from "framer-motion"
import DashboardHeader from "@/components/dashboard-header"
import { useState } from "react"

export default function ProfilePage() {
  const [profile, setProfile] = useState({
    name: "Jane Doe",
    email: "jane.doe@gmail.com",
    phone: "+234 8063435455",
    verified: true,
    rating: 4.8,
    sessions: 247,
  })

  return (
    <>
      <DashboardHeader title="Profile" />
      
      <main className="flex-1 overflow-auto p-8">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card border border-border rounded-2xl p-8"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center">
                  <span className="text-4xl font-bold text-primary-foreground">JD</span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-foreground">{profile.name}</h2>
                  <p className="text-muted-foreground">Verified Contractor ✓</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-secondary border border-border rounded-lg p-4">
                  <p className="text-muted-foreground text-sm">Rating</p>
                  <p className="text-2xl font-bold text-primary mt-2">{profile.rating} ⭐</p>
                </div>
                <div className="bg-secondary border border-border rounded-lg p-4">
                  <p className="text-muted-foreground text-sm">Total Rides</p>
                  <p className="text-2xl font-bold text-primary mt-2">{profile.sessions}</p>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-bold text-foreground">Contact Information</h3>
                <div className="space-y-3">
                  <div className="bg-secondary border border-border rounded-lg p-4">
                    <p className="text-muted-foreground text-sm">Email</p>
                    <p className="text-foreground font-semibold mt-2">{profile.email}</p>
                  </div>
                  <div className="bg-secondary border border-border rounded-lg p-4">
                    <p className="text-muted-foreground text-sm">Phone</p>
                    <p className="text-foreground font-semibold mt-2">{profile.phone}</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-6">
                <button className="flex-1 py-3 bg-secondary hover:bg-secondary/80 text-foreground font-bold rounded-lg transition">
                  Edit Profile
                </button>
                <button className="flex-1 py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-lg transition">
                  Save Changes
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </>
  )
}
