
import { ArrowRight, CalendarDays, MapPin } from 'lucide-react'

function Hero() {
  return (
    <section className="relative overflow-hidden px-6 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">

        {/* Left Content */}
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-400/10 px-4 py-2 text-sm text-violet-300">
            <CalendarDays size={16} />
            Discover experiences worth remembering
          </div>

          <h1 className="text-5xl font-extrabold leading-tight text-white md:text-7xl">
            Make Every
            <span className="block text-violet-400">Moment</span>
            Count.
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-gray-400">
            Discover amazing events, connect with people and create
            unforgettable memories. Your next experience starts here.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <button className="flex items-center gap-2 rounded-xl bg-violet-600 px-7 py-4 font-semibold text-white transition hover:bg-violet-700">
              Explore Events
              <ArrowRight size={20} />
            </button>

            <button className="rounded-xl border border-white/15 px-7 py-4 font-semibold text-white transition hover:bg-white/10">
              Host an Event
            </button>
          </div>

          <div className="mt-10 flex items-center gap-6 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <MapPin size={17} className="text-violet-400" />
              Events Near You
            </div>

            <div className="flex items-center gap-2">
              <CalendarDays size={17} className="text-violet-400" />
              Easy Booking
            </div>
          </div>
        </div>

        {/* Right Visual */}
        <div className="relative">
          <div className="absolute -inset-5 rounded-3xl bg-violet-600/20 blur-3xl" />

          <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-violet-600/40 via-[#24213d] to-[#10131C] p-8">
            <div className="text-center">
              <CalendarDays
                size={90}
                className="mx-auto text-violet-300"
              />
              <h2 className="mt-6 text-3xl font-bold text-white">
                Something Amazing
              </h2>
              <p className="mt-3 text-gray-300">
                Is waiting for you.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero
