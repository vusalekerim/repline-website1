import { ArrowRight } from 'lucide-react'

const navCols = [
  {
    heading: 'Platforma',
    links: ['Xüsusiyyətlər', 'Necə işləyir', 'Qiymətlər', 'Müəllim ol'],
  },
  {
    heading: 'Şirkət',
    links: ['Haqqımızda', 'Blog', 'Karyera', 'Əlaqə'],
  },
  {
    heading: 'Hüquqi',
    links: ['Məxfilik siyasəti', 'İstifadə şərtləri', 'Cookie'],
  },
]

export default function Footer() {
  return (
    <footer className="bg-charcoal rounded-t-6xl px-6 md:px-12 pt-16 pb-8">
      <div className="max-w-7xl mx-auto">
        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16 pb-16 border-b border-cream/10">
          {/* Brand block */}
          <div>
            <a href="#" className="flex items-center gap-2.5 mb-6">
              <div className="w-8 h-8 bg-moss rounded-full flex items-center justify-center">
                <div className="w-3.5 h-3.5 bg-clay rounded-full" />
              </div>
              <span className="font-outfit font-bold text-xl text-cream tracking-tight">Repline</span>
            </a>
            <p className="font-sans text-sm text-cream/40 leading-relaxed max-w-xs mb-8">
              Azərbaycanda ağıllı eşləşmə sistemi ilə şagirdləri repetitorlara bağlayan platforma.
            </p>
            <a
              href="#pricing"
              className="btn-magnetic inline-flex items-center gap-2 bg-clay text-cream text-sm font-semibold px-6 py-3 rounded-full group"
            >
              <span className="btn-slide bg-moss rounded-full" />
              <span className="relative z-10">Müəlliminlə tanış ol</span>
              <ArrowRight className="relative z-10 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          {/* Nav columns */}
          <div className="grid grid-cols-3 gap-8">
            {navCols.map(col => (
              <div key={col.heading}>
                <div className="font-mono-custom text-[10px] tracking-widest text-clay uppercase mb-4">
                  {col.heading}
                </div>
                <ul className="flex flex-col gap-3">
                  {col.links.map(l => (
                    <li key={l}>
                      <a href="#" className="link-lift font-sans text-sm text-cream/40 hover:text-cream/80">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* System status */}
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse-slow" />
            <span className="font-mono-custom text-xs text-cream/30 tracking-wider">
              Sistem fəaldır
            </span>
          </div>

          <span className="font-mono-custom text-xs text-cream/20">
            © {new Date().getFullYear()} Repline. Bütün hüquqlar qorunur.
          </span>

          <span className="font-mono-custom text-xs text-cream/20 tracking-wider">
            AZ · ₼ · v1.0
          </span>
        </div>
      </div>
    </footer>
  )
}
