
import {
  Music,
  Laptop,
  BriefcaseBusiness,
  Trophy,
  Palette,
  Utensils,
  ArrowUpRight,
} from 'lucide-react'

const categories = [
  { name: 'Music', count: '120+ Events', icon: Music },
  { name: 'Technology', count: '85+ Events', icon: Laptop },
  { name: 'Business', count: '60+ Events', icon: BriefcaseBusiness },
  { name: 'Sports', count: '95+ Events', icon: Trophy },
  { name: 'Art & Culture', count: '45+ Events', icon: Palette },
  { name: 'Food & Drinks', count: '70+ Events', icon: Utensils },
]

function Categories() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10">
          <p className="mb-3 font-semibold text-violet-400">
            FIND YOUR INTEREST
          </p>

          <h2 className="text-4xl font-extrabold text-white">
            Explore Categories
          </h2>

          <p className="mt-3 text-gray-400">
            Discover events that match your passion.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => {
            const Icon = category.icon

            return (
              <div
                key={category.name}
                className="group rounded-2xl border border-white/10 bg-[#1B2232] p-6 transition duration-300 hover:-translate-y-2 hover:border-violet-400/50 hover:bg-violet-500/10"
              >
                <div className="mb-6 flex items-center justify-between">
                  <Icon
                    size={32}
                    className="text-violet-400 transition group-hover:scale-110"
                  />

                  <ArrowUpRight
                    size={19}
                    className="text-gray-500 group-hover:text-violet-400"
                  />
                </div>

                <h3 className="font-bold text-white">
                  {category.name}
                </h3>

                <p className="mt-2 text-xs text-gray-400">
                  {category.count}
                </p>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default Categories
