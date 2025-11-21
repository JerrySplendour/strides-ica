"use client"

import { motion } from "framer-motion"
import { useState } from "react"

export default function LoginPage({ onLogin }: { onLogin: (email: string) => void }) {
  const [contractorCode, setContractorCode] = useState("")

  const handleSignIn = () => {
    onLogin(contractorCode)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-100 overflow-hidden">
      {/* Footer Accent */}
      <div className="fixed bottom-0 left-[10%] right-0 h-full w-[40%] bg-[#F6D13A]"></div>

      {/* Header */}
      <header className="px-8 py-8 relative">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-4xl font-bold text-gray-900 font-serif ml-72">ICA</h1>
          <nav className="flex gap-8 items-center">
            <a href="#" className="text-gray-900 font-semibold hover:text-gray-700 transition">
              About
            </a>
            <a href="#" className="text-gray-900 font-semibold hover:text-gray-700 transition">
              Contact
            </a>
            <div className="w-10 h-10 rounded-full bg-gray-400 flex items-center justify-center">
              <span className="text-gray-600">👤</span>
            </div>
          </nav>
        </div>
      </header>


      {/* Main Content */}
      <div className="relative max-w-7xl mx-auto px-8 py-12">
        <div className="bg-white grid grid-cols-1 lg:grid-cols-2 gap-12 items-center p-10 shadow-2xl rounded-3xl">
          {/* Left Side - Illustration */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-5xl font-bold text-gray-400 mb-2">Welcome Back</h2>
              <p className="text-xl text-gray-500">Sign in to manage ride for users and their accounts</p>
            </div>
            <div className="bg-blue-100/0 rounded-3xl p-8 h-80 flex items-center justify-center">
              {/* <div className="text-6xl">🚚</div> */}
              <img src="/sideimage.png" alt="Login Illustration" className="h-full object-contain" />
            </div>
          </motion.div>

          {/* Right Side - Sign In Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-[#F6D13A] rounded-r-4xl p-10 py-20"
          >
            <div className="space-y-8">
              <div>
                <h3 className="text-4xl font-bold text-gray-900 mb-2">Sign In</h3>
                <p className="text-lg text-gray-700">Sign into your Account</p>
              </div>

              <div className="space-y-4">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Your Contractor Code"
                    value={contractorCode}
                    onChange={(e) => setContractorCode(e.target.value)}
                    className="w-full px-6 py-4 rounded-2xl border-2 border-yellow-100 bg-black/5 text-white placeholder-gray-100 focus:outline-none focus:border-yellow-800 focus:ring-2 focus:ring-yellow-500 transition"
                  />
                  <svg
                    className="absolute right-4 top-4 w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </div>
                <p className="text-sm text-right text-gray-700">I can't remember my CODE!</p>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSignIn}
                  className="w-full mt-10 py-4 bg-[#CCA400] hover:bg-yellow-700 text-white text-lg font-bold rounded-3xl transition duration-300 flex items-center justify-center gap-2"
                >
                  Sign In <span>→</span>
                </motion.button>
              </div>

              <div className="text-center">
                <p className="text-gray-800">
                  Want to be an independent contractor?{" "}
                  <a href="#" className="font-bold text-gray-900 hover:underline">
                    Contact Us
                  </a>
                </p>
              </div>

              {/* <div className="pt-4 border-t-2 border-yellow-500">
              </div> */}
            </div>
          </motion.div>
        </div>
      </div>

    </div>
  )
}
