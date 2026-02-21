"use client"

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { assets } from "../assets/assets"
import { Menu, X, Search, User } from "lucide-react"

const Navbar = ({ openAuthModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/concerts?search=${encodeURIComponent(searchQuery)}`)
      setSearchOpen(false)
      setSearchQuery("")
    }
  }

  return (
    <>
      <div className="fixed top-0 left-0 z-50 w-full flex items-center justify-between px-6 md:px-16 lg:px-36 py-5">
        {/* Logo */}
        <Link to="/" className="max-md:flex-1">
          <img src={assets.logo || "/placeholder.svg"} alt="LocaLink" className="w-36 h-auto" />
        </Link>

        {/* Desktop Menu - Pill Style */}
        <div className="hidden md:flex items-center gap-8 px-8 py-3 rounded-full backdrop-blur bg-white/10 border border-gray-300/20 font-medium">
          <Link to="/" className="hover:text-primary transition">
            Home
          </Link>
          <Link to="/concerts" className="hover:text-primary transition">
            Events
          </Link>
          <Link to="/about" className="hover:text-primary transition">
            About
          </Link>
          <Link to="/contact" className="hover:text-primary transition">
            Contact
          </Link>
          {user && (
            <Link to="/my-bookings" className="hover:text-primary transition">
              My Bookings
            </Link>
          )}
        </div>

        {/* Right Side - Search + Login + Signup */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search
              className="hidden md:block w-6 h-6 cursor-pointer hover:text-primary transition"
              onClick={() => setSearchOpen(!searchOpen)}
            />
            {searchOpen && (
              <form
                onSubmit={handleSearch}
                className="absolute right-0 top-full mt-2 w-64 bg-black/95 backdrop-blur-md border border-white/20 rounded-lg p-2 shadow-xl"
              >
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search concerts..."
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 focus:outline-none focus:border-primary transition"
                  autoFocus
                />
              </form>
            )}
          </div>

          {user ? (
            <div className="relative group">
              <button className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 transition rounded-full">
                <User className="w-5 h-5" />
                <span className="hidden sm:inline">{user?.name || "User"}</span>
              </button>
              {/* Dropdown Menu */}
              <div className="absolute right-0 mt-2 w-48 bg-black/90 backdrop-blur-md border border-white/20 rounded-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <Link to="/profile" className="block px-4 py-2 hover:bg-white/10 transition">
                  Profile
                </Link>
                <Link to="/my-bookings" className="block px-4 py-2 hover:bg-white/10 transition">
                  My Bookings
                </Link>
                <Link to="/feedback" className="block px-4 py-2 hover:bg-white/10 transition">
                  Give Feedback
                </Link>
                <hr className="border-white/10 my-2" />
                <button className="w-full text-left px-4 py-2 hover:bg-white/10 transition text-red-400">Logout</button>
              </div>
            </div>
          ) : (
            <>
              <button
                onClick={() => openAuthModal("signin")}
                className="px-4 py-1 sm:px-6 sm:py-2 border border-primary hover:bg-primary/10 transition rounded-full font-medium"
              >
                Login
              </button>
              <button
                onClick={() => openAuthModal("signup")}
                className="px-4 py-1 sm:px-6 sm:py-2 bg-primary hover:bg-primary-dull transition rounded-full font-medium"
              >
                Sign Up
              </button>
            </>
          )}

          {/* Mobile Menu Toggle */}
          <div className="md:hidden z-50">
            <Menu onClick={() => setMobileMenuOpen(true)} className="w-8 h-8 cursor-pointer" />
          </div>
        </div>
      </div>

      {/* Mobile Fullscreen Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/70 backdrop-blur-md flex flex-col items-center justify-center gap-10 text-2xl font-medium">
          <X
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-8 right-8 w-8 h-8 cursor-pointer hover:text-primary transition"
          />
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary transition">
            Home
          </Link>
          <Link to="/concerts" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary transition">
            Events
          </Link>
          <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary transition">
            About
          </Link>
          <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary transition">
            Contact
          </Link>
          {user && (
            <>
              <Link
                to="/my-bookings"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-primary transition"
              >
                My Bookings
              </Link>
              <Link to="/profile" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary transition">
                Profile
              </Link>
            </>
          )}
        </div>
      )}
    </>
  )
}

export default Navbar
