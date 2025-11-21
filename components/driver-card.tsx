"use client"

import { motion } from "framer-motion"

interface DriverCardProps {
  user: any
  showAddClientModal?: boolean
}

export default function DriverCard({ user, showAddClientModal }: DriverCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 text-white h-full flex flex-col justify-between relative overflow-hidden"
    >
      {/* Decorative circles */}
      <div className="absolute top-8 right-8 w-24 h-24 bg-yellow-400 rounded-full opacity-30"></div>
      <div className="absolute top-16 right-12 w-16 h-16 bg-yellow-500 rounded-full opacity-40"></div>

      {/* Profile Section */}
      <div className="relative z-10">
        <div className="flex items-center gap-6 mb-8">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            className="w-32 h-32 rounded-full bg-gradient-to-br from-gray-300 to-gray-400 flex-shrink-0 overflow-hidden border-4 border-white flex items-center justify-center"
          >
            <div className="text-6xl">👨</div>
          </motion.div>

          <div>
            <h3 className="text-2xl font-bold">{user.name}</h3>
            <p className="text-gray-400">{user.email}</p>
          </div>
        </div>

        {/* Status and Badge */}
        <div className="mb-6 pb-6 border-b border-gray-700">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-3 h-3 bg-yellow-400 rounded-full"></span>
            <span className="text-yellow-400 font-semibold">Verified User</span>
          </div>
          <div className="text-gray-400">
            <span className="font-semibold">**** **** **** 2958</span>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div>
            <div className="text-sm text-gray-400 mb-1">Phone number</div>
            <div className="font-semibold text-sm">{user.phone}</div>
          </div>
          <div>
            <div className="text-sm text-gray-400 mb-1">No. of sessions</div>
            <div className="font-semibold text-sm">{user.sessions}</div>
          </div>
          <div>
            <div className="text-sm text-gray-400 mb-1">CVV Number</div>
            <div className="font-semibold text-sm">{user.cvv}</div>
          </div>
        </div>
      </div>

      {/* Footer Message */}
      <div className="text-center text-sm text-gray-400 relative z-10">This system is powered by KeKe Napepe App</div>
    </motion.div>
  )
}
