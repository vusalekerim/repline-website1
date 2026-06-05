import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ArrowRight } from 'lucide-react'
import boyBg from '../../boy.png'

export default function Hero() {
  const sectionRef = useRef(null)
  const headRef = useRef(null)
  const dramaRef = useRef(null)
  const subRef = useRef(null)
  const ctaRef = useRef(null)
  const scrollRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.8 })

      tl.from(headRef.current, {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      })
        .from(dramaRef.current, {
          y: 40,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
        }, '-=0.7')
        .from(subRef.current, {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
        }, '-=0.6')
        .from(ctaRef.current, {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
        }, '-=0.5')
        .from(scrollRef.current, {
          opacity: 0,
          duration: 0.6,
          ease: 'power2.inOut',
        }, '-=0.3')
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100dvh] flex items-end overflow-hidden"
    >
      {/* Background image + overlay */}
      <div
        className="absolute inset-0 bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(15, 23, 42, 0.80) 35%, rgba(44, 164, 142, 0.15) 100%), url('${boyBg}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Content — bottom-left */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pb-20 md:pb-28">
        <div className="max-w-3xl">
          {/* Label */}
          <div className="flex items-center gap-3 mb-8">
            <span className="font-mono-custom text-xs tracking-widest text-clay uppercase">
              Azərbaycan · AI Eşləşmə
            </span>
            <span className="w-8 h-px bg-clay" />
          </div>

          {/* Headline */}
          <h1 className="mb-2">
            <span
              ref={headRef}
              className="block font-outfit font-bold text-5xl md:text-7xl lg:text-8xl text-cream/90 leading-none tracking-tight"
            >
              Doğru müəllim
            </span>
            <span
              ref={dramaRef}
              className="block font-drama italic text-7xl md:text-9xl lg:text-[10rem] text-clay leading-none"
            >
              tapılır.
            </span>
          </h1>

          {/* Sub-copy */}
          <p
            ref={subRef}
            className="mt-6 font-sans text-base md:text-lg text-cream/60 max-w-xl leading-relaxed"
          >
            Sənin öyrənmə üsuluna, vaxtına və hədəfinə uyğun repetitor.
            5 sualı cavabla — 2–3 uyğun müəllim sənə çatır.
          </p>

          {/* CTA group */}
          <div ref={ctaRef} className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#features"
              className="btn-magnetic inline-flex items-center gap-3 bg-clay text-cream font-semibold text-sm px-8 py-4 rounded-full group"
            >
              <span className="btn-slide bg-moss rounded-full" />
              <span className="relative z-10">Müəlliminlə tanış ol</span>
              <ArrowRight className="relative z-10 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#protocol"
              className="link-lift font-sans text-sm font-medium text-cream/50 hover:text-cream/80"
            >
              Necə işləyir?
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollRef}
        className="absolute bottom-8 right-8 md:right-12 z-10 flex flex-col items-center gap-2"
      >
        <span className="font-mono-custom text-[10px] tracking-widest text-cream/30 uppercase rotate-90 origin-center translate-y-4">
          scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-transparent to-cream/30" />
      </div>
    </section>
  )
}
