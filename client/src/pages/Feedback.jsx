"use client"

import { useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import { Star, Send, ImageIcon, Video } from "lucide-react"

const Feedback = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [formData, setFormData] = useState({
    eventExperience: "",
    venueRating: 0,
    soundQuality: 0,
    crowdManagement: 0,
    recommend: true,
    comments: "",
  })

  const event = {
    name: "The Midnight Symphony Tour",
    date: "December 20, 2024",
    venue: "Madison Square Garden",
    image: "/concert-festival-stage-lights.jpg",
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("[v0] Feedback submitted:", { rating, ...formData })
    navigate("/my-bookings")
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <div className="container mx-auto px-4 py-24">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Share Your Experience</h1>

          <div className="bg-card rounded-lg p-6 mb-8">
            <div className="flex gap-4">
              <img
                src={event.image || "/placeholder.svg"}
                alt={event.name}
                className="w-24 h-24 object-cover rounded-lg"
              />
              <div>
                <h2 className="text-xl font-semibold">{event.name}</h2>
                <p className="text-muted-foreground">{event.date}</p>
                <p className="text-muted-foreground">{event.venue}</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <label className="block text-lg font-semibold mb-4">Overall Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="transition-transform hover:scale-110"
                  >
                    <Star
                      size={40}
                      fill={(hoverRating || rating) >= star ? "#ec4899" : "none"}
                      stroke={(hoverRating || rating) >= star ? "#ec4899" : "#6b7280"}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-lg font-semibold mb-4">How was your event experience?</label>
              <textarea
                value={formData.eventExperience}
                onChange={(e) => setFormData({ ...formData, eventExperience: e.target.value })}
                className="w-full h-32 bg-card border border-border rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Tell us about your experience..."
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block font-semibold mb-2">Venue Rating</label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button key={star} type="button" onClick={() => setFormData({ ...formData, venueRating: star })}>
                      <Star
                        size={24}
                        fill={formData.venueRating >= star ? "#ec4899" : "none"}
                        stroke={formData.venueRating >= star ? "#ec4899" : "#6b7280"}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-2">Sound Quality</label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button key={star} type="button" onClick={() => setFormData({ ...formData, soundQuality: star })}>
                      <Star
                        size={24}
                        fill={formData.soundQuality >= star ? "#ec4899" : "none"}
                        stroke={formData.soundQuality >= star ? "#ec4899" : "#6b7280"}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-2">Crowd Management</label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setFormData({ ...formData, crowdManagement: star })}
                    >
                      <Star
                        size={24}
                        fill={formData.crowdManagement >= star ? "#ec4899" : "none"}
                        stroke={formData.crowdManagement >= star ? "#ec4899" : "#6b7280"}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-4">Would you recommend this event?</label>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, recommend: true })}
                  className={`px-8 py-3 rounded-lg font-semibold transition ${
                    formData.recommend ? "bg-primary text-white" : "bg-card border border-border"
                  }`}
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, recommend: false })}
                  className={`px-8 py-3 rounded-lg font-semibold transition ${
                    !formData.recommend ? "bg-primary text-white" : "bg-card border border-border"
                  }`}
                >
                  No
                </button>
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-4">Additional Comments</label>
              <textarea
                value={formData.comments}
                onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
                className="w-full h-24 bg-card border border-border rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Any additional feedback..."
              />
            </div>

            <div className="flex gap-4">
              <button
                type="button"
                className="px-6 py-3 bg-card border border-border rounded-lg font-semibold hover:bg-card/80 transition"
              >
                <ImageIcon size={20} className="inline mr-2" />
                Add Photos
              </button>
              <button
                type="button"
                className="px-6 py-3 bg-card border border-border rounded-lg font-semibold hover:bg-card/80 transition"
              >
                <Video size={20} className="inline mr-2" />
                Add Videos
              </button>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dull transition"
            >
              <Send size={20} className="inline mr-2" />
              Submit Feedback
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default Feedback
