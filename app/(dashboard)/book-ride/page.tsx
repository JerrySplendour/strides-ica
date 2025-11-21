'use client'

import { motion } from "framer-motion"
import DashboardHeader from "@/components/dashboard-header"
import { useState } from "react"
import { ChevronRight, Check } from 'lucide-react'

export default function BookRidePage() {
  const [step, setStep] = useState<"verify" | "confirm" | "route" | "time" | "review" | "payment">("verify")
  const [nin, setNin] = useState(["", "", "", ""])

  const steps = ["Verify", "Confirm", "Route", "Time", "Review", "Payment"]

  const handleNinChange = (index: number, value: string) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newNin = [...nin]
      newNin[index] = value
      setNin(newNin)
      if (value && index < 3) {
        document.getElementById(`nin-${index + 1}`)?.focus()
      }
    }
  }

  const currentStepIndex = steps.map(s => s.toLowerCase()).indexOf(step)

  return (
    <>
      <DashboardHeader title="Book a Ride" />
      
      <main className="flex-1 overflow-auto p-8 bg-background">
        <div className="max-w-4xl mx-auto">
          {/* Progress Indicator */}
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-6">
              {steps.map((label, idx) => (
                <div key={idx} className="flex items-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                      idx < currentStepIndex
                        ? "bg-primary text-primary-foreground"
                        : idx === currentStepIndex
                        ? "bg-primary text-primary-foreground ring-2 ring-primary ring-offset-2 ring-offset-background"
                        : "bg-card border-2 border-border/30 text-muted-foreground"
                    }`}
                  >
                    {idx < currentStepIndex ? <Check className="w-5 h-5" /> : idx + 1}
                  </motion.div>
                  {idx < steps.length - 1 && (
                    <div className={`w-8 h-1 mx-2 rounded-full transition-all ${idx < currentStepIndex ? "bg-primary" : "bg-border/30"}`} />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between text-xs font-medium">
              {steps.map((label, idx) => (
                <p key={idx} className={idx === currentStepIndex ? "text-primary font-bold" : "text-muted-foreground"}>
                  {label}
                </p>
              ))}
            </div>
          </div>

          {/* Content Area */}
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card border border-border/30 rounded-2xl p-8"
          >
            {step === "verify" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">Verify Customer</h2>
                  <p className="text-muted-foreground mt-2">Enter the last 4 digits of customer's NIN</p>
                </div>
                
                <div className="flex gap-3 justify-center my-8">
                  {nin.map((digit, index) => (
                    <input
                      key={index}
                      id={`nin-${index}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleNinChange(index, e.target.value)}
                      className="w-14 h-14 text-center text-2xl font-bold bg-secondary border-2 border-border/30 rounded-lg text-foreground focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none transition"
                    />
                  ))}
                </div>

                <div className="flex gap-4">
                  <button className="flex-1 py-3 bg-secondary hover:bg-secondary/80 text-foreground font-bold rounded-lg transition">
                    Cancel
                  </button>
                  <button
                    onClick={() => setStep("confirm")}
                    className="flex-1 py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-lg transition flex items-center justify-center gap-2"
                  >
                    Verify <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {step === "confirm" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">Confirm Customer</h2>
                  <p className="text-muted-foreground mt-2">Review customer details</p>
                </div>
                <div className="bg-secondary border border-border/30 rounded-lg p-6 space-y-3">
                  {[
                    { label: "Name", value: "John Kalus" },
                    { label: "Email", value: "john@example.com" },
                    { label: "Phone", value: "+234 8063435455" },
                  ].map((field, idx) => (
                    <div key={idx} className={`flex justify-between ${idx > 0 ? "border-t border-border/30 pt-3" : ""}`}>
                      <span className="text-muted-foreground">{field.label}</span>
                      <span className="text-foreground font-semibold">{field.value}</span>
                    </div>
                  ))}
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setStep("verify")}
                    className="flex-1 py-3 bg-secondary hover:bg-secondary/80 text-foreground font-bold rounded-lg transition"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep("route")}
                    className="flex-1 py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-lg transition flex items-center justify-center gap-2"
                  >
                    Continue <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {step === "route" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">Choose Route</h2>
                  <p className="text-muted-foreground mt-2">Select your preferred route</p>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">State</label>
                    <select className="w-full px-4 py-3 bg-secondary border border-border/30 rounded-lg text-foreground focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none transition">
                      <option>Abia State</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">City</label>
                    <select className="w-full px-4 py-3 bg-secondary border border-border/30 rounded-lg text-foreground focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none transition">
                      <option>Aba</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">From</label>
                      <select className="w-full px-4 py-3 bg-secondary border border-border/30 rounded-lg text-foreground focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none transition">
                        <option>Abayi Junction</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">To</label>
                      <select className="w-full px-4 py-3 bg-secondary border border-border/30 rounded-lg text-foreground focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none transition">
                        <option>7up Junction</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setStep("confirm")}
                    className="flex-1 py-3 bg-secondary hover:bg-secondary/80 text-foreground font-bold rounded-lg transition"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep("time")}
                    className="flex-1 py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-lg transition flex items-center justify-center gap-2"
                  >
                    Next <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {step === "time" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">Pickup Time</h2>
                  <p className="text-muted-foreground mt-2">Select a time or book immediately</p>
                </div>
                
                <div className="flex gap-4 mb-6">
                  <button className="px-8 py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-lg transition">
                    NOW
                  </button>
                  <input type="datetime-local" className="flex-1 px-4 py-3 bg-secondary border border-border/30 rounded-lg text-foreground focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none transition" />
                </div>

                <div className="space-y-3">
                  <h3 className="font-semibold text-foreground">Available Vehicles</h3>
                  {[
                    { id: "4549488", seats: 2, time: "08:40 PM" },
                    { id: "4549489", seats: 4, time: "09:00 PM" },
                    { id: "4549490", seats: 1, time: "09:30 PM" },
                  ].map((vehicle) => (
                    <div key={vehicle.id} className="bg-secondary border border-border/30 rounded-lg p-4 hover:border-primary/50 transition cursor-pointer">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">🚕</span>
                          <div>
                            <p className="font-semibold text-foreground">{vehicle.id}</p>
                            <p className="text-sm text-muted-foreground">{vehicle.seats} seats available</p>
                          </div>
                        </div>
                        <p className="text-muted-foreground">{vehicle.time}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setStep("route")}
                    className="flex-1 py-3 bg-secondary hover:bg-secondary/80 text-foreground font-bold rounded-lg transition"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep("review")}
                    className="flex-1 py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-lg transition flex items-center justify-center gap-2"
                  >
                    Continue <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {step === "review" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">Review Booking</h2>
                  <p className="text-muted-foreground mt-2">Review your booking details</p>
                </div>
                
                <div className="bg-secondary border border-border/30 rounded-lg p-6 space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Route:</span>
                    <span className="text-foreground font-semibold">Abayi → 7up Junction</span>
                  </div>
                  <div className="flex justify-between border-t border-border/30 pt-4">
                    <span className="text-muted-foreground">Time:</span>
                    <span className="text-foreground font-semibold">08:40 PM</span>
                  </div>
                  <div className="flex justify-between border-t border-border/30 pt-4">
                    <span className="text-muted-foreground">Estimated Cost:</span>
                    <span className="text-primary font-bold text-lg">$20</span>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setStep("time")}
                    className="flex-1 py-3 bg-secondary hover:bg-secondary/80 text-foreground font-bold rounded-lg transition"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep("payment")}
                    className="flex-1 py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-lg transition flex items-center justify-center gap-2"
                  >
                    Confirm & Pay <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {step === "payment" && (
              <div className="space-y-6 text-center">
                <div className="text-6xl mb-4">✓</div>
                <h2 className="text-3xl font-bold text-primary">Booking Confirmed</h2>
                <p className="text-foreground text-lg">Your service has been successfully booked</p>
                <p className="text-muted-foreground">Confirmation ID: RDE-2024-001</p>
              </div>
            )}
          </motion.div>
        </div>
      </main>
    </>
  )
}
