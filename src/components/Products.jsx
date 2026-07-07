import { useRef, useMemo, useState } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import products from "../data/products"
import ProductDetail from "./ProductDetail"

gsap.registerPlugin(ScrollTrigger)

const WA_NUMBER = "212XXXXXXXXX"

const categoryLabels = {
  quran: "المصاحف",
  mutun: "المتون",
  packs: "Packs",
  papeterie: "Papeterie",
  novels: "الروايات",
}

export default function Products() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const cardsRef = useRef({})
  const [activeCategory, setActiveCategory] = useState("all")
  const [selectedProduct, setSelectedProduct] = useState(null)

  const filteredProducts = useMemo(() => {
    if (activeCategory === "all") return products
    return products.filter((p) => p.category === activeCategory)
  }, [activeCategory])

  useGSAP(() => {
    const cards = Object.values(cardsRef.current).filter(Boolean)
    gsap.to(headingRef.current, {
      y: 0,
      opacity: 1,
      duration: 0.5,
      ease: "power2.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        once: true,
      },
    })
    gsap.to(cards, {
      y: 0,
      opacity: 1,
      duration: 0.5,
      stagger: 0.1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
        once: true,
      },
    })
  }, [activeCategory])

  const tabs = [
    { id: "all", label: "الكل" },
    { id: "quran", label: "المصاحف" },
    { id: "mutun", label: "المتون" },
    { id: "packs", label: "Packs" },
    { id: "papeterie", label: "Papeterie" },
    { id: "novels", label: "الروايات" },
  ]

  return (
    <>
      <section
        id="products"
        ref={sectionRef}
        className="py-16 sm:py-20 bg-cream"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={headingRef} className="text-center mb-10 opacity-0 translate-y-10">
            <h2 className="font-cairo font-bold text-3xl sm:text-4xl text-deep-green mb-3">
              منتجاتنا
            </h2>
            <p className="font-tajawal text-gray-500 max-w-xl mx-auto">
              تصفح تشكيلتنا المتنوعة من المنتجات الإسلامية
            </p>
          </div>

          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-5 py-2 font-tajawal text-sm font-medium transition-all duration-200 ${
                  activeCategory === tab.id
                    ? "bg-deep-green text-white shadow-md"
                    : "bg-white text-gray-600 hover:bg-cream-dark border border-cream-dark"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                ref={(el) => { cardsRef.current[product.id] = el }}
                className="bg-white rounded-none overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1.5 border border-cream-dark/20 group cursor-pointer opacity-0 translate-y-12"
                onClick={() => setSelectedProduct(product)}
              >
                <div className="aspect-square overflow-hidden bg-gradient-to-br from-deep-green to-deep-green-dark flex items-center justify-center p-6">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110 drop-shadow-lg"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 sm:p-5 bg-white">
                  <span className="inline-block text-xs font-tajawal text-deep-green bg-cream-dark px-2.5 py-1 rounded-sm mb-2.5">
                    {categoryLabels[product.category]}
                  </span>
                  <h3 className="font-cairo font-bold text-deep-green text-base sm:text-lg mb-2 leading-snug">
                    {product.name}
                  </h3>
                  <p className="font-tajawal text-sm text-gray-500 mb-3 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t border-cream-dark/40">
                    <span className="font-cairo font-bold text-lg text-deep-green">
                      {product.price}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        setSelectedProduct(product)
                      }}
                      className="bg-deep-green hover:bg-deep-green-light text-white px-4 py-2 rounded-lg text-sm font-tajawal font-medium transition-all duration-200 active:scale-95 shadow-sm hover:shadow-md"
                    >
                      اطلب الآن
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </>
  )
}
