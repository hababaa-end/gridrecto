import { MotionConfig } from 'framer-motion'
import BookingModal from './components/booking/BookingModal'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import FinalCta from './components/sections/FinalCta'
import Hero from './components/sections/Hero'
import Marquee from './components/sections/Marquee'
import Pricing from './components/sections/Pricing'
import Process from './components/sections/Process'
import SelectedWork from './components/sections/SelectedWork'
import Services from './components/sections/Services'
import Testimonials from './components/sections/Testimonials'
import { BookingProvider } from './context/BookingContext'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BookingProvider>
        <div className="relative min-h-screen bg-ink text-fg">
          <div
            aria-hidden="true"
            className="bg-grain pointer-events-none fixed inset-0 z-30 opacity-[0.025]"
          />
          <Navbar />
          <main className="relative z-10">
            <Hero />
            <Marquee />
            <SelectedWork />
            <Services />
            <Process />
            <Testimonials />
            <Pricing />
            <FinalCta />
          </main>
          <Footer />
          <BookingModal />
        </div>
      </BookingProvider>
    </MotionConfig>
  )
}
