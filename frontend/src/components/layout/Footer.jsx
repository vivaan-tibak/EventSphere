
import {
  CalendarDays,
  Mail,
  MapPin,
  Share2,
  Globe,
} from 'lucide-react'

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0B0E16] px-6 pt-16 pb-8">
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2">
              <CalendarDays size={28} className="text-violet-400" />

              <h2 className="text-2xl font-extrabold text-white">
                Event<span className="text-violet-400">Sphere</span>
              </h2>
            </div>

            <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">
              Discover amazing events, book your tickets and create
              unforgettable memories with EventSphere.
            </p>

            {/* Social Icons */}
           <div className="mt-6 flex gap-4">
                 <Globe className="cursor-pointer text-gray-400 hover:text-violet-400" />
                  <Share2 className="cursor-pointer text-gray-400 hover:text-violet-400" />
                 <Mail className="cursor-pointer text-gray-400 hover:text-violet-400" />
</div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 font-bold text-white">Quick Links</h3>

            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-violet-400">Home</a>
              </li>
              <li>
                <a href="#" className="hover:text-violet-400">Explore Events</a>
              </li>
              <li>
                <a href="#" className="hover:text-violet-400">About Us</a>
              </li>
              <li>
                <a href="#" className="hover:text-violet-400">Contact</a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-6 font-bold text-white">Support</h3>

            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-violet-400">Help Center</a>
              </li>
              <li>
                <a href="#" className="hover:text-violet-400">FAQs</a>
              </li>
              <li>
                <a href="#" className="hover:text-violet-400">Privacy Policy</a>
              </li>
              <li>
                <a href="#" className="hover:text-violet-400">Terms & Conditions</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 font-bold text-white">Get in Touch</h3>

            <div className="space-y-4 text-sm text-gray-400">
              <p className="flex items-center gap-3">
                <Mail size={18} className="text-violet-400" />
                support@eventsphere.com
              </p>

              <p className="flex items-center gap-3">
                <MapPin size={18} className="text-violet-400" />
                India
              </p>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-14 border-t border-white/10 pt-7 text-center text-sm text-gray-500">
          © 2026 EventSphere. All rights reserved.
        </div>

      </div>
    </footer>
  )
}

export default Footer
