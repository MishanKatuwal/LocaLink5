"use client"

import { useState, useEffect } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { Star, Calendar, MapPin, Search, SlidersHorizontal } from "lucide-react"

const Concerts = () => {
  const [searchParams] = useSearchParams()
  const urlSearch = searchParams.get("search") || ""

  const [selectedGenre, setSelectedGenre] = useState("All")
  const [searchQuery, setSearchQuery] = useState(urlSearch)

  useEffect(() => {
    setSearchQuery(urlSearch)
  }, [urlSearch])

  const genres = ["All", "Rock", "Pop", "Jazz", "Electronic", "Classical", "Hip Hop", "Country", "Indie"]

  // Sample concerts data - replace with API calls
  const concerts = [
    {
      id: 1,
      title: "The Shadow's Edge",
      genre: "Action",
      date: "2025",
      duration: "2h 22m",
      venue: "Downtown Theater",
      showDate: "Aug 20, 2024",
      rating: 6.3,
      image: "/placeholder.svg?height=600&width=400",
    },
    {
      id: 2,
      title: "Zootopia 2",
      genre: "Animation",
      date: "2025",
      duration: "1h 47m",
      venue: "Family Cinema",
      showDate: "Aug 22, 2024",
      rating: 7.5,
      image: "/placeholder.svg?height=600&width=400",
    },
    {
      id: 3,
      title: "Wicked: For Good",
      genre: "Fantasy",
      date: "2025",
      duration: "2h 17m",
      venue: "Grand Theater",
      showDate: "Aug 25, 2024",
      rating: 6.8,
      image: "/placeholder.svg?height=600&width=400",
    },
    {
      id: 4,
      title: "Summer Music Festival",
      genre: "Rock",
      date: "2024",
      duration: "4h 00m",
      venue: "Central Stadium",
      showDate: "Aug 15, 2024",
      rating: 9.2,
      image: "/concert-festival-stage-lights.jpg",
    },
    {
      id: 5,
      title: "Jazz Night Live",
      genre: "Jazz",
      date: "2024",
      duration: "3h 00m",
      venue: "Blue Note Club",
      showDate: "Aug 28, 2024",
      rating: 8.9,
      image: "/jazz-concert-saxophone.png",
    },
    {
      id: 6,
      title: "Electronic Beats Festival",
      genre: "Electronic",
      date: "2024",
      duration: "6h 00m",
      venue: "Warehouse District",
      showDate: "Sep 1, 2024",
      rating: 9.0,
      image: "/electronic-music-dj-concert.jpg",
    },
    {
      id: 7,
      title: "Classical Symphony",
      genre: "Classical",
      date: "2024",
      duration: "2h 30m",
      venue: "Opera House",
      showDate: "Sep 5, 2024",
      rating: 8.7,
      image: "/classical-orchestra-concert.png",
    },
    {
      id: 8,
      title: "Hip Hop Legends",
      genre: "Hip Hop",
      date: "2024",
      duration: "3h 30m",
      venue: "Metro Arena",
      showDate: "Sep 8, 2024",
      rating: 8.8,
      image: "/hip-hop-concert-rapper.jpg",
    },
    {
      id: 9,
      title: "Country Roads Festival",
      genre: "Country",
      date: "2024",
      duration: "5h 00m",
      venue: "Outdoor Amphitheater",
      showDate: "Sep 12, 2024",
      rating: 8.5,
      image: "/country-music-concert-guitar.jpg",
    },
    {
      id: 10,
      title: "Indie Rock Showcase",
      genre: "Indie",
      date: "2024",
      duration: "3h 00m",
      venue: "The Loft",
      showDate: "Sep 15, 2024",
      rating: 8.9,
      image: "/indie-rock-concert-band.jpg",
    },
    {
      id: 11,
      title: "Pop Sensation Tour",
      genre: "Pop",
      date: "2024",
      duration: "2h 45m",
      venue: "Stadium Arena",
      showDate: "Sep 20, 2024",
      rating: 9.1,
      image: "/pop-concert-stage-performance.jpg",
    },
    {
      id: 12,
      title: "Rock Legends Reunion",
      genre: "Rock",
      date: "2024",
      duration: "4h 00m",
      venue: "Downtown Arena",
      showDate: "Sep 25, 2024",
      rating: 9.3,
      image: "/rock-concert-stage.png",
    },
  ]

  const filteredConcerts = concerts.filter((concert) => {
    const matchesGenre = selectedGenre === "All" || concert.genre === selectedGenre
    const matchesSearch = concert.title.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesGenre && matchesSearch
  })

  return (
    <div className="min-h-screen pt-28 pb-16 px-6 md:px-16 lg:px-36">
      {/* Header Section */}
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Now Showing</h1>
        <p className="text-gray-400 text-lg">Discover amazing concerts and live events near you</p>
      </div>

      {/* Search and Filter Section */}
      <div className="mb-10">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          {/* Search Bar */}
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search concerts, artists, venues..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          {/* Filter Button */}
          <button className="flex items-center justify-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors">
            <SlidersHorizontal className="w-5 h-5" />
            <span className="hidden sm:inline">Filters</span>
          </button>
        </div>

        {/* Genre Tabs */}
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {genres.map((genre) => (
            <button
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              className={`px-6 py-2 rounded-full font-medium whitespace-nowrap transition-all ${
                selectedGenre === genre
                  ? "bg-primary text-white"
                  : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-gray-400">
          Showing <span className="text-white font-semibold">{filteredConcerts.length}</span> concerts
        </p>
      </div>

      {/* Concerts Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredConcerts.map((concert) => (
          <Link
            key={concert.id}
            to={`/concerts/${concert.id}`}
            className="group cursor-pointer bg-white/5 hover:bg-white/10 rounded-2xl overflow-hidden border border-white/10 hover:border-primary/50 transition-all duration-300"
          >
            {/* Concert Poster */}
            <div className="relative aspect-[3/4] overflow-hidden">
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

              {/* Quick Info on Hover */}
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <div className="flex items-center gap-2 text-sm text-gray-300 mb-2">
                  <Calendar className="w-4 h-4" />
                  <span>{concert.showDate}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <MapPin className="w-4 h-4" />
                  <span>{concert.venue}</span>
                </div>
              </div>
            </div>

            {/* Concert Info */}
            <div className="p-4">
              <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition line-clamp-1">
                {concert.title}
              </h3>
              <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                <span>
                  {concert.date} • {concert.genre}
                </span>
                <span>{concert.duration}</span>
              </div>

              <button className="w-full py-2.5 bg-primary hover:bg-primary-dull rounded-lg font-medium text-sm transition-colors">
                Buy Tickets
              </button>
            </div>
          </Link>
        ))}
      </div>

      {/* Load More Button */}
      {filteredConcerts.length >= 12 && (
        <div className="flex justify-center mt-12">
          <button className="px-10 py-3 border border-white/20 hover:border-primary hover:text-primary transition rounded-full font-medium">
            Load More Concerts
          </button>
        </div>
      )}

      {/* No Results */}
      {filteredConcerts.length === 0 && (
        <div className="text-center py-20">
          <Search className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-2">No concerts found</h3>
          <p className="text-gray-400">Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  )
}

export default Concerts
