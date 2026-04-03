import type { Metadata } from 'next'
import { FadeUp } from '@/components/ui/FadeUp'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { ContactCTABanner } from '@/components/sections/ContactCTABanner'
import { Shield, Sparkles, HeartHandshake, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Us | Anwar\'s Royal Catering & Events Kerala',
  description: 'The story behind Kerala\'s most trusted catering brand — Anwar\'s Royal Catering & Events. 15+ years of culinary excellence.',
}

const values = [
  { icon: Sparkles, title: 'Uncompromising Quality', desc: 'Sourcing only the finest ingredients to ensure every bite is exceptional.' },
  { icon: Shield, title: 'State-of-the-Art Hygiene', desc: 'FSSAI certified kitchens maintaining the highest industry standards of cleanliness.' },
  { icon: HeartHandshake, title: 'Bespoke Customisation', desc: 'Every menu is uniquely tailored to honor your specific taste and cultural traditions.' },
  { icon: Clock, title: 'Absolute Punctuality', desc: 'Flawless execution with zero delays. We respect your event timeline implicitly.' },
]

export default function AboutPage() {
  return (
    <>
      <section className="pt-32 pb-20 bg-obsidian border-b border-iron">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <FadeUp>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6">
              Our <span className="text-gold">Story</span>
            </h1>
            <p className="text-pearl/80 text-lg md:text-xl font-medium leading-relaxed">
              The history and heart behind Kerala's most trusted catering brand.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-24 bg-charcoal">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="w-full lg:w-1/2">
              <FadeUp>
                <div className="relative aspect-[4/5] rounded-sm overflow-hidden border border-iron shadow-2xl">
                  <img
                    src="https://picsum.photos/seed/founder/800/1000"
                    alt="Anwar's Royal Catering Founder"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />
                  <div className="absolute bottom-8 left-8">
                    <p className="text-gold font-accent tracking-widest text-sm font-bold uppercase mb-1">Founder & Head Chef</p>
                    <p className="text-white font-display text-3xl font-bold">Mr. Anwar</p>
                  </div>
                </div>
              </FadeUp>
            </div>
            
            <div className="w-full lg:w-1/2">
              <FadeUp delay={0.2}>
                <SectionLabel>ESTABLISHED 2008</SectionLabel>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-white mt-4 mb-8 leading-tight">
                  A Legacy of Culinary Excellence
                </h2>
                
                <div className="space-y-6 text-pearl/80 text-lg leading-relaxed">
                  <p>
                    Anwar's Royal Catering began with a single, uncompromising vision: to bring the grandeur of authentic royal feasts to every celebration in Kerala. 
                  </p>
                  <p>
                    Founded by Anwar, a passionate culinary craftsman with over 15 years of experience, we have grown from a small dedicated catering squad into one of Kerala's most trusted and prestigious event management companies.
                  </p>
                  <p>
                    What started in Malappuram has now expanded statewide. We've had the honor of catering to over 500+ grand weddings, corporate galas, and intimate VIP gatherings, serving smiles to more than 10,000 happy guests.
                  </p>
                  <p className="font-semibold text-white pt-4">
                    "Our secret isn't just the spices we use; it's the love, precision, and respect we have for the art of feeding people."
                  </p>
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-obsidian border-t border-iron">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <FadeUp>
              <SectionLabel className="mx-auto text-center flex justify-center">OUR PILLARS</SectionLabel>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mt-4">
                The Values That Define Us
              </h2>
            </FadeUp>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <FadeUp key={i} delay={0.1 * i} className="bg-charcoal border border-iron p-8 rounded-sm text-center h-full">
                <div className="h-16 w-16 mx-auto rounded-full bg-obsidian border border-iron flex justify-center items-center mb-6 text-royal-red">
                  <v.icon size={28} />
                </div>
                <h3 className="text-xl font-display font-bold text-white mb-3">{v.title}</h3>
                <p className="text-ash text-sm leading-relaxed">{v.desc}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <ContactCTABanner />
    </>
  )
}
