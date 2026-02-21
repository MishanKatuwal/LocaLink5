"use client"

import { useState } from "react"
import AdminLayout from "../../components/AdminLayout"
import { Search, Plus, Edit2, Trash2, Star, Music, Users, Calendar } from "lucide-react"

const ArtistManagement = () => {
  const [searchTerm, setSearchTerm] = useState("")

  const artists = [
    {
      id: 1,
      name: "The Electric Dreams",
      genre: "Electronic",
      rating: 4.8,
      events: 12,
      followers: 25000,
      image: "/actor-stage.png",
      status: "active",
    },
    {
      id: 2,
      name: "Sarah Williams",
      genre: "Jazz",
      rating: 4.9,
      events: 8,
      followers: 18500,
      image: "/glamorous-actress.png",
      status: "active",
    },
    {
      id: 3,
      name: "Rock Legends",
      genre: "Rock",
      rating: 4.7,
      events: 15,
      followers: 42000,
      image: "/actor2.jpg",
      status: "active",
    },
    {
      id: 4,
      name: "DJ Pulse",
      genre: "EDM",
      rating: 4.6,
      events: 20,
      followers: 35000,
      image: "/actor3.jpg",
      status: "inactive",
    },
  ]

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Artist Management</h1>
            <p className="text-muted-foreground mt-1">Manage artists and performers</p>
          </div>
          <button className="px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dull transition">
            <Plus size={20} className="inline mr-2" />
            Add Artist
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-card rounded-lg p-4">
            <Music className="text-primary mb-2" size={24} />
            <p className="text-2xl font-bold">24</p>
            <p className="text-muted-foreground text-sm">Total Artists</p>
          </div>
          <div className="bg-card rounded-lg p-4">
            <Users className="text-blue-500 mb-2" size={24} />
            <p className="text-2xl font-bold">120K</p>
            <p className="text-muted-foreground text-sm">Total Followers</p>
          </div>
          <div className="bg-card rounded-lg p-4">
            <Calendar className="text-green-500 mb-2" size={24} />
            <p className="text-2xl font-bold">55</p>
            <p className="text-muted-foreground text-sm">Events This Month</p>
          </div>
          <div className="bg-card rounded-lg p-4">
            <Star className="text-yellow-500 mb-2" size={24} />
            <p className="text-2xl font-bold">4.7</p>
            <p className="text-muted-foreground text-sm">Average Rating</p>
          </div>
        </div>

        <div className="bg-card rounded-lg p-6">
          <div className="flex gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
              <input
                type="text"
                placeholder="Search artists..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <select className="px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
              <option>All Genres</option>
              <option>Rock</option>
              <option>Jazz</option>
              <option>Electronic</option>
              <option>EDM</option>
            </select>
            <select className="px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
              <option>All Status</option>
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4">Artist</th>
                  <th className="text-left py-4 px-4">Genre</th>
                  <th className="text-left py-4 px-4">Rating</th>
                  <th className="text-left py-4 px-4">Events</th>
                  <th className="text-left py-4 px-4">Followers</th>
                  <th className="text-left py-4 px-4">Status</th>
                  <th className="text-left py-4 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {artists.map((artist) => (
                  <tr key={artist.id} className="border-b border-border hover:bg-background/50">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={artist.image || "/placeholder.svg"}
                          alt={artist.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <span className="font-semibold">{artist.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">{artist.genre}</td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-1">
                        <Star size={16} fill="#fbbf24" stroke="#fbbf24" />
                        <span>{artist.rating}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">{artist.events}</td>
                    <td className="py-4 px-4">{artist.followers.toLocaleString()}</td>
                    <td className="py-4 px-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          artist.status === "active" ? "bg-green-500/20 text-green-500" : "bg-gray-500/20 text-gray-500"
                        }`}
                      >
                        {artist.status}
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

export default ArtistManagement
