
import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Ticket, Minus, Plus, CalendarDays, MapPin } from 'lucide-react'

import events from '../../data/eventdata'

function Booking() {
  const { id } = useParams()
  const navigate = useNavigate()

  const event = events.find((item) => item.id === Number(id))

  const [quantity, setQuantity] = useState(1)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  if (!event) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#10131C] text-white">
        <h1 className="text-3xl font-bold">Event Not Found</h1>
        <Link to="/events" className="mt-5 text-violet-400">
          Back to Events
        </Link>
      </div>
    )
  }

  const totalPrice = event.price * quantity

  const handleBooking = (e) => {
  e.preventDefault()

  if (!name.trim() || !email.trim()) {
    alert('Please enter your name and email.')
    return
  }

  const booking = {
    event,
    name,
    email,
    quantity,
    totalPrice,
    reference: `ES-${Date.now()}`,
  }

  navigate('/booking-confirmation', {
    state: { booking },
  })
}

  return (
    <div className="min-h-screen bg-[#10131C] px-6 py-12 text-white">
      <div className="mx-auto max-w-5xl">

        <Link
          to={`/events/${event.id}`}
          className="mb-8 flex items-center gap-2 text-gray-400 hover:text-white"
        >
          <ArrowLeft size={18} />
          Back to Event
        </Link>

        <h1 className="text-4xl font-extrabold">
          Book Your <span className="text-violet-400">Tickets</span>
        </h1>

        <p className="mt-3 text-gray-400">
          Complete your details to continue with your booking.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">

          {/* Event Information */}
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#1B2232]">
            <img
              src={event.image}
              alt={event.title}
              className="h-56 w-full object-cover"
            />

            <div className="p-6">
              <span className="rounded-full bg-violet-500/20 px-3 py-1 text-xs text-violet-300">
                {event.category}
              </span>

              <h2 className="mt-4 text-2xl font-bold">
                {event.title}
              </h2>

              <div className="mt-5 space-y-4 text-sm text-gray-400">
                <div className="flex items-center gap-3">
                  <CalendarDays size={18} className="text-violet-400" />
                  {event.date} · {event.time}
                </div>

                <div className="flex items-center gap-3">
                  <MapPin size={18} className="text-violet-400" />
                  {event.location}
                </div>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="text-sm text-gray-400">Price per ticket</p>
                <p className="mt-1 text-3xl font-extrabold">
                  ₹{event.price}
                </p>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <form
            onSubmit={handleBooking}
            className="rounded-2xl border border-white/10 bg-[#1B2232] p-7"
          >
            <h2 className="text-2xl font-bold">Booking Details</h2>

            {/* Ticket Quantity */}
            <div className="mt-8">
              <label className="text-sm font-semibold">
                Number of Tickets
              </label>

              <div className="mt-3 flex items-center gap-5">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="rounded-lg border border-white/10 p-3 hover:bg-white/10"
                  aria-label="Decrease ticket quantity"
                >
                  <Minus size={18} />
                </button>

                <span className="text-xl font-bold">{quantity}</span>

                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  className="rounded-lg border border-white/10 p-3 hover:bg-white/10"
                  aria-label="Increase ticket quantity"
                >
                  <Plus size={18} />
                </button>

                <span className="text-xs text-gray-500">
                  Maximum 10 tickets
                </span>
              </div>
            </div>

            {/* Attendee Name */}
            <div className="mt-8">
              <label className="text-sm font-semibold">
                Full Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                required
                className="mt-3 w-full rounded-xl border border-white/10 bg-[#10131C] px-4 py-3 text-white outline-none focus:border-violet-500"
              />
            </div>

            {/* Email */}
            <div className="mt-6">
              <label className="text-sm font-semibold">
                Email Address
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="mt-3 w-full rounded-xl border border-white/10 bg-[#10131C] px-4 py-3 text-white outline-none focus:border-violet-500"
              />
            </div>

            {/* Price Summary */}
            <div className="mt-8 rounded-xl border border-white/10 bg-[#10131C] p-5">
              <div className="flex justify-between text-sm text-gray-400">
                <span>Ticket Price × {quantity}</span>
                <span>₹{totalPrice}</span>
              </div>

              <div className="mt-4 flex justify-between border-t border-white/10 pt-4">
                <span className="font-semibold">Total Amount</span>
                <span className="text-2xl font-extrabold text-violet-400">
                  ₹{totalPrice}
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-500 py-4 font-bold transition hover:bg-violet-600"
            >
              <Ticket size={19} />
              Continue Booking
            </button>

            <p className="mt-4 text-center text-xs text-gray-500">
              Payment integration will be added in a later step.
            </p>
          </form>

        </div>
      </div>
    </div>
  )
}

export default Booking
