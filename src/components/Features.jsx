import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Sparkles, Eye, Clock } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

/* ── Card 1: Diagnostic Shuffler ── */
const shuffleLabels = [
  { tag: 'Öyrənmə üsulu', desc: 'Vizual · Audial · Kinestetik' },
  { tag: 'Mövzu seçimi', desc: 'Riyaziyyat · Dil · Elm' },
  { tag: 'Cədvəl uyğunluğu', desc: 'Axşam · Həftə sonu · Çevik' },
]

function ShufflerCard() {
  const [cards, setCards] = useState(shuffleLabels)

  useEffect(() => {
    const id = setInterval(() => {
      setCards(prev => {
        const next = [...prev]
        next.unshift(next.pop())
        return next
      })
    }, 2800)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="card-base p-7 flex flex-col h-full min-h-[340px]" id="features">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-clay" />
          <span className="font-mono-custom text-xs text-charcoal/50 tracking-widest uppercase">Ağıllı eşləşmə</span>
        </div>
        <span className="font-mono-custom text-xs text-clay bg-clay/10 px-2 py-0.5 rounded-full">AI</span>
      </div>

      <h3 className="font-outfit font-semibold text-xl text-charcoal mb-2 leading-tight">
        Sənə ən uyğun<br />müəllimi tapırıq
      </h3>
      <p className="font-sans text-sm text-charcoal/50 mb-6 leading-relaxed">
        Öyrənmə üsulun, mövzun və vaxtın əsasında seçim edirik.
      </p>

      {/* Stacked cycling cards */}
      <div className="relative flex-1 flex items-end">
        {cards.map((card, i) => (
          <div
            key={card.tag}
            className="absolute bottom-0 left-0 right-0 transition-all duration-500"
            style={{
              transform: `translateY(${-i * 14}px) scale(${1 - i * 0.045})`,
              zIndex: 3 - i,
              opacity: i === 2 ? 0.4 : i === 1 ? 0.7 : 1,
              transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          >
            <div className="bg-moss rounded-2xl px-5 py-4 text-cream">
              <div className="font-mono-custom text-xs text-clay mb-1 tracking-wider">{card.tag}</div>
              <div className="font-sans text-sm font-medium">{card.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── Card 2: Telemetry Typewriter ── */
const feedMessages = [
  'Video tanıtım yükləndi...',
  'Reytinq: 4.9 ★ (128 şagird)',
  '5 nailiyyət əlavə edildi',
  'Cədvəl yeniləndi: Bazar ertəsi',
  'Yeni rəy: "Çox peşəkardır!"',
  'Aktiv şagird sayı: 12',
  'Orta cavab müddəti: 4 saat',
]

function TypewriterCard() {
  const [lines, setLines] = useState([])
  const [current, setCurrent] = useState('')
  const [charIdx, setCharIdx] = useState(0)
  const [msgIdx, setMsgIdx] = useState(0)
  const containerRef = useRef(null)

  useEffect(() => {
    const msg = feedMessages[msgIdx]
    if (charIdx < msg.length) {
      const id = setTimeout(() => {
        setCurrent(prev => prev + msg[charIdx])
        setCharIdx(c => c + 1)
      }, 45)
      return () => clearTimeout(id)
    } else {
      const id = setTimeout(() => {
        setLines(prev => [...prev.slice(-4), { text: current, ts: new Date().toLocaleTimeString('az', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) }])
        setCurrent('')
        setCharIdx(0)
        setMsgIdx(m => (m + 1) % feedMessages.length)
      }, 1400)
      return () => clearTimeout(id)
    }
  }, [charIdx, msgIdx, current])

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight
    }
  }, [lines, current])

  return (
    <div className="card-base p-7 flex flex-col h-full min-h-[340px]">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Eye className="w-4 h-4 text-clay" />
          <span className="font-mono-custom text-xs text-charcoal/50 tracking-widest uppercase">Şəffaf profil</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse-slow" />
          <span className="font-mono-custom text-xs text-charcoal/40">Canlı</span>
        </div>
      </div>

      <h3 className="font-outfit font-semibold text-xl text-charcoal mb-2 leading-tight">
        Video, reytinq və<br />nailiyyətlər bir yerdə
      </h3>
      <p className="font-sans text-sm text-charcoal/50 mb-5 leading-relaxed">
        Müəllim haqqında hər şeyi əvvəlcədən bilirsən.
      </p>

      {/* Feed */}
      <div
        ref={containerRef}
        className="flex-1 overflow-hidden flex flex-col gap-2 bg-charcoal/5 rounded-2xl p-4"
      >
        {lines.map((l, i) => (
          <div key={i} className="flex items-start gap-3">
            <span className="font-mono-custom text-[10px] text-charcoal/30 whitespace-nowrap mt-0.5">{l.ts}</span>
            <span className="font-mono-custom text-xs text-moss">{l.text}</span>
          </div>
        ))}
        {current && (
          <div className="flex items-start gap-3">
            <span className="font-mono-custom text-[10px] text-charcoal/30 whitespace-nowrap mt-0.5">
              {new Date().toLocaleTimeString('az', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </span>
            <span className="font-mono-custom text-xs text-clay">
              {current}
              <span className="inline-block w-0.5 h-3 bg-clay ml-0.5 animate-pulse" />
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

/* ── Card 3: Cursor Protocol Scheduler ── */
const days = ['B.e', 'Ç.a', 'Çər', 'C.a', 'Cüm', 'Şən', 'Baz']

function SchedulerCard() {
  const [activeDay, setActiveDay] = useState(null)
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })
  const [pressing, setPressing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const gridRef = useRef(null)
  const seq = useRef(null)

  useEffect(() => {
    const runSequence = () => {
      const targetDay = Math.floor(Math.random() * 7)
      setActiveDay(null)
      setSaved(false)
      setSaving(false)

      seq.current = gsap.timeline()
        .set({}, {}, 0.5)
        .call(() => {
          if (gridRef.current) {
            const cells = gridRef.current.querySelectorAll('[data-day]')
            const cell = cells[targetDay]
            if (cell) {
              const r = cell.getBoundingClientRect()
              const gr = gridRef.current.getBoundingClientRect()
              setCursorPos({ x: r.left - gr.left + r.width / 2, y: r.top - gr.top + r.height / 2 })
            }
          }
        }, [], 0.3)
        .call(() => {
          setPressing(true)
          setTimeout(() => { setPressing(false); setActiveDay(targetDay) }, 200)
        }, [], 1.2)
        .call(() => {
          setSaving(true)
          setTimeout(() => { setSaving(false); setSaved(true) }, 600)
        }, [], 2.2)
    }

    runSequence()
    const id = setInterval(runSequence, 5000)
    return () => { clearInterval(id); seq.current?.kill() }
  }, [])

  return (
    <div className="card-base p-7 flex flex-col h-full min-h-[340px]">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-clay" />
          <span className="font-mono-custom text-xs text-charcoal/50 tracking-widest uppercase">Vaxt qazanırsın</span>
        </div>
      </div>

      <h3 className="font-outfit font-semibold text-xl text-charcoal mb-2 leading-tight">
        Müəllim axtarış yox,<br />dərs keç
      </h3>
      <p className="font-sans text-sm text-charcoal/50 mb-5 leading-relaxed">
        Birbaşa uyğun vaxtı seç, dərsi planlaşdır.
      </p>

      <div className="flex-1 flex flex-col justify-end">
        {/* Week grid */}
        <div ref={gridRef} className="relative grid grid-cols-7 gap-1.5 mb-4">
          {/* Animated cursor dot */}
          <div
            className="absolute w-5 h-5 rounded-full border-2 border-clay pointer-events-none z-10 transition-all duration-700"
            style={{
              left: cursorPos.x - 10,
              top: cursorPos.y - 10,
              transform: pressing ? 'scale(0.75)' : 'scale(1)',
              transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            }}
          />
          {days.map((d, i) => (
            <div
              key={d}
              data-day={i}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-300 ${
                activeDay === i
                  ? 'bg-clay text-cream scale-105'
                  : 'bg-moss/8 text-charcoal/50'
              }`}
            >
              <span className="font-mono-custom text-[10px]">{d}</span>
              <div className={`w-1.5 h-1.5 rounded-full ${activeDay === i ? 'bg-cream' : 'bg-charcoal/20'}`} />
            </div>
          ))}
        </div>

        {/* Save button */}
        <button
          className={`w-full font-sans text-sm font-semibold py-3 rounded-2xl transition-all duration-300 ${
            saved
              ? 'bg-moss text-cream'
              : saving
              ? 'bg-moss/60 text-cream/60 scale-95'
              : 'bg-charcoal/8 text-charcoal/40'
          }`}
        >
          {saved ? '✓ Cədvəl saxlanıldı' : saving ? 'Saxlanılır...' : 'Cədvəli saxla'}
        </button>
      </div>
    </div>
  )
}

/* ── Section wrapper ── */
export default function Features() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.feature-card', {
        y: 60,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      })
      gsap.from('.feature-heading', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="section-pad bg-cream px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="feature-heading mb-16">
          <span className="font-mono-custom text-xs tracking-widest text-clay uppercase">Platforma imkanları</span>
          <h2 className="mt-3 font-outfit font-bold text-4xl md:text-5xl text-charcoal leading-tight max-w-lg">
            Hər şeyi düşünmüşük.
            <span className="font-drama italic text-clay"> Sən isə öyrən.</span>
          </h2>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="feature-card"><ShufflerCard /></div>
          <div className="feature-card"><TypewriterCard /></div>
          <div className="feature-card"><SchedulerCard /></div>
        </div>
      </div>
    </section>
  )
}
