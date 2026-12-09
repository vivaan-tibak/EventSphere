
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Search,
  SlidersHorizontal,
  MapPin,
  CalendarDays,
  ArrowRight,
  ArrowUpDown,
} from 'lucide-react'

import events from '../../data/eventdata'

function ExploreEvents() {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortOrder, setSortOrder] = useState('default')
  const [selectedLocation, setSelectedLocation] = useState('All')

  // Get available categories
  const categories = [
    'All',
    ...new Set(events.map((event) => event.category)),
  ]

  // Get available locations
  const locations = [
    'All',
    ...new Set(
      events.map((event) => event.location.split(',')[0].trim())
    ),
  ]

  // Search, filter and sort events
  const filteredEvents = events
    .filter((event) => {
      const matchesSearch =
        event.title.toLowerCase().includes(search.toLowerCase()) ||
        event.location.toLowerCase().includes(search.toLowerCase()) ||
        event.category.toLowerCase().includes(search.toLowerCase())

      const matchesCategory =
        selectedCategory === 'All' ||
        event.category === selectedCategory

      const matchesLocation =
        selectedLocation === 'All' ||
        event.location.split(',')[0].trim() === selectedLocation

      return matchesSearch && matchesCategory && matchesLocation
    })
    .sort((a, b) => {
      if (sortOrder === 'low-to-high') {
        return a.price - b.price
      }

      if (sortOrder === 'high-to-low') {
        return b.price - a.price
      }

      return 0
    })

  // Clear all filters
  const clearFilters = () => {
    setSearch('')
    setSelectedCategory('All')
    setSelectedLocation('All')
    setSortOrder('default')
  }

  return (
    <div className="min-h-screen bg-[#10131C] px-6 py-16 text-white">
      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <h1 className="text-4xl font-extrabold">
          Explore <span className="text-violet-400">Events</span>
        </h1>

        <p className="mt-3 text-gray-400">
          Discover exciting events and experiences happening around you.
        </p>

        {/* Search and Filters */}
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">

          {/* Search Bar */}
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#1B2232] px-4 py-3">
            <Search className="text-gray-400" size={20} />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search events..."
              className="w-full bg-transparent text-white outline-none placeholder:text-gray-500"
            />
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#1B2232] px-4 py-3">
            <SlidersHorizontal className="text-violet-400" size={20} />

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full cursor-pointer bg-transparent text-white outline-none"
            >
              {categories.map((category) => (
                <option
                  key={category}
                  value={category}
                  className="bg-[#1B2232] text-white"
                >
                  {category}
                </option>
              ))}
            </select>
          </div>

          {/* Location Filter */}
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#1B2232] px-4 py-3">
            <MapPin className="text-violet-400" size={20} />

            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="w-full cursor-pointer bg-transparent text-white outline-none"
            >
              {locations.map((location) => (
                <option
                  key={location}
                  value={location}
                  className="bg-[#1B2232] text-white"
                >
                  {location === 'All' ? 'All Locations' : location}
                </option>
              ))}
            </select>
          </div>

          {/* Price Sorting */}
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#1B2232] px-4 py-3">
            <ArrowUpDown className="text-violet-400" size={20} />

            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="w-full cursor-pointer bg-transparent text-white outline-none"
            >
              <option value="default" className="bg-[#1B2232]">
                Default Order
              </option>

              <option value="low-to-high" className="bg-[#1B2232]">
                Price: Low to High
              </option>

              <option value="high-to-low" className="bg-[#1B2232]">
                Price: High to Low
              </option>
            </select>
          </div>

        </div>

        {/* Events Section */}
        <div className="mt-14">

          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-bold">
              Discover Events
            </h2>

            <p className="text-sm text-gray-400">
              {filteredEvents.length} Events Found
            </p>
          </div>

          {/* Event Cards */}
          {filteredEvents.length > 0 ? (

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

              {filteredEvents.map((event) => (

                <div
                  key={event.id}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-[#1B2232] transition duration-300 hover:-translate-y-2 hover:border-violet-500/50"
                >

                  {/* Event Image */}
                  <div className="h-52 overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="h-full w-full object-cover transition duration-500 hover:scale-110"
                    />
                  </div>

                  {/* Event Information */}
                  <div className="p-6">

                    <span className="rounded-full bg-violet-500/20 px-3 py-1 text-xs font-semibold text-violet-300">
                      {event.category}
                    </span>

                    <h3 className="mt-4 text-xl font-bold">
                      {event.title}
                    </h3>

                    <div className="mt-4 space-y-3 text-sm text-gray-400">

                      <div className="flex items-center gap-2">
                        <CalendarDays size={17} className="text-violet-400" />
                        {event.date}
                      </div>

                      <div className="flex items-center gap-2">
                        <MapPin size={17} className="text-violet-400" />
                        {event.location}
                      </div>

                    </div>

                    {/* Price and Details Button */}
                    <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">

                      <div>
                        <p className="text-xs text-gray-400">
                          Starting from
                        </p>

                        <p className="mt-1 text-2xl font-extrabold text-white">
                          ₹{event.price}
                        </p>
                      </div>

                      <Link
                        to={`/events/${event.id}`}
                        className="flex items-center gap-2 rounded-xl bg-violet-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-600"
                      >
                        View Details
                        <ArrowRight size={16} />
                      </Link>

                    </div>

                  </div>
                </div>

              ))}

            </div>

          ) : (

            /* No Events Found */
            <div className="rounded-2xl border border-white/10 bg-[#1B2232] py-16 text-center">

              <Search size={40} className="mx-auto text-gray-500" />

              <h3 className="mt-5 text-xl font-bold">
                No Events Found
              </h3>

              <p className="mt-2 text-gray-400">
                Try changing your search or filters.
              </p>

              <button
                onClick={clearFilters}
                className="mt-6 rounded-xl bg-violet-500 px-5 py-3 font-semibold hover:bg-violet-600"
              >
                Clear Filters
              </button>

            </div>

          )}

        </div>

      </div>
    </div>
  )
}

export default ExploreEvents
