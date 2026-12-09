
import { Link, useLocation } from 'react-router-dom'
import {
  CheckCircle,
  CalendarDays,
  MapPin,
  Ticket,
  User,
  Mail,
  ArrowRight,
} from 'lucide-react'

function BookingConfirmation() {
  const location = useLocation()
  const booking = location.state?.booking

  // Handle users opening this page without booking details
  if (!booking) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#10131C] px-6 text-center text-white">
        <h1 className="text-3xl font-bold">No Booking Found</h1>
        <p className="mt-3 text-gray-400">
          Please select an event and start your booking.
        </p>
        <Link
          to="/events"
          className="mt-6 rounded-xl bg-violet-500 px-6 py-3 font-semibold hover:bg-violet-600"
        >
          Explore Events
        </Link>
      </div>
    )
  }

  const { event, name, email, quantity, totalPrice, reference } = booking

  return (
    <div className="min-h-screen bg-[#10131C] px-6 py-16 text-white">
      <div className="mx-auto max-w-3xl">

        {/* Success Message */}
        <div className="text-center">
          <CheckCircle
            size={72}
            className="mx-auto text-emerald-400"
          />

          <h1 className="mt-6 text-3xl font-extrabold md:text-4xl">
            Booking <span className="text-emerald-400">Confirmed!</span>
          </h1>

          <p className="mt-3 text-gray-400">
            Your booking details are ready. Thank you for choosing EventSphere!
          </p>
        </div>

        {/* Confirmation Card */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-[#1B2232]">

          <div className="border-b border-white/10 p-6 text-center">
            <p className="text-sm text-gray-400">Booking Reference</p>
            <h2 className="mt-2 text-2xl font-bold tracking-wider text-violet-400">
              {reference}
            </h2>
            <p className="mt-2 text-xs text-gray-500">
              Demo reference — booking is not saved to a database yet.
            </p>
          </div>

          {/* Event Details */}
          <div className="p-6">
            <img
              src={event.image}
              alt={event.title}
              className="h-52 w-full rounded-xl object-cover"
            />

            <span className="mt-6 inline-block rounded-full bg-violet-500/20 px-3 py-1 text-xs text-violet-300">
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
          </div>

          {/* Attendee Details */}
          <div className="border-t border-white/10 p-6">
            <h3 className="text-lg font-bold">Attendee Information</h3>

            <div className="mt-5 space-y-4 text-sm">
              <div className="flex items-center gap-3 text-gray-300">
                <User size={18} className="text-violet-400" />
                {name}
              </div>

              <div className="flex items-center gap-3 text-gray-300">
                <Mail size={18} className="text-violet-400" />
                {email}
              </div>

              <div className="flex items-center gap-3 text-gray-300">
                <Ticket size={18} className="text-violet-400" />
                {quantity} Ticket(s)
              </div>
            </div>
          </div>

          {/* Price Summary */}
          <div className="border-t border-white/10 bg-[#10131C]/50 p-6">
            <div className="flex justify-between text-gray-400">
              <span>Price per ticket</span>
              <span>₹{event.price}</span>
            </div>

            <div className="mt-3 flex justify-between text-gray-400">
              <span>Quantity</span>
              <span>{quantity}</span>
            </div>

            <div className="mt-5 flex justify-between border-t border-white/10 pt-5">
              <span className="text-lg font-semibold">Total Amount</span>
              <span className="text-2xl font-extrabold text-emerald-400">
                ₹{totalPrice}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <Link
          to="/events"
          className="mt-8 flex items-center justify-center gap-2 rounded-xl bg-violet-500 py-4 font-bold transition hover:bg-violet-600"
        >
          Explore More Events
          <ArrowRight size={18} />
        </Link>

      </div>
    </div>
  )
}

export default BookingConfirmation
