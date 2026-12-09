
import { Link } from 'react-router-dom'
import { CalendarDays, MapPin, ArrowRight } from 'lucide-react'

const events = [
  {
    id: 1,
    title: 'Music Festival 2026',
    category: 'Music',
    date: 'December 20, 2026',
    location: 'Ahmedabad, India',
    price: '₹799',
    image:
      'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800',
  },
  {
    id: 2,
    title: 'Creative Design Summit',
    category: 'Technology',
    date: 'December 24, 2026',
    location: 'Mumbai, India',
    price: '₹499',
    image:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
  },
  {
    id: 3,
    title: 'Startup Networking Night',
    category: 'Business',
    date: 'December 28, 2026',
    location: 'Bangalore, India',
    price: '₹999',
    image:
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800',
  },
]

function FeaturedEvents() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="mb-3 font-semibold text-violet-400">
              DON'T MISS OUT
            </p>

            <h2 className="text-4xl font-extrabold text-white">
              Featured Events
            </h2>

            <p className="mt-3 text-gray-400">
              Explore experiences you won't want to miss.
            </p>
          </div>

          <Link
            to="/events"
            className="hidden items-center gap-2 text-violet-400 hover:text-violet-300 sm:flex"
          >
            View All Events
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Event Cards */}
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <div
              key={event.id}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#1B2232] transition duration-300 hover:-translate-y-2 hover:border-violet-400/40"
            >
              <img
                src={event.image}
                alt={event.title}
                className="h-56 w-full object-cover"
              />

              <div className="p-6">
                <span className="rounded-full bg-violet-500/15 px-3 py-1 text-xs font-semibold text-violet-300">
                  {event.category}
                </span>

                <h3 className="mt-4 text-xl font-bold text-white">
                  {event.title}
                </h3>

                <div className="mt-4 space-y-3 text-sm text-gray-400">
                  <p className="flex items-center gap-2">
                    <CalendarDays size={17} className="text-violet-400" />
                    {event.date}
                  </p>

                  <p className="flex items-center gap-2">
                    <MapPin size={17} className="text-violet-400" />
                    {event.location}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                  <div>
                    <p className="text-xs text-gray-400">Starting from</p>
                    <p className="text-xl font-bold text-white">
                      {event.price}
                    </p>
                  </div>

                  <Link
                    to={`/events/${event.id}`}
                    className="rounded-lg bg-violet-600 px-4 py-2 font-semibold text-white hover:bg-violet-700"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default FeaturedEvents
