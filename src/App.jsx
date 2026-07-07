import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Categories from "./components/Categories"
import Products from "./components/Products"
import About from "./components/About"
import InstagramGallery from "./components/InstagramGallery"
import Footer from "./components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-cream font-tajawal">
      <Navbar />
      <Hero />
      <Categories />
      <Products />
      <About />
      <InstagramGallery />
      <Footer />
    </div>
  )
}
