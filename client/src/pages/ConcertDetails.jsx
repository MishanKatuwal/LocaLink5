"use client"

import { useState } from "react"
import { useParams, Link } from "react-router-dom"
import { Star, Share2, Heart, Play, MapPin, Calendar, Clock } from "lucide-react"

const ConcertDetails = () => {
  const { id } = useParams()
  const [selectedDate, setSelectedDate] = useState("15")

  const event = {
    id: 1,
    title: "Summer Music Festival 2024",
    rating: "★ 4.8/5 (1,243 reviews)",
    genre: "Rock, Pop, Electronic",
    duration: "5 hours",
    language: "Live Performance",
    description:
      "Experience an unforgettable night of music featuring top artists from around the world. This year's Summer Music Festival brings together the biggest names in rock, pop, and electronic music for an epic outdoor concert experience. Get ready for incredible performances, stunning visuals, and an atmosphere you won't forget.",
    poster: "/concert-festival-stage-lights.jpg",
    venue: "Central Stadium",
    date: "August 15, 2024",
    time: "7:00 PM",
  }

  const lineup = [
    { name: "The Midnight Riders", role: "Headliner", image: "/rock-concert-stage.png" },
    { name: "Luna Eclipse", role: "Special Guest", image: "/pop-singer.jpg" },
    { name: "DJ Spectrum", role: "Opening Act", image: "/electronic-dj.jpg" },
    { name: "The Harmony Collective", role: "Supporting Act", image: "/indie-band.png" },
    { name: "Stellar Beats", role: "Performer", image: "/jazz-performance.jpg" },
    { name: "Neon Dreams", role: "Featured Artist", image: "/pop-concert-stage-performance.jpg" },
    { name: "Urban Groove", role: "Guest Performance", image: "/hip-hop-concert-rapper.jpg" },
  ]

  const dates = [
    { day: "Mon", date: "14" },
    { day: "Tue", date: "15" },
    { day: "Wed", date: "16" },
    { day: "Thu", date: "17" },
    { day: "Fri", date: "18" },
    { day: "Sat", date: "19" },
    { day: "Sun", date: "20" },
  ]

  const relatedEvents = [
    {
      id: 2,
      title: "Rock Night Live",
      date: "20th Aug, 8:00 PM",
      price: "$45",
      rating: "9.1",
      image: "/rock-concert-stage.png",
    },
    {
      id: 3,
      title: "Jazz Evening",
      date: "22nd Aug, 7:30 PM",
      price: "$35",
      rating: "8.8",
      image: "/jazz-concert-saxophone.png",
    },
    {
      id: 4,
      title: "Electronic Beats",
      date: "25th Aug, 9:00 PM",
      price: "$50",
      rating: "9.3",
      image: "/electronic-music-dj-concert.jpg",
    },
    {
      id: 5,
      title: "Classical Symphony",
      date: "28th Aug, 6:00 PM",
      price: "$40",
      rating: "9.0",
      image: "/classical-orchestra-concert.png",
    },
  ]

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pb-16">
      {/* Hero Section */}
      <div className="relative h-[500px] bg-gradient-to-b from-transparent to-[#0a0a0a]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: `url(${event.poster})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />

        <div className="relative container mx-auto px-4 h-full flex items-end pb-8">
          <div className="flex gap-8 items-end max-md:flex-col max-md:items-start">
            <img
              src={event.poster || "/placeholder.svg"}
              alt={event.title}
              className="w-64 h-96 object-cover rounded-lg shadow-2xl"
            />
            <div className="flex-1 pb-4">
              <div className="text-xs text-gray-400 uppercase tracking-wider mb-2">Live Concert Event</div>
              <h1 className="text-5xl font-bold mb-4">{event.title}</h1>
              <p className="text-gray-300 mb-4">{event.rating}</p>

              {/* Event Details */}
              <div className="flex flex-wrap gap-4 mb-4">
                <div className="flex items-center gap-2 text-gray-400">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <Clock className="w-5 h-5 text-primary" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span>{event.venue}</span>
                </div>
              </div>

              <p className="text-gray-400 max-w-2xl mb-6 leading-relaxed">{event.description}</p>
              <div className="flex gap-4 flex-wrap">
                <Link
                  to={`/concerts/${id}/${selectedDate}`}
                  className="px-8 py-3 bg-[#E50914] hover:bg-[#c50813] rounded-full font-medium transition-colors"
                >
                  Book Tickets
                </Link>
                <button className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm transition-colors flex items-center gap-2">
                  <Play className="w-5 h-5" />
                  Watch Highlights
                </button>
                <button className="p-3 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm transition-colors">
                  <Heart className="w-5 h-5" />
                </button>
                <button className="p-3 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm transition-colors">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-12">
        {/* Lineup Section */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Artist Lineup</h2>
          <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
            {lineup.map((artist, index) => (
              <div key={index} className="flex-shrink-0 text-center">
                <div className="w-24 h-24 rounded-full overflow-hidden mb-3 border-2 border-[#E50914]">
                  <img
                    src={artist.image || "/placeholder.svg"}
                    alt={artist.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-sm font-medium">{artist.name}</p>
                <p className="text-xs text-gray-400">{artist.role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Date Selection */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Choose Date</h2>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {dates.map((date) => (
              <button
                key={date.date}
                onClick={() => setSelectedDate(date.date)}
                className={`flex-shrink-0 px-6 py-4 rounded-xl border-2 transition-all ${
                  selectedDate === date.date
                    ? "bg-[#E50914] border-[#E50914]"
                    : "bg-white/5 border-white/10 hover:border-white/30"
                }`}
              >
                <div className="text-xs text-gray-400 mb-1">{date.day}</div>
                <div className="text-2xl font-bold">{date.date}</div>
              </button>
            ))}
          </div>
          <Link
            to={`/concerts/${id}/${selectedDate}`}
            className="mt-6 inline-block px-12 py-3 bg-[#E50914] hover:bg-[#c50813] rounded-full font-medium transition-colors"
          >
            Book Now
          </Link>
        </div>

        {/* Related Events */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">You May Also Like</h2>
            <Link to="/concerts" className="text-[#E50914] hover:underline text-sm">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedEvents.map((event) => (
              <Link key={event.id} to={`/concerts/${event.id}`} className="group">
                <div className="relative overflow-hidden rounded-lg mb-3">
                  <img
                    src={event.image || "/placeholder.svg"}
                    alt={event.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm px-2 py-1 rounded-full text-xs flex items-center gap-1">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    {event.rating}
                  </div>
                </div>
                <h3 className="font-medium mb-1 group-hover:text-[#E50914] transition-colors">{event.title}</h3>
                <p className="text-sm text-gray-400 mb-2">{event.date}</p>
                <button className="w-full py-2 bg-[#E50914] hover:bg-[#c50813] rounded-full text-sm font-medium transition-colors">
                  Buy Ticket - {event.price}
                </button>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ConcertDetails
