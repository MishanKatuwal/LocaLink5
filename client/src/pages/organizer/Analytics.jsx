import AdminLayout from "../../components/AdminLayout"
import { Users, DollarSign, Calendar, Download, BarChart3 } from "lucide-react"

const Analytics = () => {
  const metrics = [
    {
      title: "Total Revenue",
      value: "$247,500",
      change: "+18.2%",
      trend: "up",
      icon: DollarSign,
    },
    {
      title: "Ticket Sales",
      value: "3,245",
      change: "+12.5%",
      trend: "up",
      icon: BarChart3,
    },
    {
      title: "Active Events",
      value: "24",
      change: "-5.0%",
      trend: "down",
      icon: Calendar,
    },
    {
      title: "Total Attendees",
      value: "8,920",
      change: "+22.3%",
      trend: "up",
      icon: Users,
    },
  ]

  const topEvents = [
    { name: "Summer Music Festival", revenue: "$85,000", tickets: 1200 },
    { name: "Rock Concert 2024", revenue: "$62,500", tickets: 850 },
    { name: "Jazz Night Series", revenue: "$45,000", tickets: 680 },
    { name: "Electronic Paradise", revenue: "$38,000", tickets: 520 },
    { name: "Classical Symphony", revenue: "$17,000", tickets: 295 },
  ]

  const revenueByMonth = [
    { month: "Jan", revenue: 35000 },
    { month: "Feb", revenue: 42000 },
    { month: "Mar", revenue: 38000 },
    { month: "Apr", revenue: 51000 },
    { month: "May", revenue: 48000 },
    { month: "Jun", revenue: 62000 },
    { month: "Jul", revenue: 75000 },
  ]

  const maxRevenue = Math.max(...revenueByMonth.map((m) => m.revenue))

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Analytics & Reports</h1>
            <p className="text-muted-foreground mt-1">Track your performance and insights</p>
          </div>
          <button className="px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dull transition">
            <Download size={20} className="inline mr-2" />
            Export Report
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {metrics.map((metric, index) => (
            <div key={index} className="bg-card rounded-lg p-6">
              <div className="flex justify-between items-start mb-4">
                <metric.icon className="text-primary" size={24} />
                <span className={`text-sm font-semibold ${metric.trend === "up" ? "text-green-500" : "text-red-500"}`}>
                  {metric.change}
                </span>
              </div>
              <p className="text-muted-foreground text-sm">{metric.title}</p>
              <p className="text-3xl font-bold mt-1">{metric.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-card rounded-lg p-6">
            <h2 className="text-xl font-bold mb-6">Revenue Overview</h2>
            <div className="flex items-end gap-4 h-64">
              {revenueByMonth.map((data, index) => (
                <div key={index} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full bg-primary rounded-t-lg transition-all hover:bg-primary-dull"
                    style={{
                      height: `${(data.revenue / maxRevenue) * 100}%`,
                    }}
                  />
                  <span className="text-sm text-muted-foreground">{data.month}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-muted-foreground text-sm">Average</p>
                <p className="text-xl font-bold">$50,142</p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Peak</p>
                <p className="text-xl font-bold">$75,000</p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Total</p>
                <p className="text-xl font-bold">$351,000</p>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-lg p-6">
            <h2 className="text-xl font-bold mb-6">Top Performing Events</h2>
            <div className="space-y-4">
              {topEvents.map((event, index) => (
                <div key={index} className="pb-4 border-b border-border last:border-0">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-semibold text-sm">{event.name}</span>
                    <span className="text-green-500 font-bold">{event.revenue}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-muted-foreground">{event.tickets} tickets</span>
                    <div className="w-20 bg-background rounded-full h-1.5">
                      <div
                        className="bg-primary h-1.5 rounded-full"
                        style={{ width: `${(event.tickets / 1200) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-card rounded-lg p-6">
            <h2 className="text-xl font-bold mb-6">Audience Demographics</h2>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span>Age 18-24</span>
                  <span className="font-semibold">28%</span>
                </div>
                <div className="w-full bg-background rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: "28%" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span>Age 25-34</span>
                  <span className="font-semibold">42%</span>
                </div>
                <div className="w-full bg-background rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: "42%" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span>Age 35-44</span>
                  <span className="font-semibold">20%</span>
                </div>
                <div className="w-full bg-background rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: "20%" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span>Age 45+</span>
                  <span className="font-semibold">10%</span>
                </div>
                <div className="w-full bg-background rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: "10%" }} />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-lg p-6">
            <h2 className="text-xl font-bold mb-6">Key Metrics</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Avg Ticket Price</span>
                <span className="font-bold text-xl">$76</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Conversion Rate</span>
                <span className="font-bold text-xl text-green-500">72%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Customer Satisfaction</span>
                <span className="font-bold text-xl">4.8/5.0</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Repeat Rate</span>
                <span className="font-bold text-xl text-green-500">38%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Cancellation Rate</span>
                <span className="font-bold text-xl text-red-500">2.3%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

export default Analytics
