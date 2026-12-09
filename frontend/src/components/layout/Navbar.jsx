
import { Link } from 'react-router-dom'
import { CalendarDays, Search, Menu } from 'lucide-react'

function Navbar() {
  return (
    <nav className="w-full border-b border-white/10 bg-[#10131C] px-6 py-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <CalendarDays className="text-violet-400" size={28} />

          <h1 className="text-2xl font-extrabold text-white">
            Event<span className="text-violet-400">Sphere</span>
          </h1>
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-8 md:flex">
          <Link to="/" className="text-violet-400">
            Home
          </Link>

          <Link to="/events" className="text-gray-300 hover:text-white">
            Explore Events
          </Link>

          <a href="#about" className="text-gray-300 hover:text-white">
            About
          </a>
        </div>

        {/* Buttons */}
        <div className="hidden items-center gap-4 md:flex">
          <Link to="/login" className="text-gray-300 hover:text-white">
            Login
          </Link>

          <Link
            to="/register"
            className="rounded-xl bg-violet-600 px-5 py-2.5 font-semibold text-white hover:bg-violet-700"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Icons */}
        <div className="flex items-center gap-3 md:hidden">
          <Link to="/events">
            <Search className="text-white" size={22} />
          </Link>

          <Link to="/login">
            <Menu className="text-white" size={25} />
          </Link>
        </div>

      </div>
    </nav>
  )
}

export default Navbar
