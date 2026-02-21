import { Link } from "react-router-dom"
import { TrendingUp, TrendingDown, Users, DollarSign, Calendar, Ticket } from "lucide-react"
import AdminLayout from "../../components/AdminLayout"

const Dashboard = () => {
  const stats = [
    {
      label: "Total Revenue",
      value: "$7,500",
      change: "+12.5%",
      trend: "up",
      icon: DollarSign,
    },
    {
      label: "Total Bookings",
      value: "73",
      change: "+8.2%",
      trend: "up",
      icon: Ticket,
    },
    {
      label: "Active Shows",
      value: "9",
      change: "-2.4%",
      trend: "down",
      icon: Calendar,
    },
    {
      label: "Total Users",
      value: "142",
      change: "+15.3%",
      trend: "up",
      icon: Users,
    },
  ]

  const activeEvents = [
    {
      id: 1,
      title: "Artic Arctic Angel #1 2025",
      date: "June 15, 2025",
      price: "$29",
      rating: "9.3",
      image: "/rock-concert-stage.png",
    },
    {
      id: 2,
      title: "Jazz Night Live",
      date: "June 20, 2025",
      price: "$35",
      rating: "9.1",
      image: "/jazz-concert-saxophone.png",
    },
    {
      id: 3,
      title: "Electronic Beats Festival",
      date: "June 25, 2025",
      price: "$45",
      rating: "8.9",
      image: "/electronic-music-dj-concert.jpg",
    },
  ]

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-gray-400">Welcome back, Admin</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="bg-white/5 rounded-xl p-6 border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-[#E50914]/20 rounded-lg">
                  <Icon className="w-6 h-6 text-[#E50914]" />
                </div>
                <div
                  className={`flex items-center gap-1 text-sm ${
                    stat.trend === "up" ? "text-green-500" : "text-red-500"
                  }`}
                >
                  {stat.trend === "up" ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  {stat.change}
                </div>
              </div>
              <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-sm text-gray-400">{stat.label}</p>
            </div>
          )
        })}
      </div>

      {/* Active Events */}
      <div className="bg-white/5 rounded-xl p-6 border border-white/10 mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-white">Active Monthly</h2>
          <Link to="/admin/events" className="text-[#E50914] hover:underline text-sm">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {activeEvents.map((event) => (
            <div key={event.id} className="bg-white/5 rounded-lg overflow-hidden border border-white/10">
              <img src={event.image || "/placeholder.svg"} alt={event.title} className="w-full h-40 object-cover" />
              <div className="p-4">
                <h3 className="font-medium text-white mb-2">{event.title}</h3>
                <p className="text-sm text-gray-400 mb-3">{event.date}</p>
                <div className="flex justify-between items-center">
                  <span className="text-[#E50914] font-bold">{event.price}</span>
                  <span className="text-yellow-500 text-sm">★ {event.rating}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link
          to="/admin/events/new"
          className="bg-gradient-to-br from-[#E50914] to-[#c50813] rounded-xl p-8 hover:scale-105 transition-transform"
        >
          <Calendar className="w-12 h-12 text-white mb-4" />
          <h3 className="text-2xl font-bold text-white mb-2">Add New Event</h3>
          <p className="text-white/80">Create and schedule new concerts</p>
        </Link>
        <Link
          to="/admin/bookings"
          className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl p-8 hover:scale-105 transition-transform"
        >
          <Ticket className="w-12 h-12 text-white mb-4" />
          <h3 className="text-2xl font-bold text-white mb-2">Manage Bookings</h3>
          <p className="text-white/80">View and manage all bookings</p>
        </Link>
      </div>
    </AdminLayout>
  )
}

export default Dashboard
