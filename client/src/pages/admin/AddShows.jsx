"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import AdminLayout from "../../components/AdminLayout"
import { Save, X, Upload, Plus } from "lucide-react"

const AddShows = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    date: "",
    time: "",
    venue: "",
    city: "",
    address: "",
    genre: "",
    duration: "",
    price: "",
    capacity: "",
    image: null,
  })

  const [artists, setArtists] = useState([{ name: "", role: "" }])

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("[v0] Event created:", { ...formData, artists })
    navigate("/admin/events")
  }

  const addArtist = () => {
    setArtists([...artists, { name: "", role: "" }])
  }

  const removeArtist = (index) => {
    setArtists(artists.filter((_, i) => i !== index))
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Add New Event</h1>
            <p className="text-muted-foreground mt-1">Create a new event or show</p>
          </div>
          <button
            onClick={() => navigate("/admin/events")}
            className="px-6 py-3 bg-card border border-border rounded-lg font-semibold hover:bg-card/80 transition"
          >
            <X size={20} className="inline mr-2" />
            Cancel
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-card rounded-lg p-6">
            <h2 className="text-xl font-bold mb-6">Event Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block font-semibold mb-2">Event Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className="block font-semibold mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full h-32 px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold mb-2">Date</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold mb-2">Time</label>
                <input
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold mb-2">Genre</label>
                <select
                  value={formData.genre}
                  onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                >
                  <option value="">Select Genre</option>
                  <option value="rock">Rock</option>
                  <option value="pop">Pop</option>
                  <option value="jazz">Jazz</option>
                  <option value="electronic">Electronic</option>
                  <option value="classical">Classical</option>
                  <option value="hip-hop">Hip Hop</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold mb-2">Duration (minutes)</label>
                <input
                  type="number"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className="block font-semibold mb-2">Event Image</label>
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition">
                  <Upload className="mx-auto mb-4 text-muted-foreground" size={40} />
                  <p className="text-muted-foreground mb-2">Drag and drop or click to upload</p>
                  <input type="file" className="hidden" accept="image/*" />
                  <button
                    type="button"
                    className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dull transition"
                  >
                    Choose File
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-lg p-6">
            <h2 className="text-xl font-bold mb-6">Venue Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block font-semibold mb-2">Venue Name</label>
                <input
                  type="text"
                  value={formData.venue}
                  onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold mb-2">City</label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className="block font-semibold mb-2">Address</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
            </div>
          </div>

          <div className="bg-card rounded-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Artists/Performers</h2>
              <button
                type="button"
                onClick={addArtist}
                className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dull transition"
              >
                <Plus size={18} className="inline mr-2" />
                Add Artist
              </button>
            </div>
            <div className="space-y-4">
              {artists.map((artist, index) => (
                <div key={index} className="flex gap-4">
                  <input
                    type="text"
                    placeholder="Artist Name"
                    value={artist.name}
                    onChange={(e) => {
                      const newArtists = [...artists]
                      newArtists[index].name = e.target.value
                      setArtists(newArtists)
                    }}
                    className="flex-1 px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <input
                    type="text"
                    placeholder="Role"
                    value={artist.role}
                    onChange={(e) => {
                      const newArtists = [...artists]
                      newArtists[index].role = e.target.value
                      setArtists(newArtists)
                    }}
                    className="flex-1 px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  {artists.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeArtist(index)}
                      className="px-4 py-3 bg-red-500/20 text-red-500 rounded-lg hover:bg-red-500/30 transition"
                    >
                      <X size={20} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card rounded-lg p-6">
            <h2 className="text-xl font-bold mb-6">Pricing & Capacity</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block font-semibold mb-2">Ticket Price ($)</label>
                <input
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold mb-2">Capacity</label>
                <input
                  type="number"
                  value={formData.capacity}
                  onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              className="flex-1 py-4 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dull transition"
            >
              <Save size={20} className="inline mr-2" />
              Create Event
            </button>
            <button
              type="button"
              onClick={() => navigate("/admin/events")}
              className="px-8 py-4 bg-card border border-border rounded-lg font-semibold hover:bg-card/80 transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </AdminLayout>
  )
}

export default AddShows
