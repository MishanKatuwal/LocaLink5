"use client"

import { useState } from "react"
import AdminLayout from "../../components/AdminLayout"
import { Search, UserPlus, Edit2, Trash2, Ban, Mail } from "lucide-react"

const UserManagement = () => {
  const [searchTerm, setSearchTerm] = useState("")

  const users = [
    {
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      role: "user",
      status: "active",
      bookings: 12,
      spent: "$1,250",
      joinDate: "2024-01-15",
    },
    {
      id: 2,
      name: "Sarah Smith",
      email: "sarah.smith@example.com",
      role: "organizer",
      status: "active",
      bookings: 8,
      spent: "$850",
      joinDate: "2024-02-20",
    },
    {
      id: 3,
      name: "Mike Johnson",
      email: "mike.j@example.com",
      role: "user",
      status: "inactive",
      bookings: 3,
      spent: "$320",
      joinDate: "2024-03-10",
    },
    {
      id: 4,
      name: "Emily Davis",
      email: "emily.d@example.com",
      role: "admin",
      status: "active",
      bookings: 25,
      spent: "$2,500",
      joinDate: "2023-12-01",
    },
  ]

  const getRoleBadge = (role) => {
    const colors = {
      admin: "bg-red-500/20 text-red-500",
      organizer: "bg-blue-500/20 text-blue-500",
      user: "bg-green-500/20 text-green-500",
    }
    return colors[role] || colors.user
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">User Management</h1>
            <p className="text-muted-foreground mt-1">Manage all platform users</p>
          </div>
          <button className="px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dull transition">
            <UserPlus size={20} className="inline mr-2" />
            Add User
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-card rounded-lg p-4">
            <p className="text-muted-foreground text-sm">Total Users</p>
            <p className="text-3xl font-bold mt-1">2,458</p>
            <p className="text-green-500 text-sm mt-2">+12% this month</p>
          </div>
          <div className="bg-card rounded-lg p-4">
            <p className="text-muted-foreground text-sm">Active Users</p>
            <p className="text-3xl font-bold mt-1">2,245</p>
            <p className="text-green-500 text-sm mt-2">91% active rate</p>
          </div>
          <div className="bg-card rounded-lg p-4">
            <p className="text-muted-foreground text-sm">Organizers</p>
            <p className="text-3xl font-bold mt-1">145</p>
            <p className="text-blue-500 text-sm mt-2">6% of total</p>
          </div>
          <div className="bg-card rounded-lg p-4">
            <p className="text-muted-foreground text-sm">New This Week</p>
            <p className="text-3xl font-bold mt-1">68</p>
            <p className="text-green-500 text-sm mt-2">+8% increase</p>
          </div>
        </div>

        <div className="bg-card rounded-lg p-6">
          <div className="flex gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
              <input
                type="text"
                placeholder="Search users by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <select className="px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
              <option>All Roles</option>
              <option>Admin</option>
              <option>Organizer</option>
              <option>User</option>
            </select>
            <select className="px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
              <option>All Status</option>
              <option>Active</option>
              <option>Inactive</option>
              <option>Banned</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4">User</th>
                  <th className="text-left py-4 px-4">Email</th>
                  <th className="text-left py-4 px-4">Role</th>
                  <th className="text-left py-4 px-4">Bookings</th>
                  <th className="text-left py-4 px-4">Total Spent</th>
                  <th className="text-left py-4 px-4">Join Date</th>
                  <th className="text-left py-4 px-4">Status</th>
                  <th className="text-left py-4 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-b border-border hover:bg-background/50">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                          <span className="font-bold text-primary">
                            {user.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </span>
                        </div>
                        <span className="font-semibold">{user.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">{user.email}</td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getRoleBadge(user.role)}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="py-4 px-4">{user.bookings}</td>
                    <td className="py-4 px-4">
                      <span className="text-green-500 font-semibold">{user.spent}</span>
                    </td>
                    <td className="py-4 px-4">{user.joinDate}</td>
                    <td className="py-4 px-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          user.status === "active" ? "bg-green-500/20 text-green-500" : "bg-gray-500/20 text-gray-500"
                        }`}
                      >
                        {user.status}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex gap-2">
                        <button className="p-2 hover:bg-background rounded-lg transition">
                          <Edit2 size={18} className="text-blue-500" />
                        </button>
                        <button className="p-2 hover:bg-background rounded-lg transition">
                          <Mail size={18} className="text-green-500" />
                        </button>
                        <button className="p-2 hover:bg-background rounded-lg transition">
                          <Ban size={18} className="text-orange-500" />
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

export default UserManagement
