
import Navbar from '../../components/layout/Navbar'
import Hero from '../../components/layout/Hero'
import Footer from '../../components/layout/Footer'
import FeaturedEvents from '../../components/events/FeaturedEvents'
import Categories from '../../components/events/Categories'
import WhyChooseUs from '../../components/common/WhyChooseUs'
import Testimonials from '../../components/common/Testimonials'

function Home() {
  return (
    <div className="min-h-screen bg-[#10131C]">
      <Navbar />
      <Hero />
      <Categories />
      <FeaturedEvents />
      <WhyChooseUs />
      <Testimonials />
      <Footer />
    </div>
  )
}

export default Home
