import { Link } from "react-router-dom"
import { Facebook, Twitter, Instagram, Youtube } from "lucide-react"
import { assets } from "../assets/assets"

const Footer = () => {
  return (
    <footer className="bg-black/50 border-t border-white/10 mt-20">
      <div className="px-6 md:px-16 lg:px-36 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div>
            <img src={assets.logo || "/placeholder.svg"} alt="LocaLink" className="w-32 mb-4" />
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Your ultimate destination for discovering and booking the best concerts and events. Experience
              unforgettable moments with LocaLink.
            </p>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-primary transition rounded-full flex items-center justify-center"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-primary transition rounded-full flex items-center justify-center"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-primary transition rounded-full flex items-center justify-center"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-primary transition rounded-full flex items-center justify-center"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-bold text-lg mb-4">Categories</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link to="/concerts" className="hover:text-primary transition">
                  All Events
                </Link>
              </li>
              <li>
                <Link to="/my-bookings" className="hover:text-primary transition">
                  My Bookings
                </Link>
              </li>
              <li>
                <Link to="/favourite" className="hover:text-primary transition">
                  Favorites
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link to="/about" className="hover:text-primary transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-primary transition">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/feedback" className="hover:text-primary transition">
                  Give Feedback
                </Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-primary transition">
                  Profile
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-primary transition">
                  Admin Dashboard
                </Link>
              </li>
              <li>
                <Link to="/organizer" className="hover:text-primary transition">
                  Organizer Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Get in Touch */}
          <div>
            <h3 className="font-bold text-lg mb-4">Get in Touch</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>support@localink.com</li>
              <li>+1 (555) 123-4567</li>
              <li className="pt-2">
                123 Event Street
                <br />
                Music City, MC 12345
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 text-center text-gray-400 text-sm">
          <p>Copyright © 2025 LocaLink. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
