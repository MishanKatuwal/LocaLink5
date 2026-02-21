"use client"

import { Routes, Route, useLocation } from "react-router-dom"
import { useState } from "react"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Concerts from "./pages/Concerts"
import ConcertDetails from "./pages/ConcertDetails"
import SeatLayouts from "./pages/SeatLayouts"
import MyBookings from "./pages/MyBookings"
import Favourite from "./pages/Favourite"
import Checkout from "./pages/Checkout"
import BookingConfirmation from "./pages/BookingConfirmation"
import UserProfile from "./pages/UserProfile"
import Feedback from "./pages/Feedback"
import About from "./pages/About"
import Contact from "./pages/Contact"
import NotFound from "./pages/NotFound"

// Admin pages
import Dashboard from "./pages/admin/Dashboard"
import UserManagement from "./pages/admin/UserManagement"
import ListShows from "./pages/admin/ListShows"
import AddShows from "./pages/admin/AddShows"
import ListBookings from "./pages/admin/ListBookings"

// Organizer pages
import OrganizerDashboard from "./pages/organizer/OrganizerDashboard"
import ArtistManagement from "./pages/organizer/ArtistManagement"
import Promotions from "./pages/organizer/Promotions"
import Analytics from "./pages/organizer/Analytics"

import AuthModal from "./components/AuthModal"
import SignInModal from "./components/SignInModal"
import SignUpModal from "./components/SignUpModal"
import ForgotPasswordModal from "./components/ForgotPasswordModal"

import { Toaster } from "react-hot-toast"
import Footer from "./components/Footer"

const App = () => {
  const location = useLocation()
  const isAdminRoute = location.pathname.startsWith("/admin") || location.pathname.startsWith("/organizer")

  const [authModalType, setAuthModalType] = useState(null) // 'signin', 'signup', 'forgot'

  return (
    <>
      <Toaster />
      {!isAdminRoute && <Navbar openAuthModal={setAuthModalType} />}

      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home openAuthModal={setAuthModalType} />} />
        <Route path="/concerts" element={<Concerts />} />
        <Route path="/concerts/:id" element={<ConcertDetails />} />
        <Route path="/concerts/:id/:date" element={<SeatLayouts />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/favourite" element={<Favourite />} />

        <Route path="/checkout" element={<Checkout />} />
        <Route path="/booking-confirmation/:id" element={<BookingConfirmation />} />
        <Route path="/profile" element={<UserProfile />} />
        <Route path="/feedback/:id" element={<Feedback />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/admin" element={<Dashboard />} />
        <Route path="/admin/users" element={<UserManagement />} />
        <Route path="/admin/events" element={<ListShows />} />
        <Route path="/admin/events/new" element={<AddShows />} />
        <Route path="/admin/bookings" element={<ListBookings />} />

        <Route path="/organizer" element={<OrganizerDashboard />} />
        <Route path="/organizer/artists" element={<ArtistManagement />} />
        <Route path="/organizer/promotions" element={<Promotions />} />
        <Route path="/organizer/analytics" element={<Analytics />} />
        <Route path="/organizer/events" element={<ListShows />} />
        <Route path="/organizer/events/new" element={<AddShows />} />

        <Route path="*" element={<NotFound />} />
      </Routes>

      {!isAdminRoute && <Footer />}

      <AuthModal isOpen={authModalType === "signin"} onClose={() => setAuthModalType(null)}>
        <SignInModal
          onSwitchToSignUp={() => setAuthModalType("signup")}
          onSwitchToForgotPassword={() => setAuthModalType("forgot")}
        />
      </AuthModal>

      <AuthModal isOpen={authModalType === "signup"} onClose={() => setAuthModalType(null)}>
        <SignUpModal onSwitchToSignIn={() => setAuthModalType("signin")} />
      </AuthModal>

      <AuthModal isOpen={authModalType === "forgot"} onClose={() => setAuthModalType(null)}>
        <ForgotPasswordModal onSwitchToSignIn={() => setAuthModalType("signin")} />
      </AuthModal>
    </>
  )
}

export default App
