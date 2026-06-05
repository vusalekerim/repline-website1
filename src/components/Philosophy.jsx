import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import philosophyBg from '../../123.jpg'

gsap.registerPlugin(ScrollTrigger)

const neutralWords = 'Əksər platformalar'.split(' ')
const neutralEnd = 'yalnız qiymətə baxır.'.split(' ')
const boldStart = 'Biz isə'.split(' ')
const boldAccent = 'öyrənmə'.split(' ')
const boldEnd = 'üsuluna baxırıq.'.split(' ')

export default function Philosophy() {
  const sectionRef = useRef(null)
  const wordsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(wordsRef.current.filter(Boolean), {
        y: 24,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.045,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 65%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  let idx = 0
  const word = (text, extraClass = '') => (
    <span
      key={`${text}-${idx}`}
      ref={el => { wordsRef.current[idx++] = el }}
      className={`inline-block mr-[0.25em] ${extraClass}`}
    >
      {text}
    </span>
  )

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-charcoal section-pad px-6 md:px-12">
      {/* Parallax texture */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: `url('${philosophyBg}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/30 via-transparent to-charcoal/60" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Label */}
        <div className="flex items-center gap-3 mb-12">
          <span className="w-8 h-px bg-clay" />
          <span className="font-mono-custom text-xs tracking-widest text-clay uppercase">Bizim fəlsəfəmiz</span>
        </div>

        {/* Neutral statement */}
        <p className="font-outfit font-medium text-xl md:text-2xl text-cream/40 mb-6 leading-relaxed">
          {neutralWords.map(w => word(w))}
          {neutralEnd.map(w => word(w))}
        </p>

        {/* Bold statement */}
        <div className="font-outfit font-bold text-4xl md:text-6xl lg:text-7xl leading-tight text-cream">
          <div>
            {boldStart.map(w => word(w, 'text-cream/80'))}
            {boldAccent.map(w => word(w, 'text-clay font-drama italic'))}
          </div>
          <div>
            {boldEnd.map(w => word(w, 'text-cream/80'))}
          </div>
        </div>

        {/* Supporting stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-cream/10 pt-12">
          {[
            { num: '2 dəq', label: 'Orta eşləşmə müddəti' },
            { num: '94%', label: 'Şagird məmnuniyyəti' },
            { num: '3 addım', label: 'Müəllimə qoşulmaq üçün' },
            { num: '₼19', label: 'Başlanğıc qiymət / ay' },
          ].map(s => (
            <div key={s.label}>
              <div className="font-drama italic text-4xl md:text-5xl text-clay mb-2">{s.num}</div>
              <div className="font-sans text-sm text-cream/40 leading-snug">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
