"use client"

import { useState } from "react"
import AdminLayout from "../../components/AdminLayout"
import { Plus, Copy, Edit2, Trash2, Ticket, TrendingUp, Users, DollarSign } from "lucide-react"

const Promotions = () => {
  const [showAddModal, setShowAddModal] = useState(false)

  const promotions = [
    {
      id: 1,
      code: "SUMMER2024",
      type: "Percentage",
      discount: "20%",
      uses: 245,
      maxUses: 500,
      revenue: "$12,250",
      status: "active",
      validUntil: "2024-08-31",
    },
    {
      id: 2,
      code: "EARLYBIRD",
      type: "Fixed Amount",
      discount: "$10",
      uses: 180,
      maxUses: 300,
      revenue: "$9,000",
      status: "active",
      validUntil: "2024-08-15",
    },
    {
      id: 3,
      code: "FIRSTTIME",
      type: "Percentage",
      discount: "15%",
      uses: 420,
      maxUses: 1000,
      revenue: "$21,000",
      status: "active",
      validUntil: "2024-12-31",
    },
    {
      id: 4,
      code: "WEEKEND50",
      type: "Fixed Amount",
      discount: "$50",
      uses: 95,
      maxUses: 100,
      revenue: "$4,750",
      status: "expired",
      validUntil: "2024-07-31",
    },
  ]

  const stats = [
    {
      title: "Active Promotions",
      value: "12",
      icon: Ticket,
      color: "text-primary",
    },
    {
      title: "Total Revenue",
      value: "$47,000",
      icon: DollarSign,
      color: "text-green-500",
    },
    {
      title: "Total Uses",
      value: "940",
      icon: Users,
      color: "text-blue-500",
    },
    {
      title: "Conversion Rate",
      value: "28%",
      icon: TrendingUp,
      color: "text-purple-500",
    },
  ]

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Promotions & Discounts</h1>
            <p className="text-muted-foreground mt-1">Manage promo codes and special offers</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dull transition"
          >
            <Plus size={20} className="inline mr-2" />
            Create Promotion
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div key={index} className="bg-card rounded-lg p-4">
              <stat.icon className={`${stat.color} mb-2`} size={24} />
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-muted-foreground text-sm">{stat.title}</p>
            </div>
          ))}
        </div>

        <div className="bg-card rounded-lg p-6">
          <h2 className="text-xl font-bold mb-6">All Promotions</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4">Code</th>
                  <th className="text-left py-4 px-4">Type</th>
                  <th className="text-left py-4 px-4">Discount</th>
                  <th className="text-left py-4 px-4">Uses</th>
                  <th className="text-left py-4 px-4">Revenue</th>
                  <th className="text-left py-4 px-4">Valid Until</th>
                  <th className="text-left py-4 px-4">Status</th>
                  <th className="text-left py-4 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {promotions.map((promo) => (
                  <tr key={promo.id} className="border-b border-border hover:bg-background/50">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <code className="px-3 py-1 bg-background rounded font-mono font-semibold">{promo.code}</code>
                        <button className="text-muted-foreground hover:text-primary transition">
                          <Copy size={16} />
                        </button>
                      </div>
                    </td>
                    <td className="py-4 px-4">{promo.type}</td>
                    <td className="py-4 px-4">
                      <span className="font-semibold text-primary">{promo.discount}</span>
                    </td>
                    <td className="py-4 px-4">
                      <div>
                        <p className="font-semibold">
                          {promo.uses}/{promo.maxUses}
                        </p>
                        <div className="w-24 bg-background rounded-full h-2 mt-1">
                          <div
                            className="bg-primary h-2 rounded-full"
                            style={{
                              width: `${(promo.uses / promo.maxUses) * 100}%`,
                            }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-green-500 font-semibold">{promo.revenue}</span>
                    </td>
                    <td className="py-4 px-4">{promo.validUntil}</td>
                    <td className="py-4 px-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          promo.status === "active" ? "bg-green-500/20 text-green-500" : "bg-gray-500/20 text-gray-500"
                        }`}
                      >
                        {promo.status}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex gap-2">
                        <button className="p-2 hover:bg-background rounded-lg transition">
                          <Edit2 size={18} className="text-blue-500" />
                        </button>
                        <button className="p-2 hover:bg-background rounded-lg transition">
                          <Trash2 size={18} className="text-red-500" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

export default Promotions
