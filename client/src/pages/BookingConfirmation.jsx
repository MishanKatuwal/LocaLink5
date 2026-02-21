"use client"
import { useLocation, Link } from "react-router-dom"
import { CheckCircle, Download, Share2, Calendar, MapPin, Ticket } from "lucide-react"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

const BookingConfirmation = () => {
  const location = useLocation()
  const { eventName, selectedSeats, totalAmount, bookingId, customerName, email } = location.state || {}

  const handleDownload = () => {
    alert("Ticket PDF downloaded!")
  }

  const handleShare = () => {
    alert("Share booking via email or social media!")
  }

  return (
    <div className="min-h-screen bg-[#0f0617] text-white">
      <Navbar />

      <div className="container mx-auto px-4 pt-32 pb-20">
        <div className="max-w-3xl mx-auto">
          {/* Success Message */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-12 h-12 text-green-500" />
            </div>
            <h1 className="text-4xl font-bold mb-2">Booking Confirmed!</h1>
            <p className="text-gray-400 text-lg">Your tickets have been sent to {email}</p>
          </div>

          {/* Booking Details Card */}
          <div className="bg-gradient-to-b from-[#1a0b2e]/80 to-[#16001e]/80 backdrop-blur-sm rounded-2xl p-8 border border-white/10 mb-6">
            <div className="flex justify-between items-start mb-6 pb-6 border-b border-white/10">
              <div>
                <p className="text-gray-400 text-sm mb-1">Booking ID</p>
                <p className="text-2xl font-bold">{bookingId}</p>
              </div>
              <div className="bg-green-500/20 px-4 py-2 rounded-full">
                <span className="text-green-500 font-medium">Confirmed</span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <p className="text-gray-400 text-sm mb-1">Event Name</p>
                <p className="text-lg font-medium">{eventName || "Rock Legends Live"}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm mb-1">Customer Name</p>
                <p className="text-lg font-medium">{customerName || "John Doe"}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm mb-1">Date & Time</p>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary" />
                  <p className="font-medium">Aug 15, 2025 - 7:00 PM</p>
                </div>
              </div>
              <div>
                <p className="text-gray-400 text-sm mb-1">Venue</p>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  <p className="font-medium">Madison Square Garden</p>
                </div>
              </div>
              <div>
                <p className="text-gray-400 text-sm mb-1">Seats</p>
                <div className="flex items-center gap-2">
                  <Ticket className="w-4 h-4 text-primary" />
                  <p className="font-medium">{selectedSeats?.join(", ") || "A5, A6"}</p>
                </div>
              </div>
              <div>
                <p className="text-gray-400 text-sm mb-1">Total Amount</p>
                <p className="text-2xl font-bold text-primary">₹{totalAmount?.toFixed(2) || "1500.00"}</p>
              </div>
            </div>

            {/* QR Code Placeholder */}
            <div className="bg-white/5 rounded-xl p-6 text-center">
              <div className="w-32 h-32 bg-white mx-auto mb-3 flex items-center justify-center">
                <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-600 flex items-center justify-center">
                  <span className="text-white text-xs">QR CODE</span>
                </div>
              </div>
              <p className="text-sm text-gray-400">Scan this code at the venue entrance</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            <button
              onClick={handleDownload}
              className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-dull text-white font-medium py-3 rounded-lg transition-colors"
            >
              <Download className="w-5 h-5" />
              Download Ticket
            </button>
            <button
              onClick={handleShare}
              className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-medium py-3 rounded-lg transition-colors border border-white/10"
            >
              <Share2 className="w-5 h-5" />
              Share Booking
            </button>
          </div>

          {/* Important Info */}
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 mb-6">
            <h3 className="font-bold mb-2 text-yellow-500">Important Information</h3>
            <ul className="text-sm text-gray-300 space-y-1">
              <li>• Please arrive at least 30 minutes before the event starts</li>
              <li>• Carry a valid ID proof for entry</li>
              <li>• Outside food and beverages are not allowed</li>
              <li>• Check your email for the digital ticket</li>
            </ul>
          </div>

          {/* Navigation Links */}
          <div className="flex justify-center gap-4">
            <Link to="/" className="text-primary hover:underline">
              Back to Home
            </Link>
            <span className="text-gray-600">•</span>
            <Link to="/my-bookings" className="text-primary hover:underline">
              View All Bookings
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default BookingConfirmation
