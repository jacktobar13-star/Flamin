import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Menu from './components/Menu'
import About from './components/About'
import Location from './components/Location'
import Reviews from './components/Reviews'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="bg-coal text-cream">
      <Navbar />
      <Hero />
      <Menu />
      <About />
      <Location />
      <Reviews />
      <Contact />
      <Footer />
    </div>
  )
}
