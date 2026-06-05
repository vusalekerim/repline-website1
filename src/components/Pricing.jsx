import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Check, ArrowRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const plans = [
  {
    name: 'Başlanğıc',
    price: '₼19',
    period: '/ay',
    desc: 'Öyrənməyə yeni başlayanlar üçün.',
    features: [
      'Aylıq 1 eşləşmə',
      'Müəllim profil baxışı',
      'Chat dəstəyi',
      'Geri bildirim sistemi',
    ],
    cta: 'Başla',
    featured: false,
  },
  {
    name: 'Performans',
    price: '₼49',
    period: '/ay',
    desc: 'Ciddi nəticə istəyənlər üçün.',
    features: [
      'Limitsiz eşləşmə',
      'Video görüntülü müzakirə',
      'Prioritet dəstək',
      'Tərəqqi izləmə paneli',
      'Müəllim dəyişdirmə hüququ',
    ],
    cta: 'Müəlliminlə tanış ol',
    featured: true,
  },
  {
    name: 'Korporativ',
    price: 'Fərdi',
    period: '',
    desc: 'Şirkət və məktəblər üçün xüsusi həll.',
    features: [
      'Qrup eşləşmələri',
      'Admin idarəetmə paneli',
      'Xüsusi müqavilə',
      'Dedicated mühasib',
    ],
    cta: 'Əlaqə yaz',
    featured: false,
  },
]

export default function Pricing() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.pricing-card', {
        y: 50,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="pricing" className="section-pad bg-cream px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="font-mono-custom text-xs tracking-widest text-clay uppercase">Qiymət planları</span>
          <h2 className="mt-3 font-outfit font-bold text-4xl md:text-5xl text-charcoal leading-tight">
            Sənə uyğun plan.
            <span className="font-drama italic text-clay"> Heç bir gizli ödəniş.</span>
          </h2>
          <p className="mt-4 font-sans text-base text-charcoal/50 max-w-md mx-auto">
            İlk ay pulsuz sına. Kredit kartı tələb olunmur.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`pricing-card relative rounded-4xl p-8 flex flex-col gap-6 transition-transform duration-300 hover:-translate-y-1 ${
                plan.featured
                  ? 'bg-moss text-cream ring-2 ring-clay shadow-2xl shadow-moss/30 scale-105'
                  : 'card-base'
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="font-mono-custom text-[10px] tracking-widest bg-clay text-cream px-4 py-1.5 rounded-full uppercase">
                    Ən populyar
                  </span>
                </div>
              )}

              {/* Plan name + price */}
              <div>
                <div className={`font-mono-custom text-xs tracking-widest mb-3 ${plan.featured ? 'text-clay' : 'text-charcoal/40'}`}>
                  {plan.name.toUpperCase()}
                </div>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className={`font-drama italic text-5xl ${plan.featured ? 'text-cream' : 'text-charcoal'}`}>
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className={`font-sans text-sm ${plan.featured ? 'text-cream/50' : 'text-charcoal/40'}`}>
                      {plan.period}
                    </span>
                  )}
                </div>
                <p className={`font-sans text-sm leading-relaxed ${plan.featured ? 'text-cream/60' : 'text-charcoal/50'}`}>
                  {plan.desc}
                </p>
              </div>

              {/* Divider */}
              <div className={`h-px ${plan.featured ? 'bg-cream/15' : 'bg-moss/10'}`} />

              {/* Features */}
              <ul className="flex flex-col gap-3">
                {plan.features.map(f => (
                  <li key={f} className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${plan.featured ? 'bg-clay/30' : 'bg-moss/15'}`}>
                      <Check className={`w-2.5 h-2.5 ${plan.featured ? 'text-clay' : 'text-moss'}`} />
                    </div>
                    <span className={`font-sans text-sm ${plan.featured ? 'text-cream/80' : 'text-charcoal/70'}`}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="#"
                className={`btn-magnetic mt-auto inline-flex items-center justify-center gap-2 font-semibold text-sm px-6 py-3.5 rounded-2xl group ${
                  plan.featured
                    ? 'bg-clay text-cream'
                    : 'bg-moss text-cream'
                }`}
              >
                <span className={`btn-slide ${plan.featured ? 'bg-moss' : 'bg-clay'} rounded-2xl`} />
                <span className="relative z-10">{plan.cta}</span>
                <ArrowRight className="relative z-10 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
