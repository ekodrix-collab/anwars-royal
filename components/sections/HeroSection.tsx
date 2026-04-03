'use client'
import { useEffect } from 'react'
import { gsap } from 'gsap'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function HeroSection() {
  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.from('.hero-left', { x: -60, opacity: 0, duration: 1 })
      .from('.hero-right-img', { scale: 1.1, opacity: 0, duration: 0.8, stagger: 0.15 }, '-=0.5')
      .from('.hero-content > *', { y: 30, opacity: 0, duration: 0.6, stagger: 0.1 }, '-=0.6')
  }, [])

  return (
    <section className="relative min-h-screen lg:min-h-[100vh] flex flex-col pt-[80px] overflow-hidden bg-white">
      <div className="flex flex-col lg:flex-row flex-1">
        
        {/* LEFT: RED CONTENT BLOCK (55%) */}
        <div className="hero-left relative flex items-center bg-[#E31E24] w-full lg:w-[55%] px-6 md:px-20 py-20 lg:py-0">
          {/* Subtle background pattern */}
          <div 
            className="absolute inset-0 opacity-[0.05] pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'%3E%3Ccircle cx='30' cy='30' r='8' fill='white'/%3E%3Ccircle cx='10' cy='10' r='4' fill='white'/%3E%3Ccircle cx='50' cy='50' r='4' fill='white'/%3E%3C/svg%3E")`,
              backgroundSize: '60px 60px',
            }}
          />
          
          <div className="relative z-10 max-w-xl hero-content">
            <span className="inline-block text-white/60 font-heading font-600 text-[12px] uppercase tracking-[0.2em] mb-6">
              CALICUT · EST. 2008
            </span>
            
            <h1 className="text-[36px] md:text-[56px] font-heading font-700 text-white leading-[1.1] mb-6 tracking-[-1px]">
              Royal Feasts<br />Worth<br />Celebrating
            </h1>
            
            <p className="text-[16px] md:text-[18px] font-body font-400 text-white/80 leading-relaxed mb-10 max-w-md">
              Kerala&apos;s most trusted premium catering for celebrities &amp; corporate events since 2008.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link 
                href="/contact"
                className="inline-flex items-center justify-center bg-white text-[#E31E24] font-heading font-700 text-[16px] h-[56px] px-8 rounded-lg hover:bg-[#FEF2F2] transition-colors shadow-strong shadow-black/10"
              >
                Get Free Quote
              </Link>
              <Link 
                href="/menu"
                className="inline-flex items-center justify-center border-2 border-white text-white font-heading font-600 text-[16px] h-[56px] px-8 rounded-lg hover:bg-white/10 transition-colors"
              >
                View Menu <ArrowRight className="ml-2" size={20} />
              </Link>
            </div>
            
            {/* Stats badges */}
            <div className="flex gap-4">
              {[
                { val: '500+', label: 'Events' },
                { val: '15+', label: 'Years' },
                { val: 'VIP', label: 'Trusted' },
              ].map((s) => (
                <div key={s.label} className="bg-white rounded-lg p-4 min-w-[100px] shadow-medium">
                  <div className="text-[#E31E24] font-heading font-700 text-[20px] leading-tight">{s.val}</div>
                  <div className="text-[#4B5563] font-body text-[12px] uppercase tracking-wide mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT: IMAGE GRID (45%) */}
        <div className="hero-right flex flex-col w-full lg:w-[45%] p-2 bg-white relative">
          <div className="grid grid-cols-2 gap-2 h-full">
            <div className="hero-right-img relative overflow-hidden h-[400px] lg:h-auto border-[4px] border-white shadow-medium rounded-lg">
              <img 
                src="https://picsum.photos/seed/anwar-event1/800/800" 
                alt="Royal Event Setup" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hero-right-img relative overflow-hidden h-[400px] lg:h-auto border-[4px] border-white shadow-medium rounded-lg">
              <img 
                src="https://picsum.photos/seed/anwar-food1/800/800" 
                alt="Exquisite Food Display" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hero-right-img col-span-2 relative overflow-hidden h-[300px] lg:h-auto border-[4px] border-white shadow-medium rounded-lg">
              <img 
                src="https://picsum.photos/seed/anwar-buffet1/1600/600" 
                alt="Buffet Spread" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
