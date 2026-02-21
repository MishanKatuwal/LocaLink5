"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import { Star, Calendar, MapPin, Heart, Trash2 } from "lucide-react"

const Favourite = () => {
  // Sample favourite concerts
  const [favourites, setFavourites] = useState([
    {
      id: 1,
      title: "Summer Music Festival 2024",
      date: "August 15, 2024",
      time: "7:00 PM",
      venue: "Central Stadium",
      image: "/concert-festival-stage-lights.jpg",
      rating: 9.5,
      price: "$60",
    },
    {
      id: 2,
      title: "Rock Night Live",
      date: "August 20, 2024",
      time: "8:00 PM",
      venue: "Downtown Arena",
      image: "/rock-concert-stage.png",
      rating: 9.1,
      price: "$45",
    },
    {
      id: 3,
      title: "Jazz Evening",
      date: "August 22, 2024",
      time: "7:30 PM",
      venue: "Blue Note Club",
      image: "/jazz-concert-saxophone.png",
      rating: 8.8,
      price: "$35",
    },
    {
      id: 4,
      title: "Electronic Beats",
      date: "August 25, 2024",
      time: "9:00 PM",
      venue: "Warehouse District",
      image: "/electronic-music-dj-concert.jpg",
      rating: 9.3,
      price: "$50",
    },
  ])

  const removeFavourite = (id) => {
    setFavourites(favourites.filter((fav) => fav.id !== id))
  }

  return (
    <div className="min-h-screen pt-28 pb-16 px-6 md:px-16 lg:px-36">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">My Favourites</h1>
        <p className="text-gray-400">Your saved concerts and events</p>
      </div>

      {favourites.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favourites.map((concert) => (
            <div
              key={concert.id}
              className="group bg-white/5 hover:bg-white/10 rounded-2xl overflow-hidden border border-white/10 hover:border-primary/50 transition-all duration-300"
            >
              {/* Concert Image */}
              <Link to={`/concerts/${concert.id}`} className="relative block aspect-[3/4] overflow-hidden">
                <img
                  src={concert.image || "/placeholder.svg"}
                  alt={concert.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

                {/* Rating Badge */}
                <div className="absolute top-3 right-3 flex items-center gap-1 px-3 py-1 bg-black/80 backdrop-blur-sm rounded-full">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold text-sm">{concert.rating}</span>
                </div>

                {/* Remove from Favourites Button */}
                <button
                  onClick={(e) => {
                    e.preventDefault()
                    removeFavourite(concert.id)
                  }}
                  className="absolute top-3 left-3 p-2 bg-black/80 hover:bg-red-500 backdrop-blur-sm rounded-full transition-all"
                >
                  <Heart className="w-5 h-5 fill-red-500 text-red-500" />
                </button>

                {/* Quick Info on Hover */}
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center gap-2 text-sm text-gray-300 mb-2">
                    <Calendar className="w-4 h-4" />
                    <span>
                      {concert.date} • {concert.time}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <MapPin className="w-4 h-4" />
                    <span>{concert.venue}</span>
                  </div>
                </div>
              </Link>

              {/* Concert Info */}
              <div className="p-4">
                <Link to={`/concerts/${concert.id}`}>
                  <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition line-clamp-1">
                    {concert.title}
                  </h3>
                </Link>
                <p className="text-gray-400 text-sm mb-4">{concert.venue}</p>

                <div className="flex items-center justify-between gap-2">
                  <Link
                    to={`/concerts/${concert.id}`}
                    className="flex-1 text-center py-2.5 bg-primary hover:bg-primary-dull rounded-lg font-medium text-sm transition-colors"
                  >
                    Buy Ticket - {concert.price}
                  </Link>
                  <button
                    onClick={() => removeFavourite(concert.id)}
                    className="p-2.5 bg-white/10 hover:bg-red-500/20 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-5 h-5 text-red-500" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <Heart className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-2">No favourites yet</h3>
          <p className="text-gray-400 mb-6">Start adding concerts to your favourites to see them here</p>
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

export default Favourite
