import { useState, useRef } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"

const WA_NUMBER = "212XXXXXXXXX"
const INSTA_HANDLE = "nafahat_alkotob1"

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navRef = useRef(null)
  const linksRef = useRef([])

  useGSAP(() => {
    gsap.from(navRef.current, { y: -80, opacity: 0, duration: 0.5, ease: "power3.out" })
    gsap.from(linksRef.current, {
      y: -20,
      opacity: 0,
      duration: 0.4,
      stagger: 0.1,
      ease: "power2.out",
      delay: 0.3,
    })
  }, [])

  const handleNavClick = () => {
    setMenuOpen(false)
  }

  const navLinks = [
    { label: "الرئيسية", href: "#hero" },
    { label: "الأقسام", href: "#categories" },
    { label: "المنتجات", href: "#products" },
    { label: "عن المتجر", href: "#about" },
    { label: "معرض الصور", href: "#gallery" },
    { label: "اتصل بنا", href: "#footer" },
  ]

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-cream-dark shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <span className="text-2xl">📚</span>
            <span className="font-cairo font-bold text-xl text-deep-green">
              نفحات الكتب
            </span>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <div className="flex gap-6" ref={(el) => { if (el) linksRef.current = el.children }}>
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-tajawal text-sm text-gray-700 hover:text-deep-green transition-colors duration-200 font-medium"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3 mr-4 pr-4 border-r border-cream-dark">
              <a
                href={`https://wa.me/${WA_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-deep-green hover:bg-deep-green-light text-white px-4 py-2 rounded-lg text-sm font-tajawal font-medium transition-all duration-200"
              >
                واتساب
              </a>
              <a
                href={`https://instagram.com/${INSTA_HANDLE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-maroon transition-colors duration-200"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>

          <button
            className="md:hidden p-2 rounded-lg hover:bg-cream-dark transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="القائمة"
          >
            <svg className="w-6 h-6 text-deep-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-cream border-b border-cream-dark shadow-lg">
          <div className="px-4 py-3 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="block font-tajawal text-gray-700 py-2 hover:text-deep-green transition-colors font-medium"
              >
                {link.label}
              </a>
            ))}
            <hr className="border-cream-dark my-2" />
            <a
              href={`https://wa.me/${WA_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleNavClick}
              className="block bg-deep-green hover:bg-deep-green-light text-white px-4 py-2 rounded-lg text-center font-tajawal font-medium transition-colors"
            >
              واتساب
            </a>
            <a
              href={`https://instagram.com/${INSTA_HANDLE}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleNavClick}
              className="block text-center text-gray-600 hover:text-maroon py-1 font-tajawal transition-colors"
            >
              @{INSTA_HANDLE}
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
