import { useRef, useEffect } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"

const WA_NUMBER = "212XXXXXXXXX"

const categoryLabels = {
  quran: "المصاحف",
  mutun: "المتون",
  packs: "Packs",
  papeterie: "Papeterie",
}

export default function ProductDetail({ product, onClose }) {
  const overlayRef = useRef(null)
  const modalRef = useRef(null)
  const contentRef = useRef(null)

  useGSAP(() => {
    gsap.fromTo(
      overlayRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.3, ease: "power2.out" }
    )
    gsap.fromTo(
      modalRef.current,
      { scale: 0.85, opacity: 0, y: 40 },
      { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.7)" }
    )
    gsap.fromTo(
      contentRef.current?.children,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.4, stagger: 0.07, ease: "power2.out", delay: 0.2 }
    )
  }, [product])

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose()
    }
    document.addEventListener("keydown", handleKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", handleKey)
      document.body.style.overflow = ""
    }
  }, [onClose])

  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose()
  }

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
    >
      <div
        ref={modalRef}
        className="relative bg-cream rounded-3xl overflow-hidden max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
      >
        <button
          onClick={onClose}
          className="absolute top-4 left-4 z-10 w-10 h-10 rounded-full bg-white/90 hover:bg-white shadow-md flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95"
          aria-label="إغلاق"
        >
          <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="sm:flex">
          <div className="sm:w-1/2 bg-gradient-to-br from-deep-green/5 to-maroon/5 flex items-center justify-center p-6 sm:p-8">
            <img
              src={product.image}
              alt={product.name}
              className="w-full max-w-[280px] aspect-square object-contain drop-shadow-lg"
            />
          </div>

          <div ref={contentRef} className="sm:w-1/2 p-6 sm:p-8 space-y-4">
            <div className="space-y-2">
              <span className="inline-block text-xs font-tajawal text-gray-400 bg-cream-dark px-2.5 py-1 rounded-md">
                {categoryLabels[product.category]}
              </span>
              <h2 className="font-cairo font-bold text-2xl text-deep-green leading-tight">
                {product.name}
              </h2>
            </div>

            <p className="font-tajawal text-sm text-gray-600 leading-relaxed">
              {product.details}
            </p>

            <div>
              <h4 className="font-cairo font-bold text-sm text-deep-green mb-2">المميزات:</h4>
              <ul className="space-y-1.5">
                {product.features.map((feat, i) => (
                  <li key={i} className="flex items-center gap-2 font-tajawal text-sm text-gray-600">
                    <svg className="w-4 h-4 shrink-0 text-deep-green" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feat}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="font-cairo font-bold text-2xl text-maroon">
                {product.price}
              </span>
            </div>

            <a
              href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`السلام عليكم، أريد طلب "${product.name}" - ${product.price}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-deep-green hover:bg-deep-green-light text-white text-center px-6 py-3.5 rounded-xl font-cairo font-bold text-base transition-all duration-200 shadow-md hover:shadow-lg active:scale-[0.97]"
            >
              اطلب الآن عبر واتساب
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
