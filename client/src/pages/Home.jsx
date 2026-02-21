import { Link } from "react-router-dom"
import { Star, Play, ChevronRight, Calendar, MapPin } from "lucide-react"

const Home = ({ openAuthModal }) => {
  // Sample data - replace with API calls later
  const featuredEvent = {
    id: 1,
    title: "Summer Music Festival 2024",
    artist: "Various Artists",
    date: "August 15, 2024",
    time: "7:00 PM",
    venue: "Central Stadium",
    description:
      "Experience the biggest music festival of the summer featuring top artists from around the world. Get ready for an unforgettable night of music, lights, and incredible performances.",
    image: "/concert-festival-stage-lights.jpg",
    rating: 9.5,
  }

  const upcomingEvents = [
    {
      id: 1,
      title: "Rock Night Live",
      date: "August 20, 2024",
      time: "8:00 PM",
      venue: "Downtown Arena",
      image: "/rock-concert-stage.png",
      rating: 9.1,
    },
    {
      id: 2,
      title: "Jazz Evening",
      date: "August 22, 2024",
      time: "7:30 PM",
      venue: "Blue Note Club",
      image: "/jazz-concert-saxophone.png",
      rating: 8.8,
    },
    {
      id: 3,
      title: "Electronic Beats",
      date: "August 25, 2024",
      time: "9:00 PM",
      venue: "Warehouse District",
      image: "/electronic-music-dj-concert.jpg",
      rating: 9.3,
    },
    {
      id: 4,
      title: "Classical Symphony",
      date: "August 28, 2024",
      time: "6:00 PM",
      venue: "Opera House",
      image: "/classical-orchestra-concert.png",
      rating: 9.0,
    },
    {
      id: 5,
      title: "Hip Hop Night",
      date: "September 1, 2024",
      time: "8:30 PM",
      venue: "Metro Arena",
      image: "/hip-hop-concert-rapper.jpg",
      rating: 8.9,
    },
    {
      id: 6,
      title: "Country Music Fest",
      date: "September 5, 2024",
      time: "7:00 PM",
      venue: "Outdoor Amphitheater",
      image: "/country-music-concert-guitar.jpg",
      rating: 8.7,
    },
    {
      id: 7,
      title: "Indie Rock Show",
      date: "September 8, 2024",
      time: "8:00 PM",
      venue: "The Loft",
      image: "/indie-rock-concert-band.jpg",
      rating: 9.2,
    },
    {
      id: 8,
      title: "Pop Stars Live",
      date: "September 12, 2024",
      time: "7:30 PM",
      venue: "Stadium Arena",
      image: "/pop-concert-stage-performance.jpg",
      rating: 9.4,
    },
  ]

  const trendingHighlights = [
    {
      id: 1,
      image: "/concert-crowd-lights-festival.jpg",
      thumbnail: "/rock-concert.png",
    },
    {
      id: 2,
      thumbnail: "/jazz-performance.jpg",
    },
    {
      id: 3,
      thumbnail: "/electronic-dj.jpg",
    },
    {
      id: 4,
      thumbnail: "/pop-singer.jpg",
    },
    {
      id: 5,
      thumbnail: "/indie-band.png",
    },
  ]

  const venues = [
    {
      id: 1,
      name: "Central Stadium",
      location: "Downtown, City Center",
      capacity: "50,000",
      image: "/stadium-venue.jpg",
      description: "Premier outdoor venue for large concerts and festivals",
    },
    {
      id: 2,
      name: "Blue Note Jazz Club",
      location: "Jazz District",
      capacity: "500",
      image: "/jazz-club-venue.jpg",
      description: "Intimate setting for jazz and acoustic performances",
    },
    {
      id: 3,
      name: "Opera House",
      location: "Cultural District",
      capacity: "2,500",
      image: "/opera-house-venue.jpg",
      description: "Historic venue perfect for classical and orchestral shows",
    },
    {
      id: 4,
      name: "Metro Arena",
      location: "Sports Complex",
      capacity: "15,000",
      image: "/arena-venue.jpg",
      description: "Modern indoor arena for major concerts and events",
    },
  ]

  const popularArtists = [
    {
      id: 1,
      name: "The Midnight Riders",
      image: "/artist-rock-band.jpg",
      genre: "Rock",
      rating: 9.2,
      upcomingShows: 5,
    },
    {
      id: 2,
      name: "Sarah Jones",
      image: "/artist-female-singer.jpg",
      genre: "Pop",
      rating: 9.5,
      upcomingShows: 8,
    },
    {
      id: 3,
      name: "Jazz Collective",
      image: "/artist-jazz-group.jpg",
      genre: "Jazz",
      rating: 8.9,
      upcomingShows: 3,
    },
    {
      id: 4,
      name: "DJ Spectrum",
      image: "/artist-dj.jpg",
      genre: "Electronic",
      rating: 9.1,
      upcomingShows: 6,
    },
    {
      id: 5,
      name: "Country Roads Band",
      image: "/artist-country.jpg",
      genre: "Country",
      rating: 8.7,
      upcomingShows: 4,
    },
    {
      id: 6,
      name: "Marcus Williams",
      image: "/artist-rapper.jpg",
      genre: "Hip Hop",
      rating: 9.3,
      upcomingShows: 7,
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] md:h-[80vh] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${featuredEvent.image})`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
        </div>

        <div className="relative z-10 px-6 md:px-16 lg:px-36 max-w-3xl">
          <div className="inline-block px-4 py-1 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-4">
            FEATURED EVENT
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight">{featuredEvent.title}</h1>
          <div className="flex flex-wrap items-center gap-4 text-sm md:text-base mb-6">
            <span className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              {featuredEvent.date} • {featuredEvent.time}
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              {featuredEvent.venue}
            </span>
          </div>
          <p className="text-gray-300 mb-8 max-w-2xl leading-relaxed">{featuredEvent.description}</p>
          <button className="px-8 py-4 bg-primary hover:bg-primary-dull transition-all rounded-full font-semibold text-lg shadow-lg shadow-primary/20">
            Purchase Ticket
          </button>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="px-6 md:px-16 lg:px-36 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl md:text-4xl font-bold">Upcoming Events</h2>
          <Link to="/concerts" className="flex items-center gap-2 text-primary hover:gap-3 transition-all font-medium">
            View All <ChevronRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {upcomingEvents.map((event) => (
            <Link key={event.id} to={`/concerts/${event.id}`} className="group cursor-pointer">
              <div className="relative mb-4 rounded-xl overflow-hidden aspect-[3/4]">
                <img
                  src={event.image || "/placeholder.svg"}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
              </div>

              <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition">{event.title}</h3>
              <p className="text-gray-400 text-sm mb-1">{event.date}</p>
              <p className="text-gray-400 text-sm mb-3">{event.venue}</p>

              <div className="flex items-center justify-between">
                <button className="px-6 py-2 bg-primary hover:bg-primary-dull transition rounded-full font-medium text-sm">
                  Buy Ticket
                </button>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{event.rating}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <Link
            to="/concerts"
            className="px-8 py-3 border border-white/20 hover:border-primary hover:text-primary transition rounded-full font-medium"
          >
            Load More
          </Link>
        </div>
      </section>

      {/* Popular Artists Section */}
      <section className="px-6 md:px-16 lg:px-36 py-16 bg-white/5">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl md:text-4xl font-bold">Popular Artists</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {popularArtists.map((artist) => (
            <div key={artist.id} className="group cursor-pointer">
              <div className="relative mb-4 rounded-full overflow-hidden aspect-square">
                <img
                  src={artist.image || "/placeholder.svg"}
                  alt={artist.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              <h3 className="font-bold text-center mb-1 group-hover:text-primary transition">{artist.name}</h3>
              <p className="text-gray-400 text-sm text-center mb-2">{artist.genre}</p>

              <div className="flex items-center justify-center gap-1 mb-2">
                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-medium">{artist.rating}</span>
              </div>

              <p className="text-gray-400 text-xs text-center">{artist.upcomingShows} upcoming shows</p>
            </div>
          ))}
        </div>
      </section>

      {/* Venues Section */}
      <section className="px-6 md:px-16 lg:px-36 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl md:text-4xl font-bold">Popular Venues</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {venues.map((venue) => (
            <div
              key={venue.id}
              className="group cursor-pointer bg-white/5 hover:bg-white/10 transition rounded-xl overflow-hidden"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={venue.image || "/placeholder.svg"}
                  alt={venue.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              <div className="p-4">
                <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition">{venue.name}</h3>
                <p className="text-gray-400 text-sm mb-2 flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  {venue.location}
                </p>
                <p className="text-gray-400 text-sm mb-3">{venue.description}</p>
                <p className="text-primary text-sm font-medium">Capacity: {venue.capacity}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trending Highlights Section */}
      <section className="px-6 md:px-16 lg:px-36 py-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-8">Trending Highlights</h2>

        <div className="relative rounded-2xl overflow-hidden mb-6">
          <img
            src={trendingHighlights[0].image || "/placeholder.svg"}
            alt="Trending highlight"
            className="w-full h-[400px] md:h-[500px] object-cover"
          />
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <button className="w-16 h-16 md:w-20 md:h-20 bg-white/90 hover:bg-white transition rounded-full flex items-center justify-center group">
              <Play className="w-8 h-8 md:w-10 md:h-10 text-black fill-black ml-1 group-hover:scale-110 transition" />
            </button>
          </div>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4">
          {trendingHighlights.map((highlight) => (
            <div
              key={highlight.id}
              className="flex-shrink-0 w-24 h-24 md:w-32 md:h-32 rounded-xl overflow-hidden cursor-pointer hover:ring-2 hover:ring-primary transition"
            >
              <img
                src={highlight.thumbnail || "/placeholder.svg"}
                alt="Highlight thumbnail"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home
