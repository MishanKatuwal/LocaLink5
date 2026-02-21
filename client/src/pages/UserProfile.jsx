"use client"

import { useState } from "react"
import { User, Mail, Phone, MapPin, Calendar, Bell, Shield, Heart, CreditCard } from "lucide-react"

const UserProfile = () => {
  const [activeTab, setActiveTab] = useState("profile")
  const [profile, setProfile] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phone: "+1 234 567 8900",
    location: "New York, USA",
    birthdate: "1990-05-15",
  })

  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    smsNotifications: false,
    eventReminders: true,
    promotions: true,
  })

  const favoriteGenres = ["Rock", "Jazz", "Electronic", "Pop"]
  const savedCards = [
    { id: 1, type: "Visa", last4: "4242", expiry: "12/25" },
    { id: 2, type: "Mastercard", last4: "5555", expiry: "08/26" },
  ]

  const handleProfileUpdate = (e) => {
    e.preventDefault()
    alert("Profile updated successfully!")
  }

  return (
    <div className="container mx-auto px-4 pt-32 pb-20">
      <h1 className="text-3xl font-bold mb-8">My Profile</h1>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-gradient-to-b from-[#1a0b2e]/80 to-[#16001e]/80 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
            <div className="text-center mb-6">
              <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <User className="w-12 h-12 text-primary" />
              </div>
              <h2 className="text-xl font-bold">
                {profile.firstName} {profile.lastName}
              </h2>
              <p className="text-gray-400 text-sm">{profile.email}</p>
            </div>

            <nav className="space-y-2">
              <button
                onClick={() => setActiveTab("profile")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === "profile" ? "bg-primary text-white" : "hover:bg-white/5"
                }`}
              >
                <User className="w-5 h-5" />
                <span>Profile Info</span>
              </button>
              <button
                onClick={() => setActiveTab("preferences")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === "preferences" ? "bg-primary text-white" : "hover:bg-white/5"
                }`}
              >
                <Heart className="w-5 h-5" />
                <span>Preferences</span>
              </button>
              <button
                onClick={() => setActiveTab("notifications")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === "notifications" ? "bg-primary text-white" : "hover:bg-white/5"
                }`}
              >
                <Bell className="w-5 h-5" />
                <span>Notifications</span>
              </button>
              <button
                onClick={() => setActiveTab("payment")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === "payment" ? "bg-primary text-white" : "hover:bg-white/5"
                }`}
              >
                <CreditCard className="w-5 h-5" />
                <span>Payment Methods</span>
              </button>
              <button
                onClick={() => setActiveTab("security")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === "security" ? "bg-primary text-white" : "hover:bg-white/5"
                }`}
              >
                <Shield className="w-5 h-5" />
                <span>Security</span>
              </button>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <div className="bg-gradient-to-b from-[#1a0b2e]/80 to-[#16001e]/80 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
            {activeTab === "profile" && (
              <div>
                <h2 className="text-2xl font-bold mb-6">Personal Information</h2>
                <form onSubmit={handleProfileUpdate} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">First Name</label>
                      <input
                        type="text"
                        value={profile.firstName}
                        onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Last Name</label>
                      <input
                        type="text"
                        value={profile.lastName}
                        onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Email</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="email"
                          value={profile.email}
                          onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-3 focus:outline-none focus:border-primary transition-colors"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Phone</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="tel"
                          value={profile.phone}
                          onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-3 focus:outline-none focus:border-primary transition-colors"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Location</label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="text"
                          value={profile.location}
                          onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-3 focus:outline-none focus:border-primary transition-colors"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Birthdate</label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="date"
                          value={profile.birthdate}
                          onChange={(e) => setProfile({ ...profile, birthdate: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-3 focus:outline-none focus:border-primary transition-colors"
                        />
                      </div>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="bg-primary hover:bg-primary-dull text-white font-medium px-8 py-3 rounded-lg transition-colors"
                  >
                    Save Changes
                  </button>
                </form>
              </div>
            )}

            {activeTab === "preferences" && (
              <div>
                <h2 className="text-2xl font-bold mb-6">Event Preferences</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-medium mb-3">Favorite Genres</h3>
                    <div className="flex flex-wrap gap-2">
                      {favoriteGenres.map((genre) => (
                        <span
                          key={genre}
                          className="px-4 py-2 bg-primary/20 text-primary border border-primary/50 rounded-full"
                        >
                          {genre}
                        </span>
                      ))}
                      <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-colors">
                        + Add Genre
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "notifications" && (
              <div>
                <h2 className="text-2xl font-bold mb-6">Notification Settings</h2>
                <div className="space-y-4">
                  {Object.entries(preferences).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                      <div>
                        <p className="font-medium capitalize">{key.replace(/([A-Z])/g, " $1").trim()}</p>
                        <p className="text-sm text-gray-400">Receive updates via this channel</p>
                      </div>
                      <button
                        onClick={() => setPreferences({ ...preferences, [key]: !value })}
                        className={`w-12 h-6 rounded-full transition-colors ${value ? "bg-primary" : "bg-gray-600"}`}
                      >
                        <div
                          className={`w-5 h-5 bg-white rounded-full transition-transform ${
                            value ? "translate-x-6" : "translate-x-0.5"
                          }`}
                        />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "payment" && (
              <div>
                <h2 className="text-2xl font-bold mb-6">Saved Payment Methods</h2>
                <div className="space-y-4">
                  {savedCards.map((card) => (
                    <div
                      key={card.id}
                      className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10"
                    >
                      <div className="flex items-center gap-4">
                        <CreditCard className="w-8 h-8 text-primary" />
                        <div>
                          <p className="font-medium">
                            {card.type} •••• {card.last4}
                          </p>
                          <p className="text-sm text-gray-400">Expires {card.expiry}</p>
                        </div>
                      </div>
                      <button className="text-red-500 hover:text-red-400">Remove</button>
                    </div>
                  ))}
                  <button className="w-full py-3 border border-dashed border-white/20 rounded-lg hover:bg-white/5 transition-colors">
                    + Add New Card
                  </button>
                </div>
              </div>
            )}

            {activeTab === "security" && (
              <div>
                <h2 className="text-2xl font-bold mb-6">Security Settings</h2>
                <div className="space-y-4">
                  <div className="p-4 bg-white/5 rounded-lg">
                    <h3 className="font-medium mb-2">Change Password</h3>
                    <p className="text-sm text-gray-400 mb-4">
                      Update your password regularly to keep your account secure
                    </p>
                    <button className="bg-primary hover:bg-primary-dull text-white px-6 py-2 rounded-lg transition-colors">
                      Change Password
                    </button>
                  </div>
                  <div className="p-4 bg-white/5 rounded-lg">
                    <h3 className="font-medium mb-2">Two-Factor Authentication</h3>
                    <p className="text-sm text-gray-400 mb-4">Add an extra layer of security to your account</p>
                    <button className="bg-white/10 hover:bg-white/20 text-white px-6 py-2 rounded-lg transition-colors border border-white/10">
                      Enable 2FA
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserProfile
