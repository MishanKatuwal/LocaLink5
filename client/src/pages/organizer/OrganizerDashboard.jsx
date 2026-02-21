import { Link } from "react-router-dom"
import AdminLayout from "../../components/AdminLayout"
import { Users, Calendar, DollarSign, Ticket, BarChart3, Plus } from "lucide-react"

const OrganizerDashboard = () => {
  const stats = [
    {
      title: "Total Revenue",
      value: "$124,500",
      change: "+12.5%",
      icon: DollarSign,
      color: "text-green-500",
    },
    {
      title: "Active Events",
      value: "8",
      change: "+2",
      icon: Calendar,
      color: "text-blue-500",
    },
    {
      title: "Tickets Sold",
      value: "1,245",
      change: "+18%",
      icon: Ticket,
      color: "text-purple-500",
    },
    {
      title: "Total Attendees",
      value: "2,890",
      change: "+25%",
      icon: Users,
      color: "text-pink-500",
    },
  ]

  const upcomingEvents = [
    {
      id: 1,
      name: "Summer Music Festival",
      date: "Aug 15, 2024",
      venue: "Central Park",
      tickets: { sold: 850, total: 1000 },
      revenue: "$42,500",
      status: "selling",
    },
    {
      id: 2,
      name: "Jazz Night Live",
      date: "Aug 20, 2024",
      venue: "Blue Note",
      tickets: { sold: 120, total: 200 },
      revenue: "$12,000",
      status: "selling",
    },
    {
      id: 3,
      name: "Rock Concert 2024",
      date: "Aug 25, 2024",
      venue: "Arena Stadium",
      tickets: { sold: 2500, total: 5000 },
      revenue: "$125,000",
      status: "selling",
    },
  ]

  const recentActivity = [
    {
      type: "sale",
      message: "15 tickets sold for Summer Music Festival",
      time: "2 minutes ago",
    },
    {
      type: "review",
      message: "New 5-star review for Jazz Night Live",
      time: "1 hour ago",
    },
    {
      type: "event",
      message: "Rock Concert 2024 published successfully",
      time: "3 hours ago",
    },
    {
      type: "payment",
      message: "Payment of $5,250 processed",
      time: "5 hours ago",
    },
  ]

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Organizer Dashboard</h1>
            <p className="text-muted-foreground mt-1">Manage your events and track performance</p>
          </div>
          <Link
            to="/organizer/events/new"
            className="px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dull transition"
          >
            <Plus size={20} className="inline mr-2" />
            Create Event
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="bg-card rounded-lg p-6">
              <div className="flex justify-between items-start mb-4">
                <stat.icon className={`${stat.color}`} size={24} />
                <span className="text-green-500 text-sm font-semibold">{stat.change}</span>
              </div>
              <p className="text-muted-foreground text-sm">{stat.title}</p>
              <p className="text-3xl font-bold mt-1">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-card rounded-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Upcoming Events</h2>
              <Link to="/organizer/events" className="text-primary hover:underline">
                View All
              </Link>
            </div>
            <div className="space-y-4">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="border border-border rounded-lg p-4 hover:border-primary transition">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-semibold text-lg">{event.name}</h3>
                      <p className="text-muted-foreground text-sm">
                        {event.date} • {event.venue}
                      </p>
                    </div>
                    <span className="px-3 py-1 bg-green-500/20 text-green-500 rounded-full text-sm font-semibold">
                      {event.status}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm text-muted-foreground">Tickets Sold</p>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex-1 bg-background rounded-full h-2 w-32">
                          <div
                            className="bg-primary h-2 rounded-full"
                            style={{
                              width: `${(event.tickets.sold / event.tickets.total) * 100}%`,
                            }}
                          />
                        </div>
                        <span className="text-sm font-semibold">
                          {event.tickets.sold}/{event.tickets.total}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Revenue</p>
                      <p className="text-lg font-bold text-green-500">{event.revenue}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card rounded-lg p-6">
            <h2 className="text-xl font-bold mb-6">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                  <div>
                    <p className="text-sm">{activity.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-card rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-4">
              <Link
                to="/organizer/events/new"
                className="p-4 border border-border rounded-lg hover:border-primary transition text-center"
              >
                <Calendar size={32} className="mx-auto mb-2 text-primary" />
                <p className="font-semibold">Create Event</p>
              </Link>
              <Link
                to="/organizer/artists"
                className="p-4 border border-border rounded-lg hover:border-primary transition text-center"
              >
                <Users size={32} className="mx-auto mb-2 text-primary" />
                <p className="font-semibold">Manage Artists</p>
              </Link>
              <Link
                to="/organizer/promotions"
                className="p-4 border border-border rounded-lg hover:border-primary transition text-center"
              >
                <Ticket size={32} className="mx-auto mb-2 text-primary" />
                <p className="font-semibold">Promotions</p>
              </Link>
              <Link
                to="/organizer/analytics"
                className="p-4 border border-border rounded-lg hover:border-primary transition text-center"
              >
                <BarChart3 size={32} className="mx-auto mb-2 text-primary" />
                <p className="font-semibold">Analytics</p>
              </Link>
            </div>
          </div>

          <div className="bg-card rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4">Performance Insights</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Average Ticket Price</span>
                <span className="font-bold">$50</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Conversion Rate</span>
                <span className="font-bold text-green-500">68%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Average Rating</span>
                <span className="font-bold">4.8/5.0</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Repeat Customers</span>
                <span className="font-bold">42%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

export default OrganizerDashboard
