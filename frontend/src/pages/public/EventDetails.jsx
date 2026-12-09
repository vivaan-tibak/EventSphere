
import { useParams, Link } from 'react-router-dom'
import {
  CalendarDays,
  Clock,
  MapPin,
  Ticket,
  User,
  ArrowLeft,
} from 'lucide-react'

import events from '../../data/eventdata'

function EventDetails() {
  const { id } = useParams()

  const event = events.find((item) => item.id === Number(id))

  if (!event) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#10131C] text-white">
        <h1 className="text-3xl font-bold">Event Not Found</h1>

        <Link
          to="/events"
          className="mt-5 text-violet-400 hover:text-violet-300"
        >
          Back to Events
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#10131C] px-6 py-12 text-white">
      <div className="mx-auto max-w-7xl">

        <Link
          to="/events"
          className="mb-8 flex items-center gap-2 text-gray-400 hover:text-white"
        >
          <ArrowLeft size={18} />
          Back to Events
        </Link>

        {/* Event Banner */}
        <div className="h-72 overflow-hidden rounded-2xl md:h-96">
          <img
            src={event.image}
            alt={event.title}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Event Information */}
        <div className="mt-10 grid gap-12 lg:grid-cols-3">

          <div className="lg:col-span-2">

            <span className="rounded-full bg-violet-500/20 px-4 py-2 text-sm text-violet-300">
              {event.category}
            </span>

            <h1 className="mt-6 text-4xl font-extrabold md:text-5xl">
              {event.title}
            </h1>

            <p className="mt-6 leading-8 text-gray-400">
              {event.description}
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">

              <div className="flex items-center gap-4">
                <CalendarDays className="text-violet-400" size={28} />
                <div>
                  <p className="font-semibold">Date</p>
                  <p className="text-sm text-gray-400">{event.date}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Clock className="text-violet-400" size={28} />
                <div>
                  <p className="font-semibold">Time</p>
                  <p className="text-sm text-gray-400">{event.time}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <MapPin className="text-violet-400" size={28} />
                <div>
                  <p className="font-semibold">Location</p>
                  <p className="text-sm text-gray-400">{event.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <User className="text-violet-400" size={28} />
                <div>
                  <p className="font-semibold">Organizer</p>
                  <p className="text-sm text-gray-400">{event.organizer}</p>
                </div>
              </div>

            </div>
          </div>

          {/* Ticket Card */}
          <div className="h-fit rounded-2xl border border-white/10 bg-[#1B2232] p-7">

            <p className="text-gray-400">Starting from</p>

            <h2 className="mt-2 text-4xl font-extrabold">
              ₹{event.price}
            </h2>

            <p className="mt-2 text-sm text-gray-400">
              Per person
            </p>

           <Link
               to={`/events/${event.id}/book`}
               className="mt-8 block w-full rounded-xl bg-violet-500 py-4 text-center font-bold transition hover:bg-violet-600"
>
                Book Tickets
            </Link>

            <p className="mt-4 text-center text-xs text-gray-500">
              Secure booking experience
            </p>

          </div>

        </div>
      </div>
    </div>
  )
}

export default EventDetails
