'use client'

import { motion } from "framer-motion"
import { useState } from "react"
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [contractorCode, setContractorCode] = useState("")
  const [error, setError] = useState("")
  const router = useRouter()

  const handleSignIn = () => {
    if (!contractorCode.trim()) {
      setError("Please enter your contractor code")
      return
    }
    // Store auth state (in production, use proper authentication)
    localStorage.setItem("contractorCode", contractorCode)
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen bg-background overflow-hidden relative">
      {/* Background accent */}
      <div className="fixed bottom-0 left-0 right-0 h-1/2 w-1/3 bg-primary/5 blur-3xl"></div>

      {/* Header */}
      <header className="px-8 py-8 relative z-10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-4xl font-bold text-primary font-mono">ICA</h1>
          <nav className="flex gap-8 items-center">
            <a href="#" className="text-foreground font-semibold hover:text-primary transition">
              About
            </a>
            <a href="#" className="text-foreground font-semibold hover:text-primary transition">
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <div className="relative max-w-7xl mx-auto px-8 py-12 z-10">
        <div className="bg-card grid grid-cols-1 lg:grid-cols-2 gap-12 items-center p-10 shadow-2xl rounded-2xl border border-border">
          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-5xl font-bold text-primary mb-2">Welcome Back</h2>
              <p className="text-xl text-muted-foreground">Sign in to manage rides and accounts for your contractors</p>
            </div>
            <div className="bg-secondary rounded-2xl p-8 h-96 flex items-center justify-center">
              <img src="/In_the_office_cuate.png" alt="Login Illustration" className="h-full object-contain" />
            </div>
          </motion.div>

          {/* Right Side - Sign In Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-primary rounded-2xl p-10 py-20"
          >
            <div className="space-y-8">
              <div>
                <h3 className="text-4xl font-bold text-primary-foreground mb-2">Sign In</h3>
                <p className="text-lg text-primary-foreground/80">Sign into your Account</p>
              </div>

              <div className="space-y-4">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Your Contractor Code"
                    value={contractorCode}
                    onChange={(e) => {
                      setContractorCode(e.target.value)
                      setError("")
                    }}
                    onKeyDown={(e) => e.key === 'Enter' && handleSignIn()}
                    className="w-full px-6 py-4 rounded-xl border-2 border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground placeholder-primary-foreground/50 focus:outline-none focus:border-primary-foreground/40 focus:ring-2 focus:ring-primary-foreground/20 transition"
                  />
                </div>
                {error && <p className="text-sm text-red-500 font-semibold">{error}</p>}
                <p className="text-sm text-right text-primary-foreground/70">I can't remember my CODE!</p>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSignIn}
                  className="w-full mt-10 py-4 bg-primary-foreground hover:bg-primary-foreground/90 text-primary text-lg font-bold rounded-xl transition duration-300 flex items-center justify-center gap-2"
                >
                  Sign In <span>→</span>
                </motion.button>
              </div>

              <div className="text-center">
                <p className="text-primary-foreground">
                  Want to be an independent contractor?{" "}
                  <a href="#" className="font-bold underline hover:no-underline">
                    Contact Us
                  </a>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
