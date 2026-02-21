"use client"

import { useState } from "react"
import { Mail, Phone, MapPin, Send } from "lucide-react"

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("[v0] Contact form submitted:", formData)
  }

  return (
    <div className="container mx-auto px-4 py-24">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold mb-6 text-center">Get in Touch</h1>
        <p className="text-xl text-muted-foreground text-center mb-12">Have questions? We'd love to hear from you.</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="bg-card rounded-lg p-8 text-center">
            <Mail className="text-primary mx-auto mb-4" size={40} />
            <h3 className="text-xl font-bold mb-2">Email Us</h3>
            <p className="text-muted-foreground mb-4">We're here to help</p>
            <a href="mailto:support@localink.com" className="text-primary hover:underline">
              support@localink.com
            </a>
          </div>

          <div className="bg-card rounded-lg p-8 text-center">
            <Phone className="text-primary mx-auto mb-4" size={40} />
            <h3 className="text-xl font-bold mb-2">Call Us</h3>
            <p className="text-muted-foreground mb-4">Mon-Fri 9am-6pm EST</p>
            <a href="tel:+1234567890" className="text-primary hover:underline">
              +1 (234) 567-890
            </a>
          </div>

          <div className="bg-card rounded-lg p-8 text-center">
            <MapPin className="text-primary mx-auto mb-4" size={40} />
            <h3 className="text-xl font-bold mb-2">Visit Us</h3>
            <p className="text-muted-foreground mb-4">Our headquarters</p>
            <p className="text-primary">
              123 Music Ave
              <br />
              New York, NY 10001
            </p>
          </div>
        </div>

        <div className="bg-card rounded-lg p-8">
          <h2 className="text-3xl font-bold mb-8 text-center">Send Us a Message</h2>
          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block font-semibold mb-2">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              <div>
                <label className="block font-semibold mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-2">Subject</label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">Message</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full h-40 px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dull transition"
            >
              <Send size={20} className="inline mr-2" />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Contact
