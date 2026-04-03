import type { Metadata } from 'next'
import { FadeUp } from '@/components/ui/FadeUp'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { ContactCTABanner } from '@/components/sections/ContactCTABanner'
import { Shield, Sparkles, HeartHandshake, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: "About Us | Anwar's Royal Catering & Events Kerala",
  description: "The story behind Kerala's most trusted catering brand — Anwar's Royal Catering & Events. 15+ years of culinary excellence.",
}

const values = [
  { icon: Sparkles, title: 'Uncompromising Quality', desc: 'Sourcing only the finest ingredients to ensure every bite is exceptional.' },
  { icon: Shield, title: 'State-of-the-Art Hygiene', desc: 'FSSAI certified kitchens maintaining the highest industry standards of cleanliness.' },
  { icon: HeartHandshake, title: 'Bespoke Customisation', desc: 'Every menu is uniquely tailored to honour your specific taste and cultural traditions.' },
  { icon: Clock, title: 'Absolute Punctuality', desc: 'Flawless execution with zero delays. We respect your event timeline implicitly.' },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-[#E31E24] relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'%3E%3Ccircle cx='30' cy='30' r='8' fill='white'/%3E%3Ccircle cx='10' cy='10' r='4' fill='white'/%3E%3Ccircle cx='50' cy='50' r='4' fill='white'/%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px',
          }}
        />
        <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
          <FadeUp>
            <span className="inline-block text-white/80 font-heading font-600 text-xs uppercase tracking-[0.2em] mb-4">Our Story</span>
            <h1 className="text-4xl md:text-5xl font-heading font-700 text-white mb-5">
              The Journey of Anwar&apos;s Royal
            </h1>
            <p className="text-white/85 text-lg leading-relaxed max-w-xl mx-auto">
              The history and heart behind Kerala&apos;s most trusted catering brand.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Founder Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="w-full lg:w-1/2">
              <FadeUp>
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-lg shadow-[#E31E24]/10">
                  <img
                    src="https://picsum.photos/seed/founder-r/800/1000"
                    alt="Mr. Anwar — Founder & Head Chef, Anwar's Royal Catering"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-0 inset-x-0 h-1.5 bg-[#E31E24]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6">
                    <p className="text-[#FF4449] font-heading font-600 text-xs tracking-widest uppercase mb-1">Founder &amp; Head Chef</p>
                    <p className="text-white font-heading font-700 text-2xl">Mr. Anwar</p>
                  </div>
                </div>
              </FadeUp>
            </div>

            <div className="w-full lg:w-1/2">
              <FadeUp delay={0.15}>
                <SectionLabel className="mb-3">ESTABLISHED 2008</SectionLabel>
                <h2 className="text-3xl md:text-4xl font-heading font-700 text-[#0A0A0A] mt-4 mb-8 leading-tight">
                  A Legacy of Culinary Excellence
                </h2>
                <div className="space-y-5 text-[#4B5563] text-base leading-relaxed">
                  <p>Anwar&apos;s Royal Catering began with a single, uncompromising vision: to bring the grandeur of authentic royal feasts to every celebration in Kerala.</p>
                  <p>Founded by Anwar with over 15 years of culinary experience, we have grown from a small catering squad into one of Kerala&apos;s most prestigious event management companies.</p>
                  <p>What started in Malappuram has expanded statewide — catering over 500+ grand weddings, corporate galas, and intimate VIP gatherings, serving more than 10,000 happy guests.</p>
                  <blockquote className="font-heading font-700 text-[#0A0A0A] text-base border-l-4 border-[#E31E24] pl-4 italic mt-6">
                    &ldquo;Our secret isn&apos;t just the spices we use; it&apos;s the love, precision, and respect we have for the art of feeding people.&rdquo;
                  </blockquote>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-10">
                  {[
                    { val: '2008', label: 'Founded' },
                    { val: '50+', label: 'Team Members' },
                    { val: '500+', label: 'Events Catered' },
                    { val: 'Kerala-wide', label: 'Coverage' },
                  ].map((s) => (
                    <div key={s.label} className="bg-[#FEF2F2] border border-[#E31E24]/15 rounded-xl p-4">
                      <p className="text-[#E31E24] font-heading font-700 text-xl leading-none">{s.val}</p>
                      <p className="text-[#4B5563] text-xs font-500 mt-1">{s.label}</p>
                    </div>
                  ))}
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-[#FFF8F3]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-12">
            <FadeUp>
              <SectionLabel className="justify-center mb-3">OUR PILLARS</SectionLabel>
              <h2 className="text-3xl md:text-4xl font-heading font-700 text-[#0A0A0A] mt-3">The Values That Define Us</h2>
            </FadeUp>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <FadeUp key={i} delay={0.08 * i}>
                <div className="bg-white border border-[#E5E7EB] rounded-2xl p-7 text-center hover:border-[#E31E24]/40 hover:shadow-sm transition-all h-full">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-[#FEF2F2] flex items-center justify-center mb-5">
                    <v.icon size={26} className="text-[#E31E24]" />
                  </div>
                  <h3 className="font-heading font-700 text-[#0A0A0A] text-base mb-3">{v.title}</h3>
                  <p className="text-[#4B5563] text-sm leading-relaxed">{v.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <ContactCTABanner />
    </>
  )
}
