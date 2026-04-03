'use client'
import { FadeUp } from '@/components/ui/FadeUp'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { ShieldCheck, Utensils, CalendarCheck, Clock } from 'lucide-react'

const features = [
  {
    icon: ShieldCheck,
    title: 'Hygiene Certified Kitchens',
    desc: 'Our state-of-the-art base kitchens meet the highest FSSAI safety and hygiene standards.',
  },
  {
    icon: Utensils,
    title: 'Customised Menus',
    desc: 'From traditional Kerala Sadya to multi-cuisine spreads, we tailor menus to your culture.',
  },
  {
    icon: CalendarCheck,
    title: 'End-to-End Event Management',
    desc: 'Beyond catering, we provide decor, seating, and full technical orchestration.',
  },
  {
    icon: Clock,
    title: 'On-Time Delivery, Every Time',
    desc: 'Flawless execution with zero delays. Your event timeline is our absolute priority.',
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-obsidian border-t border-iron">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="w-full lg:w-3/5 relative">
            <FadeUp>
              <div className="relative aspect-[4/3] lg:aspect-[3/2] rounded-md overflow-hidden">
                <img 
                  src="https://picsum.photos/seed/kitchen1/1200/800" 
                  alt="Anwar's Royal professional kitchen team" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-obsidian via-transparent to-transparent opacity-60" />
              </div>
              
              <div className="absolute -bottom-6 -right-6 md:bottom-8 md:-right-8 bg-charcoal p-6 border border-iron rounded-sm shadow-xl hidden sm:block">
                <p className="text-4xl font-display font-bold text-gold mb-1">15+</p>
                <p className="text-pearl font-body text-sm tracking-wider uppercase font-semibold text-wrap w-24 leading-snug">Years of Trust</p>
              </div>
            </FadeUp>
          </div>

          <div className="w-full lg:w-2/5">
            <FadeUp delay={0.2}>
              <SectionLabel>THE ROYAL DIFFERENCE</SectionLabel>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mt-4 mb-10">
                Excellence is Our Only Standard
              </h2>
              
              <div className="space-y-8">
                {features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-5">
                    <div className="flex-shrink-0 mt-1 h-14 w-14 rounded-full bg-charcoal border border-iron flex items-center justify-center text-royal-red">
                      <feature.icon size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-display font-bold text-white mb-2">{feature.title}</h3>
                      <p className="text-ash text-sm leading-relaxed max-w-sm">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>
          
        </div>
      </div>
    </section>
  )
}
