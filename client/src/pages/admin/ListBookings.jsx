"use client"

import { useState } from "react"
import AdminLayout from "../../components/AdminLayout"
import { Search, Download, Eye } from "lucide-react"

const ListBookings = () => {
  const [searchTerm, setSearchTerm] = useState("")

  const bookings = [
    {
      id: "BK001",
      userName: "John Doe",
      userEmail: "john@example.com",
      eventName: "The Midnight Symphony Tour",
      showTime: "2024-12-20 | 7:00 PM",
      seats: "A1, A2",
      amount: "$100",
      status: "confirmed",
      bookingDate: "2024-11-15",
    },
    {
      id: "BK002",
      userName: "Sarah Smith",
      userEmail: "sarah@example.com",
      eventName: "Jazz Night Live",
      showTime: "2024-12-25 | 8:00 PM",
      seats: "B5, B6, B7",
      amount: "$225",
      status: "confirmed",
      bookingDate: "2024-11-18",
    },
    {
      id: "BK003",
      userName: "Mike Johnson",
      userEmail: "mike@example.com",
      eventName: "Rock Legends 2024",
      showTime: "2025-01-10 | 6:30 PM",
      seats: "C12",
      amount: "$120",
      status: "pending",
      bookingDate: "2024-11-20",
    },
    {
      id: "BK004",
      userName: "Emily Davis",
      userEmail: "emily@example.com",
      eventName: "Electronic Paradise",
      showTime: "2024-11-30 | 9:00 PM",
      seats: "D8, D9",
      amount: "$120",
      status: "cancelled",
      bookingDate: "2024-11-10",
    },
  ]

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Booking Management</h1>
            <p className="text-muted-foreground mt-1">View and manage all bookings</p>
          </div>
          <button className="px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dull transition">
            <Download size={20} className="inline mr-2" />
            Export Data
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-card rounded-lg p-4">
            <p className="text-muted-foreground text-sm">Total Bookings</p>
            <p className="text-3xl font-bold mt-1">1,245</p>
            <p className="text-green-500 text-sm mt-2">+18% this month</p>
          </div>
          <div className="bg-card rounded-lg p-4">
            <p className="text-muted-foreground text-sm">Confirmed</p>
            <p className="text-3xl font-bold mt-1">1,120</p>
            <p className="text-green-500 text-sm mt-2">90% confirmed</p>
          </div>
          <div className="bg-card rounded-lg p-4">
            <p className="text-muted-foreground text-sm">Pending</p>
            <p className="text-3xl font-bold mt-1">85</p>
            <p className="text-orange-500 text-sm mt-2">Awaiting payment</p>
          </div>
          <div className="bg-card rounded-lg p-4">
            <p className="text-muted-foreground text-sm">Revenue</p>
            <p className="text-3xl font-bold mt-1">$124.5K</p>
            <p className="text-green-500 text-sm mt-2">This month</p>
          </div>
        </div>

        <div className="bg-card rounded-lg p-6">
          <div className="flex gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
              <input
                type="text"
                placeholder="Search bookings..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <select className="px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
              <option>All Status</option>
              <option>Confirmed</option>
              <option>Pending</option>
              <option>Cancelled</option>
            </select>
            <select className="px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
              <option>All Events</option>
              <option>The Midnight Symphony Tour</option>
              <option>Jazz Night Live</option>
              <option>Rock Legends 2024</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4">Booking ID</th>
                  <th className="text-left py-4 px-4">User</th>
                  <th className="text-left py-4 px-4">Event</th>
                  <th className="text-left py-4 px-4">Show Time</th>
                  <th className="text-left py-4 px-4">Seats</th>
                  <th className="text-left py-4 px-4">Amount</th>
                  <th className="text-left py-4 px-4">Status</th>
                  <th className="text-left py-4 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking.id} className="border-b border-border hover:bg-background/50">
                    <td className="py-4 px-4">
                      <span className="font-mono font-semibold">{booking.id}</span>
                    </td>
                    <td className="py-4 px-4">
                      <div>
                        <div className="font-semibold">{booking.userName}</div>
                        <div className="text-sm text-muted-foreground">{booking.userEmail}</div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="font-semibold max-w-xs">{booking.eventName}</div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm">{booking.showTime}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-semibold">{booking.seats}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-green-500 font-bold">{booking.amount}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          booking.status === "confirmed"
                            ? "bg-green-500/20 text-green-500"
                            : booking.status === "pending"
                              ? "bg-orange-500/20 text-orange-500"
                              : "bg-red-500/20 text-red-500"
                        }`}
                      >
                        {booking.status}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <button className="p-2 hover:bg-background rounded-lg transition">
                        <Eye size={18} className="text-primary" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

export default ListBookings
