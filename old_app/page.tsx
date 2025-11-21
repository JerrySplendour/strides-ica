"use client"

import { useState } from "react"
import LoginPage from "@/components/login-page"
import Dashboard from "@/components/dashboard"
import BookARide from "@/components/book-a-ride"
import History from "@/components/history"
import Sidebar from "@/components/sidebar"

export default function Home() {
  const [currentPage, setCurrentPage] = useState<"login" | "dashboard" | "book-a-ride" | "history">("dashboard")
  const [user, setUser] = useState({
    name: "Jane Doe",
    email: "jane.doe@gmail.com",
    phone: "+234 8063435455",
    verified: true,
    sessions: 8,
    cvv: "321",
  })

  const handleLogin = (email: string) => {
    setUser({ ...user, email })
    setCurrentPage("dashboard")
  }

  const handleNavigation = (page: "login" | "dashboard" | "book-a-ride" | "history") => {
    setCurrentPage(page)
  }

  return (
    <>
      <Sidebar onNavigate={handleNavigation} user={user} />
      <div className="ml-64 mt-20">
        {currentPage === "login" && <LoginPage onLogin={handleLogin} />}
        {currentPage === "dashboard" && <Dashboard onNavigate={handleNavigation} user={user} />}
        {currentPage === "book-a-ride" && <BookARide onNavigate={handleNavigation} user={user} />}
        {currentPage === "history" && <History onNavigate={handleNavigation} />}
      </div>
    </>
  )
}
