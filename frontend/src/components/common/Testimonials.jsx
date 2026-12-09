
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Aarav Sharma',
    role: 'Music Festival Attendee',
    review:
      'Booking tickets through EventSphere was incredibly easy. I discovered an amazing music festival and had a fantastic experience!',
    rating: 5,
    initials: 'AS',
  },
  {
    name: 'Priya Patel',
    role: 'Technology Event Attendee',
    review:
      'I love how simple it is to discover events. The booking process was smooth, and having digital tickets made everything convenient.',
    rating: 5,
    initials: 'PP',
  },
  {
    name: 'Rohan Mehta',
    role: 'Event Organizer',
    review:
      'EventSphere makes managing events so much easier. The platform gives organizers a simple way to connect with their audience.',
    rating: 5,
    initials: 'RM',
  },
]

function Testimonials() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12 text-center">
          <p className="mb-3 font-semibold text-violet-400">
            REAL EXPERIENCES
          </p>

          <h2 className="text-4xl font-extrabold text-white">
            What People Say About Us
          </h2>

          <p className="mt-4 text-gray-400">
            Experiences that make every moment memorable.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="rounded-2xl border border-white/10 bg-[#1B2232] p-7 transition duration-300 hover:-translate-y-2 hover:border-violet-400/40"
            >
              <Quote size={32} className="mb-5 text-violet-400" />

              <div className="mb-5 flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, index) => (
                  <Star
                    key={index}
                    size={17}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              <p className="min-h-28 leading-7 text-gray-300">
                "{testimonial.review}"
              </p>

              <div className="mt-7 flex items-center gap-4 border-t border-white/10 pt-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-violet-500/20 font-bold text-violet-300">
                  {testimonial.initials}
                </div>

                <div>
                  <h3 className="font-bold text-white">
                    {testimonial.name}
                  </h3>

                  <p className="mt-1 text-xs text-gray-400">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Testimonials
