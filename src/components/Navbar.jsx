import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

const links = [
  { label: 'Xüsusiyyətlər', href: '#features' },
  { label: 'Necə işləyir', href: '#protocol' },
  { label: 'Qiymətlər', href: '#pricing' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const navRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(navRef.current, {
        y: -80,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.5,
      })
    }, navRef)

    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      ctx.revert()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <header
      ref={navRef}
      className={`fixed top-5 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 w-[calc(100%-2rem)] max-w-5xl ${
        scrolled
          ? 'bg-cream/80 backdrop-blur-xl border border-moss/20 shadow-lg shadow-moss/10'
          : 'bg-transparent border border-transparent'
      } rounded-full px-6 py-3`}
    >
      <div className="flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-7 h-7 bg-moss rounded-full flex items-center justify-center">
            <div className="w-3 h-3 bg-clay rounded-full" />
          </div>
          <span className="font-outfit font-700 text-lg tracking-tight text-charcoal">
            Repline
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="link-lift font-sans text-sm font-medium text-charcoal/70 hover:text-moss transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="#pricing"
          className="hidden md:flex btn-magnetic items-center gap-2 bg-moss text-cream text-sm font-semibold px-5 py-2.5 rounded-full"
        >
          <span className="btn-slide bg-clay rounded-full" />
          <span className="relative z-10">Müəlliminlə tanış ol</span>
        </a>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menyu"
        >
          <span className={`block w-5 h-0.5 bg-charcoal transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-5 h-0.5 bg-charcoal transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-0.5 bg-charcoal transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? 'max-h-64 pt-4 pb-2' : 'max-h-0'}`}>
        <nav className="flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="font-sans text-sm font-medium text-charcoal/70 hover:text-moss transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#pricing"
            onClick={() => setMenuOpen(false)}
            className="btn-magnetic inline-flex items-center justify-center bg-moss text-cream text-sm font-semibold px-5 py-2.5 rounded-full"
          >
            <span className="btn-slide bg-clay rounded-full" />
            <span className="relative z-10">Müəlliminlə tanış ol</span>
          </a>
        </nav>
      </div>
    </header>
  )
}
