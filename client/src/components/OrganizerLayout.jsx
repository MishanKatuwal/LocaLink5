import { Link, useLocation } from "react-router-dom"
import { LayoutDashboard, Calendar, Users, Tag, BarChart3, LogOut } from "lucide-react"

const OrganizerLayout = ({ children }) => {
  const location = useLocation()

  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/organizer" },
    { icon: Users, label: "Artists", path: "/organizer/artists" },
    { icon: Tag, label: "Promotions", path: "/organizer/promotions" },
    { icon: BarChart3, label: "Analytics", path: "/organizer/analytics" },
  ]

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-black/40 backdrop-blur-sm border-r border-white/10 fixed h-screen">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-white mb-2">LocaLink</h2>
          <p className="text-sm text-gray-400">Organizer Panel</p>
        </div>

        <nav className="px-4">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors ${
                  isActive ? "bg-[#E50914] text-white" : "text-gray-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            )
          })}

          <div className="border-t border-white/10 my-4" />

          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-3 rounded-lg mb-2 text-gray-400 hover:bg-white/5 hover:text-white transition-colors"
          >
            <Calendar className="w-5 h-5" />
            <span>Back to Events</span>
          </Link>
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4">
          <button className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg w-full transition-colors">
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">{children}</main>
    </div>
  )
}

export default OrganizerLayout
