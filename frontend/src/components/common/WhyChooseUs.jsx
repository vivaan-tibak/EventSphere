
import {
  Ticket,
  ShieldCheck,
  Search,
  Smartphone,
} from 'lucide-react'

const features = [
  {
    title: 'Easy Ticket Booking',
    description:
      'Book tickets for your favourite events in just a few clicks.',
    icon: Ticket,
  },
  {
    title: 'Secure Payments',
    description:
      'Enjoy safe and reliable payment experiences every time.',
    icon: ShieldCheck,
  },
  {
    title: 'Discover Amazing Events',
    description:
      'Explore exciting experiences happening around you.',
    icon: Search,
  },
  {
    title: 'Digital Tickets',
    description:
      'Access your tickets anytime without carrying paper copies.',
    icon: Smartphone,
  },
]

function WhyChooseUs() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12 text-center">
          <p className="mb-3 font-semibold text-violet-400">
            THE EVENTSPHERE ADVANTAGE
          </p>

          <h2 className="text-4xl font-extrabold text-white">
            Why Choose EventSphere?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-400">
            Everything you need to discover, book and enjoy
            unforgettable experiences.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon

            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-white/10 bg-[#1B2232] p-7 transition duration-300 hover:-translate-y-2 hover:border-violet-400/40"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-violet-500/15">
                  <Icon size={28} className="text-violet-400" />
                </div>

                <h3 className="text-lg font-bold text-white">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-400">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default WhyChooseUs
