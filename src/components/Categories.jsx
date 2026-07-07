import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { categories } from "../data/products"

gsap.registerPlugin(ScrollTrigger)

export default function Categories() {
  const sectionRef = useRef(null)
  const cardsRef = useRef([])

  useGSAP(() => {
    const cards = cardsRef.current.filter(Boolean)
    gsap.to(cards, {
      y: 0,
      opacity: 1,
      duration: 0.6,
      stagger: 0.15,
      ease: "power2.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        once: true,
      },
    })
  }, [])

  return (
    <section
      id="categories"
      ref={sectionRef}
      className="py-16 sm:py-20 bg-cream"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-cairo font-bold text-3xl sm:text-4xl text-deep-green mb-3">
            أقسام المتجر
          </h2>
          <p className="font-tajawal text-gray-500 max-w-xl mx-auto">
            نوفر لكم تشكيلة واسعة من المنتجات الإسلامية المختارة بعناية
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, index) => (
            <a
              key={cat.id}
              href={`#products`}
              ref={(el) => { cardsRef.current[index] = el }}
              className="group bg-white rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 border border-transparent hover:border-cream-dark opacity-0 translate-y-16"
            >
              <div
                className={`w-16 h-16 rounded-xl flex items-center justify-center mb-5 text-3xl mx-auto transition-transform duration-300 group-hover:scale-110 ${
                  cat.color === "deep-green"
                    ? "bg-deep-green/10 text-deep-green"
                    : "bg-maroon/10 text-maroon"
                }`}
              >
                {cat.icon}
              </div>
              <h3 className="font-cairo font-bold text-xl text-deep-green text-center mb-2">
                {cat.name}
              </h3>
              <p className="font-tajawal text-sm text-gray-500 text-center leading-relaxed">
                {cat.description}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
