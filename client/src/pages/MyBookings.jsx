"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import { Calendar, MapPin, Clock, Ticket, Download, MessageSquare } from "lucide-react"

const MyBookings = () => {
  const [activeTab, setActiveTab] = useState("upcoming")

  // Sample bookings data
  const bookings = [
    {
      id: 1,
      eventName: "Summer Music Festival 2024",
      date: "August 15, 2024",
      time: "7:00 PM",
      venue: "Central Stadium",
      seats: ["A15", "A16"],
      totalAmount: 120,
      bookingId: "BK2024081501",
      status: "confirmed",
      image: "/concert-festival-stage-lights.jpg",
    },
    {
      id: 2,
      eventName: "Rock Night Live",
      date: "August 20, 2024",
      time: "8:00 PM",
      venue: "Downtown Arena",
      seats: ["B10", "B11", "B12"],
      totalAmount: 135,
      bookingId: "BK2024082002",
      status: "confirmed",
      image: "/rock-concert-stage.png",
    },
    {
      id: 3,
      eventName: "Jazz Evening",
      date: "July 22, 2024",
      time: "7:30 PM",
      venue: "Blue Note Club",
      seats: ["C5", "C6"],
      totalAmount: 70,
      bookingId: "BK2024072203",
      status: "completed",
      image: "/jazz-concert-saxophone.png",
    },
    {
      id: 4,
      eventName: "Electronic Beats",
      date: "July 10, 2024",
      time: "9:00 PM",
      venue: "Warehouse District",
      seats: ["D20"],
      totalAmount: 50,
      bookingId: "BK2024071004",
      status: "completed",
      image: "/electronic-music-dj-concert.jpg",
    },
  ]

  const upcomingBookings = bookings.filter((b) => b.status === "confirmed")
  const pastBookings = bookings.filter((b) => b.status === "completed")
  const displayBookings = activeTab === "upcoming" ? upcomingBookings : pastBookings

  return (
    <div className="min-h-screen pt-28 pb-16 px-6 md:px-16 lg:px-36">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">My Bookings</h1>
        <p className="text-gray-400">View and manage your concert bookings</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-8 border-b border-white/10">
        <button
          onClick={() => setActiveTab("upcoming")}
          className={`pb-4 px-6 font-medium transition-all ${
            activeTab === "upcoming" ? "text-primary border-b-2 border-primary" : "text-gray-400 hover:text-white"
          }`}
        >
          Upcoming ({upcomingBookings.length})
        </button>
        <button
          onClick={() => setActiveTab("past")}
          className={`pb-4 px-6 font-medium transition-all ${
            activeTab === "past" ? "text-primary border-b-2 border-primary" : "text-gray-400 hover:text-white"
          }`}
        >
          Past Events ({pastBookings.length})
        </button>
      </div>

      {/* Bookings List */}
      {displayBookings.length > 0 ? (
        <div className="space-y-6">
          {displayBookings.map((booking) => (
            <div
              key={booking.id}
              className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-6 transition-all"
            >
              <div className="flex flex-col md:flex-row gap-6">
                {/* Event Image */}
                <div className="w-full md:w-48 h-48 rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    src={booking.image || "/placeholder.svg"}
                    alt={booking.eventName}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Booking Details */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <Link to={`/concerts/${booking.id}`} className="text-2xl font-bold hover:text-primary transition">
                        {booking.eventName}
                      </Link>
                      <p className="text-sm text-gray-400 mt-1">Booking ID: {booking.bookingId}</p>
                    </div>
                    <div
                      className={`px-4 py-1 rounded-full text-sm font-medium ${
                        booking.status === "confirmed"
                          ? "bg-green-500/20 text-green-500"
                          : "bg-gray-500/20 text-gray-400"
                      }`}
                    >
                      {booking.status === "confirmed" ? "Confirmed" : "Completed"}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="flex items-center gap-2 text-gray-300">
                      <Calendar className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-sm text-gray-400">Date</p>
                        <p className="font-medium">{booking.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-gray-300">
                      <Clock className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-sm text-gray-400">Time</p>
                        <p className="font-medium">{booking.time}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-gray-300">
                      <MapPin className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-sm text-gray-400">Venue</p>
                        <p className="font-medium">{booking.venue}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-6">
                    <Ticket className="w-5 h-5 text-primary" />
                    <span className="text-gray-400">Seats:</span>
                    <span className="font-medium">{booking.seats.join(", ")}</span>
                    <span className="text-gray-400 ml-4">Total:</span>
                    <span className="font-medium text-primary">${booking.totalAmount}</span>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-3">
                    <button className="flex items-center gap-2 px-6 py-2 bg-primary hover:bg-primary-dull rounded-full font-medium transition-colors">
                      <Download className="w-4 h-4" />
                      Download Ticket
                    </button>
                    {booking.status === "completed" && (
                      <Link
                        to={`/feedback/${booking.id}`}
                        className="flex items-center gap-2 px-6 py-2 bg-white/10 hover:bg-white/20 rounded-full font-medium transition-colors"
                      >
                        <MessageSquare className="w-4 h-4" />
                        Leave Feedback
                      </Link>
                    )}
                    <Link
                      to={`/concerts/${booking.id}`}
                      className="flex items-center gap-2 px-6 py-2 bg-white/10 hover:bg-white/20 rounded-full font-medium transition-colors"
                    >
                      View Event Details
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <Ticket className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-2">No bookings found</h3>
          <p className="text-gray-400 mb-6">
            {activeTab === "upcoming" ? "You don't have any upcoming bookings" : "You don't have any past bookings"}
          </p>
          <Link
            to="/concerts"
            className="inline-block px-8 py-3 bg-primary hover:bg-primary-dull rounded-full font-medium transition-colors"
          >
            Browse Events
          </Link>
        </div>
      )}
    </div>
  )
}

export default MyBookings
