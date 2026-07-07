import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"

const WA_NUMBER = "212XXXXXXXXX"

export default function Hero() {
  const containerRef = useRef(null)
  const logoRef = useRef(null)
  const headingRef = useRef(null)
  const subRef = useRef(null)
  const ctaRef = useRef(null)
  const statsRef = useRef(null)

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } })
    tl.from(logoRef.current, { scale: 0, opacity: 0, duration: 0.6 })
      .from(headingRef.current, { y: 40, opacity: 0, duration: 0.6 }, "-=0.3")
      .from(subRef.current, { y: 30, opacity: 0, duration: 0.5 }, "-=0.3")
      .from(ctaRef.current, { y: 20, opacity: 0, duration: 0.4, scale: 0.9 }, "-=0.2")
      .from(statsRef.current, { y: 20, opacity: 0, duration: 0.5 }, "-=0.1")
  }, [])

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-cream to-cream-dark pt-16"
    >
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute top-10 left-10 text-8xl">﷽</div>
        <div className="absolute bottom-10 right-10 text-6xl">﷽</div>
        <div className="absolute top-1/3 right-1/4 text-7xl">﷽</div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <div ref={logoRef} className="mb-6 inline-block">
          <div className="w-24 h-24 sm:w-28 sm:h-28 bg-deep-green rounded-2xl flex items-center justify-center shadow-lg mx-auto rotate-3 hover:rotate-0 transition-transform duration-300">
            <span className="text-5xl sm:text-6xl">📚</span>
          </div>
        </div>

        <h1
          ref={headingRef}
          className="font-cairo font-bold text-4xl sm:text-5xl md:text-6xl text-deep-green mb-4 leading-tight"
        >
          نفحات الكتب
        </h1>

        <p
          ref={subRef}
          className="font-tajawal text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed"
        >
          متجر إسلامي متخصص في بيع المصاحف والمتون العلمية والبوكسات المتنوعة والقرطاسية الفاخرة.
          نقدم لكم منتجات راقية بأسعار مناسبة، مع خدمة التوصيل إلى جميع المدن.
        </p>

        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("السلام عليكم، أود الاستفسار عن منتجاتكم")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-deep-green hover:bg-deep-green-light text-white px-8 py-4 rounded-xl text-lg font-tajawal font-bold transition-all duration-200 shadow-md hover:shadow-lg active:scale-95"
          >
            اطلب عبر واتساب
          </a>
          <a
            href="#categories"
            className="bg-white hover:bg-cream text-deep-green border-2 border-deep-green px-8 py-4 rounded-xl text-lg font-tajawal font-bold transition-all duration-200 shadow-sm hover:shadow-md active:scale-95"
          >
            تصفح الأقسام
          </a>
        </div>

        <div ref={statsRef} className="mt-12 flex flex-wrap gap-8 justify-center text-center">
          <div>
            <div className="font-cairo font-bold text-2xl text-deep-green">+500</div>
            <div className="font-tajawal text-sm text-gray-500">منتج متنوع</div>
          </div>
          <div className="w-px bg-cream-dark hidden sm:block" />
          <div>
            <div className="font-cairo font-bold text-2xl text-deep-green">+1000</div>
            <div className="font-tajawal text-sm text-gray-500">عميل سعيد</div>
          </div>
          <div className="w-px bg-cream-dark hidden sm:block" />
          <div>
            <div className="font-cairo font-bold text-2xl text-deep-green">جميع</div>
            <div className="font-tajawal text-sm text-gray-500">المدن المغربية</div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white/50 to-transparent" />
    </section>
  )
}
