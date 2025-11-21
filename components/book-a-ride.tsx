"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import Sidebar from "./sidebar"
import DriverCard from "./driver-card"
import Modal from "./modal"

interface BookARideProps {
  onNavigate: (page: any) => void
  user: any
}

type BookingStep = "nin-verification" | "user-confirmation" | "choose-route" | "pickup-time" | "review" | "payment"

const mockUsers: Record<string, { name: string; email: string; phone: string }> = {
  "2958": { name: "John Kalus", email: "johnkalus1234@gmail.com", phone: "+234 8063435455" },
  "6422": { name: "Jane Doe", email: "jane.doe@gmail.com", phone: "+234 8063435455" },
}

export default function BookARide({ onNavigate, user }: BookARideProps) {
  const [step, setStep] = useState<BookingStep>("nin-verification")
  const [state, setState] = useState("Abia State")
  const [city, setCity] = useState("Aba")
  const [fromStop, setFromStop] = useState("Abayi Junction")
  const [toStop, setToStop] = useState("7up Junction / Seven Up Junction")
  const [showDropdown, setShowDropdown] = useState<string | null>(null)
  const [pickupTime, setPickupTime] = useState("08:34 PM")
  const [selectedKeke, setSelectedKeke] = useState<number | null>(null)

  const [nin, setNin] = useState(["", "", "", ""])
  const [userNotFound, setUserNotFound] = useState(false)
  const [showAddClientModal, setShowAddClientModal] = useState(false)
  const [verifiedUser, setVerifiedUser] = useState<{ name: string; email: string; phone: string } | null>(null)
  const [newClientData, setNewClientData] = useState({ phone: "", name: "", email: "" })

  const busStops = ["7up Junction / Seven Up Junction", "Abayi Junction", "Azuka Junction", "Bata Junction"]

  const kekes = [
    { id: 4549488, seats: 2, time: "08:40 PM" },
    { id: 4549488, seats: 4, time: "09:00 PM" },
    { id: 4549488, seats: 1, time: "09:30 PM" },
    { id: 4549488, seats: 3, time: "09:35 PM" },
  ]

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

  const handleSearchNin = () => {
    const ninString = nin.join("")
    if (ninString.length !== 4) {
      alert("Please enter all 4 digits")
      return
    }

    const foundUser = mockUsers[ninString]
    if (foundUser) {
      setVerifiedUser(foundUser)
      setUserNotFound(false)
      setStep("user-confirmation")
    } else {
      setUserNotFound(true)
    }
  }

  const handleAddClient = () => {
    if (!newClientData.phone || !newClientData.name || !newClientData.email) {
      alert("Please fill all fields")
      return
    }
    setVerifiedUser(newClientData)
    setShowAddClientModal(false)
    setUserNotFound(false)
    setStep("user-confirmation")
  }

  const handleProceedToBooking = () => {
    setStep("choose-route")
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar onNavigate={onNavigate} />

      <div className="relative flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border-b border-gray-200 px-8 py-6 flex justify-between items-center shadow-sm"
        >
          <h1 className="text-3xl font-bold text-gray-900">Book a Ride</h1>
          <div className="flex items-center gap-4">
            <div className="relative bg-gray-200 rounded-full px-6 py-3 w-64 flex items-center">
              <input type="text" placeholder="Search" className="bg-transparent flex-1 outline-none" />
            </div>
            <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center font-bold">JD</div>
          </div>
        </motion.header>

        <div className="flex-1 overflow-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-8">
            {/* Left Section */}
            <div className="lg:col-span-1 space-y-6">
              <AnimatePresence mode="wait">
                {step === "nin-verification" && (
                  <motion.div
                    key="nin-verification"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 mb-2">Verify User</h2>
                      <p className="text-gray-600">Enter the last 4 digits of the client's NIN to proceed.</p>
                    </div>
                  </motion.div>
                )}

                {step === "user-confirmation" && (
                  <motion.div
                    key="user-confirmation"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 mb-2">Confirm User</h2>
                      <p className="text-gray-600">Review the user information and proceed to booking.</p>
                    </div>

                    <div className="flex gap-3 pt-4">
                      <button
                        onClick={() => {
                          setStep("nin-verification")
                          setNin(["", "", "", ""])
                          setVerifiedUser(null)
                        }}
                        className="flex-1 py-3 bg-gray-300 text-gray-900 font-bold rounded-lg hover:bg-gray-400 transition"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleProceedToBooking}
                        className="flex-1 py-3 bg-yellow-400 text-gray-900 font-bold rounded-lg hover:bg-yellow-500 transition"
                      >
                        Book a Ride
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === "choose-route" && (
                  <motion.div
                    key="route"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 mb-2">Choose your route</h2>
                      <p className="text-gray-600">Click on the drop-down buttons below to reveal more options.</p>
                    </div>

                    {/* State */}
                    <div>
                      <label className="text-sm font-semibold text-gray-700 mb-2 block">State</label>
                      <div className="relative">
                        <button
                          onClick={() => setShowDropdown(showDropdown === "state" ? null : "state")}
                          className="w-full px-4 py-3 bg-white rounded-lg border-2 border-gray-300 flex items-center justify-between hover:border-gray-400 transition"
                        >
                          <span className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-teal-500"></div>
                            {state}
                          </span>
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 14l-7 7m0 0l-7-7m7 7V3"
                            />
                          </svg>
                        </button>
                      </div>
                    </div>

                    {/* City */}
                    <div>
                      <label className="text-sm font-semibold text-gray-700 mb-2 block">City</label>
                      <button
                        onClick={() => setShowDropdown(showDropdown === "city" ? null : "city")}
                        className="w-full px-4 py-3 bg-white rounded-lg border-2 border-gray-300 flex items-center justify-between hover:border-gray-400 transition"
                      >
                        <span className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-teal-500"></div>
                          {city}
                        </span>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 14l-7 7m0 0l-7-7m7 7V3"
                          />
                        </svg>
                      </button>
                    </div>

                    {/* Bus Stop */}
                    <div className="bg-gray-200 rounded-lg p-4">
                      <label className="text-sm font-semibold text-gray-700 mb-3 block">Bus stop</label>

                      <div className="mb-4">
                        <label className="text-xs text-gray-600 mb-2 block">From</label>
                        <button
                          onClick={() => setShowDropdown(showDropdown === "from" ? null : "from")}
                          className="w-full px-4 py-3 bg-white rounded-lg border-2 border-gray-300 flex items-center justify-between hover:border-gray-400 transition"
                        >
                          <span className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-teal-500"></div>
                            {fromStop}
                          </span>
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 14l-7 7m0 0l-7-7m7 7V3"
                            />
                          </svg>
                        </button>
                      </div>

                      <div>
                        <label className="text-xs text-gray-600 mb-2 block">To</label>
                        <div className="relative">
                          <button
                            onClick={() => setShowDropdown(showDropdown === "to" ? null : "to")}
                            className="w-full px-4 py-3 bg-white rounded-lg border-2 border-gray-300 flex items-center justify-between hover:border-gray-400 transition"
                          >
                            <span>{toStop}</span>
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 14l-7 7m0 0l-7-7m7 7V3"
                              />
                            </svg>
                          </button>
                          <AnimatePresence>
                            {showDropdown === "to" && (
                              <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-gray-300 rounded-lg shadow-lg z-10"
                              >
                                {busStops.map((stop, idx) => (
                                  <button
                                    key={idx}
                                    onClick={() => {
                                      setToStop(stop)
                                      setShowDropdown(null)
                                    }}
                                    className="w-full px-4 py-3 text-left hover:bg-gray-100 transition border-b last:border-b-0"
                                  >
                                    {stop}
                                  </button>
                                ))}
                                <div className="px-4 py-2 text-xs text-gray-500">
                                  All available bus stops would appear on the list
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setStep("pickup-time")}
                      className="w-full py-3 bg-yellow-400 text-gray-900 font-bold rounded-lg hover:bg-yellow-500 transition"
                    >
                      Next
                    </motion.button>
                  </motion.div>
                )}

                {step === "pickup-time" && (
                  <motion.div
                    key="pickup"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 mb-2">Pickup time</h2>
                      <p className="text-gray-600">
                        Click NOW to get a ride immediately, or select time using the time picker
                      </p>
                    </div>

                    <div className="flex gap-4">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-6 py-2 bg-yellow-400 text-gray-900 font-bold rounded-lg hover:bg-yellow-500 transition"
                      >
                        NOW
                      </motion.button>
                      <div className="flex-1 px-4 py-2 bg-gray-200 rounded-lg flex items-center justify-between">
                        <span className="text-sm text-gray-600">Thu 11 Jan 2025</span>
                        <span className="font-bold text-gray-900">{pickupTime}</span>
                        <button className="text-gray-600 hover:text-gray-900">📅</button>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h3 className="font-bold text-gray-900">Available Kekes</h3>
                      {kekes.map((keke, idx) => (
                        <motion.button
                          key={idx}
                          whileHover={{ scale: 1.02 }}
                          onClick={() => setSelectedKeke(idx)}
                          className={`w-full p-4 rounded-lg border-2 transition ${selectedKeke === idx
                              ? "border-yellow-400 bg-yellow-50"
                              : "border-gray-300 bg-white hover:border-gray-400"
                            }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <span className="text-2xl">🚕</span>
                              <div className="text-left">
                                <div className="font-bold text-gray-900">{keke.id}</div>
                                <div className="text-sm text-gray-600">{keke.seats} Seats available</div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-sm text-gray-600 flex items-center gap-1">⏱ {keke.time}</div>
                            </div>
                          </div>
                        </motion.button>
                      ))}
                    </div>

                    <div className="flex gap-3 pt-4">
                      <button
                        onClick={() => setStep("choose-route")}
                        className="flex-1 py-3 bg-gray-300 text-gray-900 font-bold rounded-lg hover:bg-gray-400 transition flex items-center justify-center gap-2"
                      >
                        ← Back
                      </button>
                      <button
                        onClick={() => setStep("review")}
                        className="flex-1 py-3 bg-gray-800 text-white font-bold rounded-lg hover:bg-gray-900 transition"
                      >
                        Continue
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === "review" && (
                  <motion.div
                    key="review"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 mb-2">Lets Begin!</h2>
                      <p className="text-gray-600">Click on a button to book a ride or chatter.</p>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-4 bg-yellow-400 text-white text-lg font-bold rounded-lg hover:bg-yellow-500 transition"
                    >
                      Book a Ride
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-4 bg-gray-800 text-white text-lg font-bold rounded-lg hover:bg-gray-900 transition"
                    >
                      Chatter
                    </motion.button>

                    <div className="bg-gray-800 text-white rounded-lg p-4 text-center">
                      <div className="text-sm text-gray-300">Total</div>
                      <div className="text-3xl font-bold">$20</div>
                    </div>

                    <button
                      onClick={() => setStep("payment")}
                      className="w-full py-3 bg-gray-800 text-white font-bold rounded-lg hover:bg-gray-900 transition flex items-center justify-center gap-2"
                    >
                      Continue →
                    </button>
                  </motion.div>
                )}

                {step === "payment" && (
                  <motion.div
                    key="payment"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center gap-3">
                      <button onClick={() => setStep("review")} className="text-gray-600 hover:text-gray-900">
                        ←
                      </button>
                      <h2 className="text-2xl font-bold text-gray-900">Booking Confirmed</h2>
                    </div>
                    <div className="text-center py-8 text-green-500 text-lg font-bold">✓ Payment Successful</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right Section - Driver Card */}
            <div className="lg:col-span-2">
              <DriverCard user={verifiedUser || []} />
            </div>
          </div>
        </div>
      </div>


      {step === "nin-verification" && (<div className="w-full h-full to-0% left-0 absolute z-50 flex items-center justify-center bg-black/20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative mt-6 bg-gray-800 text-white rounded-2xl p-8"
          >
            <h3 className="text-lg font-bold mb-6">Input the Last four digits of your clients NIN</h3>
            <div className="flex gap-4 justify-center mb-8">
              {nin.map((digit, index) => (
                <input
                  key={index}
                  id={`nin-${index}`}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleNinChange(index, e.target.value)}
                  className="w-20 h-20 text-center text-3xl font-bold bg-gray-700 border-2 border-gray-600 rounded-lg text-white focus:border-yellow-400 focus:outline-none transition"
                />
              ))}
            </div>
            {step === "nin-verification" && (
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setNin(["", "", "", ""])
                    onNavigate("dashboard")
                  }}
                  className="flex-1 py-3 bg-gray-600 text-white font-bold rounded-lg hover:bg-gray-700 transition"
                >
                  cancel
                </button>
                <button
                  onClick={handleSearchNin}
                  className="flex-1 py-3 bg-yellow-400 text-gray-900 font-bold rounded-lg hover:bg-yellow-500 transition"
                >
                  search
                </button>
              </div>
            )}
          </motion.div>
      </div>
        )}

      <AnimatePresence>
        {userNotFound && (
          <Modal
            title="User not found"
            onClose={() => {
              setUserNotFound(false)
              setNin(["", "", "", ""])
            }}
          >
            <div className="space-y-4">
              <div className="flex justify-center">
                <div className="w-24 h-24 bg-orange-200 rounded-full flex items-center justify-center">
                  <div className="w-20 h-20 bg-orange-400 rounded-full relative flex items-center justify-center">
                    <span className="text-4xl text-red-500 font-bold">✕</span>
                  </div>
                </div>
              </div>
              <h2 className="text-xl font-bold text-center text-gray-900">User not found</h2>
              <p className="text-center text-gray-600">
                More information would be required before you can book a ride for this user
              </p>
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => {
                    setUserNotFound(false)
                    setNin(["", "", "", ""])
                  }}
                  className="flex-1 py-3 bg-gray-300 text-gray-900 font-bold rounded-lg hover:bg-gray-400 transition"
                >
                  cancel
                </button>
                <button
                  onClick={() => {
                    setUserNotFound(false)
                    setShowAddClientModal(true)
                  }}
                  className="flex-1 py-3 bg-gray-800 text-white font-bold rounded-lg hover:bg-gray-900 transition"
                >
                  add
                </button>
              </div>
            </div>
          </Modal>
        )}

        {showAddClientModal && (
          <Modal title="Add Clients credentials" onClose={() => setShowAddClientModal(false)}>
            <div className="space-y-4">
              <input
                type="tel"
                placeholder="Phone Number"
                value={newClientData.phone}
                onChange={(e) => setNewClientData({ ...newClientData, phone: e.target.value })}
                className="w-full px-4 py-3 border-2 border-yellow-400 rounded-lg focus:outline-none focus:border-yellow-500 transition"
              />
              <input
                type="text"
                placeholder="Full Name"
                value={newClientData.name}
                onChange={(e) => setNewClientData({ ...newClientData, name: e.target.value })}
                className="w-full px-4 py-3 border-2 border-yellow-400 rounded-lg focus:outline-none focus:border-yellow-500 transition"
              />
              <input
                type="email"
                placeholder="Email"
                value={newClientData.email}
                onChange={(e) => setNewClientData({ ...newClientData, email: e.target.value })}
                className="w-full px-4 py-3 border-2 border-yellow-400 rounded-lg focus:outline-none focus:border-yellow-500 transition"
              />
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowAddClientModal(false)}
                  className="flex-1 py-3 bg-gray-300 text-gray-900 font-bold rounded-lg hover:bg-gray-400 transition"
                >
                  cancel
                </button>
                <button
                  onClick={handleAddClient}
                  className="flex-1 py-3 bg-yellow-400 text-gray-900 font-bold rounded-lg hover:bg-yellow-500 transition"
                >
                  add client
                </button>
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </div>
  )
}
