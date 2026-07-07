import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const INSTA_HANDLE = "nafahat_alkotob1"

const galleryImages = [
  { id: 1, label: "مصحف المدينة المنورة" },
  { id: 2, label: "Pack الهدية الفاخر" },
  { id: 3, label: "مجموعة المتون" },
  { id: 4, label: "سبحة زمزم" },
  { id: 5, label: "مصحف التجويد الملون" },
  { id: 6, label: "Pack طالب العلم" },
]

export default function InstagramGallery() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const imagesRef = useRef([])

  useGSAP(() => {
    gsap.from(headingRef.current, {
      y: 40,
      opacity: 0,
      duration: 0.5,
      ease: "power2.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        once: true,
      },
    })
    gsap.from(imagesRef.current.filter(Boolean), {
      y: 40,
      opacity: 0,
      duration: 0.5,
      stagger: 0.1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
        once: true,
      },
    })
  }, [])

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="py-16 sm:py-20 bg-cream"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headingRef} className="text-center mb-12">
          <h2 className="font-cairo font-bold text-3xl sm:text-4xl text-deep-green mb-3">
            معرض الصور
          </h2>
          <p className="font-tajawal text-gray-500 max-w-xl mx-auto">
            تابعونا على إنستغرام للمزيد من الصور والعروض{" "}
            <a
              href={`https://instagram.com/${INSTA_HANDLE}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-maroon hover:underline font-medium"
            >
              @{INSTA_HANDLE}
            </a>
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {galleryImages.map((item, index) => (
            <a
              key={item.id}
              href={`https://instagram.com/${INSTA_HANDLE}`}
              target="_blank"
              rel="noopener noreferrer"
              ref={(el) => { imagesRef.current[index] = el }}
              className="group relative aspect-square overflow-hidden rounded-xl bg-cream-dark shadow-sm"
            >
              <div className="w-full h-full bg-gradient-to-br from-deep-green/20 to-maroon/20 flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
                <span className="text-5xl sm:text-6xl opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                  📸
                </span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                <span className="font-tajawal text-white text-sm font-medium">
                  {item.label}
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="text-center mt-8">
          <a
            href={`https://instagram.com/${INSTA_HANDLE}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl font-tajawal font-bold transition-all duration-200 hover:shadow-lg active:scale-95"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
            تابعنا على إنستغرام
          </a>
        </div>
      </div>
    </section>
  )
}
