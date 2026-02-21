"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import AdminLayout from "../../components/AdminLayout"
import { Search, Plus, Edit2, Trash2, Calendar, MapPin } from "lucide-react"

const ListShows = () => {
  const [searchTerm, setSearchTerm] = useState("")

  const shows = [
    {
      id: 1,
      name: "The Midnight Symphony Tour",
      date: "2024-12-20",
      time: "19:00",
      venue: "Madison Square Garden",
      city: "New York",
      price: "$50",
      capacity: 5000,
      sold: 3500,
      status: "active",
    },
    {
      id: 2,
      name: "Jazz Night Live",
      date: "2024-12-25",
      time: "20:00",
      venue: "Blue Note",
      city: "New York",
      price: "$75",
      capacity: 300,
      sold: 280,
      status: "active",
    },
    {
      id: 3,
      name: "Rock Legends 2024",
      date: "2025-01-10",
      time: "18:30",
      venue: "Arena Stadium",
      city: "Los Angeles",
      price: "$120",
      capacity: 10000,
      sold: 8500,
      status: "active",
    },
    {
      id: 4,
      name: "Electronic Paradise",
      date: "2024-11-30",
      time: "21:00",
      venue: "Warehouse District",
      city: "Miami",
      price: "$60",
      capacity: 2000,
      sold: 2000,
      status: "sold_out",
    },
  ]

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Event Management</h1>
            <p className="text-muted-foreground mt-1">Manage all events and shows</p>
          </div>
          <Link
            to="/admin/events/new"
            className="px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dull transition"
          >
            <Plus size={20} className="inline mr-2" />
            Add Event
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-card rounded-lg p-4">
            <p className="text-muted-foreground text-sm">Total Events</p>
            <p className="text-3xl font-bold mt-1">48</p>
            <p className="text-green-500 text-sm mt-2">+8 this month</p>
          </div>
          <div className="bg-card rounded-lg p-4">
            <p className="text-muted-foreground text-sm">Active Events</p>
            <p className="text-3xl font-bold mt-1">24</p>
            <p className="text-blue-500 text-sm mt-2">Currently running</p>
          </div>
          <div className="bg-card rounded-lg p-4">
            <p className="text-muted-foreground text-sm">Sold Out</p>
            <p className="text-3xl font-bold mt-1">12</p>
            <p className="text-green-500 text-sm mt-2">100% capacity</p>
          </div>
          <div className="bg-card rounded-lg p-4">
            <p className="text-muted-foreground text-sm">Upcoming</p>
            <p className="text-3xl font-bold mt-1">18</p>
            <p className="text-purple-500 text-sm mt-2">Next 30 days</p>
          </div>
        </div>

        <div className="bg-card rounded-lg p-6">
          <div className="flex gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
              <input
                type="text"
                placeholder="Search events..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <select className="px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
              <option>All Status</option>
              <option>Active</option>
              <option>Sold Out</option>
              <option>Cancelled</option>
            </select>
            <select className="px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
              <option>All Cities</option>
              <option>New York</option>
              <option>Los Angeles</option>
              <option>Miami</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4">Event Name</th>
                  <th className="text-left py-4 px-4">Date & Time</th>
                  <th className="text-left py-4 px-4">Venue</th>
                  <th className="text-left py-4 px-4">Price</th>
                  <th className="text-left py-4 px-4">Capacity</th>
                  <th className="text-left py-4 px-4">Status</th>
                  <th className="text-left py-4 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {shows.map((show) => (
                  <tr key={show.id} className="border-b border-border hover:bg-background/50">
                    <td className="py-4 px-4">
                      <div className="font-semibold">{show.name}</div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <Calendar size={16} className="text-muted-foreground" />
                        <div>
                          <div className="font-semibold">{show.date}</div>
                          <div className="text-sm text-muted-foreground">{show.time}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <MapPin size={16} className="text-muted-foreground" />
                        <div>
                          <div className="font-semibold">{show.venue}</div>
                          <div className="text-sm text-muted-foreground">{show.city}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-semibold text-green-500">{show.price}</span>
                    </td>
                    <td className="py-4 px-4">
                      <div>
                        <div className="font-semibold">
                          {show.sold}/{show.capacity}
                        </div>
                        <div className="w-24 bg-background rounded-full h-2 mt-1">
                          <div
                            className="bg-primary h-2 rounded-full"
                            style={{
                              width: `${(show.sold / show.capacity) * 100}%`,
                            }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          show.status === "active"
                            ? "bg-green-500/20 text-green-500"
                            : show.status === "sold_out"
                              ? "bg-blue-500/20 text-blue-500"
                              : "bg-gray-500/20 text-gray-500"
                        }`}
                      >
                        {show.status.replace("_", " ")}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex gap-2">
                        <button className="p-2 hover:bg-background rounded-lg transition">
                          <Edit2 size={18} className="text-blue-500" />
                        </button>
                        <button className="p-2 hover:bg-background rounded-lg transition">
                          <Trash2 size={18} className="text-red-500" />
                        </button>
                      </div>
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

export default ListShows
