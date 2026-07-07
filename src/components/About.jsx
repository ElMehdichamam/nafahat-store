import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const sectionRef = useRef(null)
  const contentRef = useRef(null)

  useGSAP(() => {
    gsap.from(contentRef.current, {
      y: 50,
      opacity: 0,
      duration: 0.7,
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
      id="about"
      ref={sectionRef}
      className="py-16 sm:py-20 bg-deep-green"
    >
      <div ref={contentRef} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-cairo font-bold text-3xl sm:text-4xl text-cream mb-6">
          عن نفحات الكتب
        </h2>

        <div className="w-16 h-1 bg-gold-soft mx-auto mb-8 rounded-full" />

        <div className="space-y-5 text-right">
          <p className="font-tajawal text-lg text-cream/90 leading-relaxed">
            نفحات الكتب هو متجر إسلامي متخصص، نقدم مجموعة مختارة بعناية من المصاحف
            والكتب والمتون العلمية، بالإضافة إلى البوكسات والقرطاسية ذات الجودة العالية.
          </p>
          <p className="font-tajawal text-lg text-cream/90 leading-relaxed">
            نحرص على توفير منتجات أصلية بأسعار مناسبة، مع خدمة توصيل سريعة إلى جميع
            المدن. نسعى دائماً لنشر الثقافة الإسلامية وتسهيل الوصول إلى العلوم الشرعية
            بأفضل صورة ممكنة.
          </p>
          <p className="font-tajawal text-lg text-cream/90 leading-relaxed">
            تابعونا على إنستغرام للاطلاع على أحدث المنتجات والعروض الحصرية.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-4 justify-center">
          <a
            href={`https://instagram.com/nafahat_alkotob1`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-cream text-deep-green hover:bg-cream-dark px-6 py-3 rounded-xl font-tajawal font-bold transition-all duration-200"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
            @nafahat_alkotob1
          </a>
        </div>
      </div>
    </section>
  )
}
