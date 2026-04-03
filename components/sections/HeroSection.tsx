'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Button } from '@/components/ui/Button'

export function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.fromTo('.hero-eyebrow', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, delay: 0.2 })
      .fromTo('.hero-headline', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1.0 }, '-=0.4')
      .fromTo('.hero-sub',      { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8 }, '-=0.6')
      .fromTo('.hero-ctas',     { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 }, '-=0.5')

    if (heroRef.current && bgRef.current) {
      gsap.to(bgRef.current, {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }
  }, [])

  return (
    <section ref={heroRef} className="relative min-h-[95vh] flex items-center justify-center overflow-hidden pt-20">
      <div 
        ref={bgRef} 
        className="absolute -top-[20%] left-0 w-full h-[140%] z-0"
        style={{
          backgroundImage: 'url("https://picsum.photos/seed/catering1/1920/1080")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-obsidian/75" />
      </div>

      <div className="container relative z-10 mx-auto px-6 max-w-7xl text-center flex flex-col items-center">
        <div className="hero-eyebrow opacity-0">
          <SectionLabel>KERALA'S FINEST CATERING EXPERIENCE</SectionLabel>
        </div>
        
        <h1 className="hero-headline opacity-0 text-5xl md:text-7xl lg:text-[80px] leading-[1.1] font-display font-bold text-white mb-6 max-w-5xl mx-auto">
          Royal Feasts,<br />Unforgettable Events.
        </h1>
        
        <p className="hero-sub opacity-0 text-pearl max-w-2xl mx-auto mb-10 text-lg md:text-xl leading-relaxed">
          From intimate family celebrations to grand wedding banquets — we craft culinary experiences that guests remember for a lifetime.
        </p>
        
        <div className="hero-ctas opacity-0 flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="primary">Plan Your Event</Button>
          <Button variant="ghost">Explore Our Menu</Button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white opacity-50">
          <path d="m6 9 6 6 6-6"/>
        </svg>
      </div>
    </section>
  )
}
