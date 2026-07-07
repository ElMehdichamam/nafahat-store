import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const WA_NUMBER = "212XXXXXXXXX"
const INSTA_HANDLE = "nafahat_alkotob1"

export default function Footer() {
  const sectionRef = useRef(null)
  const contentRef = useRef(null)

  useGSAP(() => {
    gsap.from(contentRef.current, {
      y: 40,
      opacity: 0,
      duration: 0.6,
      ease: "power2.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 85%",
        once: true,
      },
    })
  }, [])

  return (
    <footer
      id="footer"
      ref={sectionRef}
      className="bg-deep-green-dark text-cream/80"
    >
      <div ref={contentRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">📚</span>
              <span className="font-cairo font-bold text-xl text-cream">
                نفحات الكتب
              </span>
            </div>
            <p className="font-tajawal text-sm text-cream/60 leading-relaxed">
              متجر إسلامي متخصص في بيع المصاحف والمتون والبوكسات والقرطاسية.
              نوفر لكم أفضل المنتجات بأفضل الأسعار.
            </p>
          </div>

          <div>
            <h4 className="font-cairo font-bold text-cream mb-4">روابط سريعة</h4>
            <ul className="space-y-2 font-tajawal text-sm">
              {[
                { label: "الرئيسية", href: "#hero" },
                { label: "الأقسام", href: "#categories" },
                { label: "المنتجات", href: "#products" },
                { label: "عن المتجر", href: "#about" },
                { label: "معرض الصور", href: "#gallery" },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-cream transition-colors duration-200">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-cairo font-bold text-cream mb-4">معلومات الاتصال</h4>
            <ul className="space-y-3 font-tajawal text-sm">
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-gold-soft shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a
                  href={`https://wa.me/${WA_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cream transition-colors"
                >
                  {WA_NUMBER}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-gold-soft shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                <a
                  href={`https://instagram.com/${INSTA_HANDLE}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cream transition-colors"
                >
                  @{INSTA_HANDLE}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-gold-soft shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>المدينة</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-cairo font-bold text-cream mb-4">تواصل معنا</h4>
            <form
              className="space-y-3"
              onSubmit={(e) => {
                e.preventDefault()
                const form = e.target
                const name = form.name.value
                const message = form.message.value
                if (!name || !message) return
                const text = encodeURIComponent(`السلام عليكم، أنا ${name}، ${message}`)
                window.open(`https://wa.me/${WA_NUMBER}?text=${text}`, "_blank")
              }}
            >
              <input
                type="text"
                name="name"
                placeholder="الاسم"
                className="w-full px-4 py-2.5 rounded-lg bg-cream/10 border border-cream/20 text-cream placeholder-cream/40 text-sm font-tajawal focus:outline-none focus:border-gold-soft transition-colors"
                required
              />
              <textarea
                name="message"
                rows={3}
                placeholder="رسالتك..."
                className="w-full px-4 py-2.5 rounded-lg bg-cream/10 border border-cream/20 text-cream placeholder-cream/40 text-sm font-tajawal focus:outline-none focus:border-gold-soft transition-colors resize-none"
                required
              />
              <button
                type="submit"
                className="w-full bg-maroon hover:bg-maroon-light text-white px-4 py-2.5 rounded-lg font-tajawal font-bold text-sm transition-all duration-200 active:scale-95"
              >
                إرسال عبر واتساب
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-cream/10 text-center">
          <p className="font-tajawal text-xs text-cream/40">
            © {new Date().getFullYear()} نفحات الكتب. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  )
}
