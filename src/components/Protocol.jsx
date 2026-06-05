import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* ── SVG Animation 1: Rotating concentric circles ── */
function GeometricMotif() {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
      <g style={{ transformOrigin: '100px 100px', animation: 'spin-slow 12s linear infinite' }}>
        <circle cx="100" cy="100" r="80" stroke="#CC5833" strokeWidth="1" strokeDasharray="8 6" opacity="0.5" />
        <circle cx="100" cy="100" r="55" stroke="#CC5833" strokeWidth="1.5" opacity="0.4" />
        <circle cx="100" cy="100" r="30" stroke="#CC5833" strokeWidth="2" opacity="0.6" />
      </g>
      <g style={{ transformOrigin: '100px 100px', animation: 'spin-slow-rev 18s linear infinite' }}>
        <circle cx="100" cy="100" r="95" stroke="#2E4036" strokeWidth="1" strokeDasharray="4 8" opacity="0.3" />
        <circle cx="100" cy="100" r="68" stroke="#2E4036" strokeWidth="1" strokeDasharray="12 4" opacity="0.25" />
      </g>
      <circle cx="100" cy="100" r="8" fill="#CC5833" opacity="0.8" />
      <circle cx="100" cy="100" r="3" fill="#F2F0E9" />
      <style>{`
        @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes spin-slow-rev { from { transform: rotate(0deg); } to { transform: rotate(-360deg); } }
      `}</style>
    </svg>
  )
}

/* ── SVG Animation 2: Scanning laser line over dot grid ── */
function LaserScan() {
  const lineRef = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(lineRef.current, {
        x: 170,
        duration: 2.2,
        ease: 'power2.inOut',
        repeat: -1,
        yoyo: true,
      })
    })
    return () => ctx.revert()
  }, [])

  const dots = []
  for (let row = 0; row < 6; row++) {
    for (let col = 0; col < 9; col++) {
      dots.push({ cx: 16 + col * 20, cy: 20 + row * 28 })
    }
  }

  return (
    <svg viewBox="0 0 196 196" className="w-full h-full" overflow="visible">
      {dots.map((d, i) => (
        <circle key={i} cx={d.cx} cy={d.cy} r="2.5" fill="#2E4036" opacity="0.35" />
      ))}
      <g ref={lineRef}>
        <line x1="0" y1="0" x2="0" y2="196" stroke="#CC5833" strokeWidth="2" opacity="0.7" />
        <line x1="0" y1="0" x2="0" y2="196" stroke="#CC5833" strokeWidth="12" opacity="0.08" />
      </g>
    </svg>
  )
}

/* ── SVG Animation 3: EKG waveform ── */
function Waveform() {
  const pathRef = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!pathRef.current) return
      const length = pathRef.current.getTotalLength()
      gsap.set(pathRef.current, { strokeDasharray: length, strokeDashoffset: length })
      gsap.to(pathRef.current, {
        strokeDashoffset: 0,
        duration: 2.5,
        ease: 'power2.inOut',
        repeat: -1,
        repeatDelay: 0.8,
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <svg viewBox="0 0 200 100" className="w-full h-full">
      <path
        ref={pathRef}
        d="M0,50 L20,50 L28,50 L34,10 L42,90 L50,50 L58,50 L64,30 L68,70 L72,50 L80,50 L90,50 L96,20 L100,80 L104,50 L120,50 L130,50 L136,15 L142,85 L148,50 L160,50 L170,50 L178,35 L182,65 L186,50 L200,50"
        stroke="#CC5833"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M0,50 L20,50 L28,50 L34,10 L42,90 L50,50 L58,50 L64,30 L68,70 L72,50 L80,50 L90,50 L96,20 L100,80 L104,50 L120,50 L130,50 L136,15 L142,85 L148,50 L160,50 L170,50 L178,35 L182,65 L186,50 L200,50"
        stroke="#CC5833"
        strokeWidth="8"
        fill="none"
        opacity="0.08"
        strokeLinecap="round"
      />
    </svg>
  )
}

const steps = [
  {
    num: '01',
    title: 'Suallarını cavabla',
    desc: '5 sual — 2 dəqiqə. Öyrənmə üsulun, mövzun, vaxtın. Heç bir qeydiyyat tələb olunmur.',
    Visual: GeometricMotif,
    bg: 'bg-cream',
    textColor: 'text-charcoal',
    accentColor: 'text-clay',
  },
  {
    num: '02',
    title: 'Profilləri öyrən',
    desc: 'Sənə uyğun 2–3 müəllimin video tanıtımı, reytinqi və nailiyyətlərini gör.',
    Visual: LaserScan,
    bg: 'bg-moss',
    textColor: 'text-cream',
    accentColor: 'text-clay',
  },
  {
    num: '03',
    title: 'Müəlliminlə tanış ol',
    desc: 'Birbaşa mesaj yaz. Pulsuz ilk görüş planlaşdır. Dərs başlasın.',
    Visual: Waveform,
    bg: 'bg-charcoal',
    textColor: 'text-cream',
    accentColor: 'text-clay',
  },
]

export default function Protocol() {
  const sectionRef = useRef(null)
  const cardRefs = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardRefs.current.forEach((card, i) => {
        if (!card) return
        ScrollTrigger.create({
          trigger: card,
          start: 'top top',
          end: 'bottom top',
          pin: i < steps.length - 1,
          pinSpacing: false,
          onEnter: () => {
            if (i > 0 && cardRefs.current[i - 1]) {
              gsap.to(cardRefs.current[i - 1], {
                scale: 0.93,
                filter: 'blur(6px)',
                opacity: 0.45,
                duration: 0.5,
                ease: 'power2.inOut',
              })
            }
          },
          onLeaveBack: () => {
            if (i > 0 && cardRefs.current[i - 1]) {
              gsap.to(cardRefs.current[i - 1], {
                scale: 1,
                filter: 'blur(0px)',
                opacity: 1,
                duration: 0.5,
                ease: 'power2.inOut',
              })
            }
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="protocol" className="relative">
      {/* Section label */}
      <div className="bg-cream px-6 md:px-12 pt-20 pb-8 max-w-7xl mx-auto">
        <span className="font-mono-custom text-xs tracking-widest text-clay uppercase">Necə işləyir</span>
        <h2 className="mt-3 font-outfit font-bold text-4xl md:text-5xl text-charcoal leading-tight">
          3 addımda
          <span className="font-drama italic text-clay"> başlayırsan.</span>
        </h2>
      </div>

      {steps.map((step, i) => {
        const { Visual } = step
        return (
          <div
            key={step.num}
            ref={el => { cardRefs.current[i] = el }}
            className={`min-h-screen flex items-center justify-center ${step.bg} px-6 md:px-12`}
          >
            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center py-24">
              {/* Text */}
              <div className={i % 2 === 1 ? 'md:order-2' : ''}>
                <div className={`font-mono-custom text-xs tracking-widest mb-6 ${step.accentColor}`}>
                  ADDIM {step.num}
                </div>
                <h3 className={`font-outfit font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-6 ${step.textColor}`}>
                  {step.title}
                </h3>
                <p className={`font-sans text-lg leading-relaxed ${step.textColor} opacity-60 max-w-md`}>
                  {step.desc}
                </p>
              </div>

              {/* Visual */}
              <div className={`flex items-center justify-center ${i % 2 === 1 ? 'md:order-1' : ''}`}>
                <div className={`w-72 h-72 md:w-80 md:h-80 rounded-5xl flex items-center justify-center p-10 ${
                  step.bg === 'bg-cream' ? 'bg-moss/8 border border-moss/15' : 'bg-white/6 border border-white/10'
                }`}>
                  <Visual />
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </section>
  )
}
