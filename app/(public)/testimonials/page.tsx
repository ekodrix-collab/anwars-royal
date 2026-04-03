import type { Metadata } from 'next'
import { FadeUp } from '@/components/ui/FadeUp'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { ContactCTABanner } from '@/components/sections/ContactCTABanner'
import { Star, Quote } from 'lucide-react'

export const metadata: Metadata = {
  title: "Client Reviews | Anwar's Royal Catering Kerala",
  description: "Real stories from families and businesses who trusted Anwar's Royal Catering for their most important events.",
}

const mockTestimonials = [
  { id: 1, name: 'Aisha & Fahad', event: 'Wedding Reception', date: 'October 2023', quote: 'The Sadya was absolutely authentic and the live counters were a huge hit. Our guests are still talking about the Thalassery Biriyani!', rating: 5, avatar: 'AF' },
  { id: 2, name: 'TechCorp Kerala', event: 'Annual Corporate Gala', date: 'December 2023', quote: 'Professionalism at its best. Flawless service for 800 people without a single hiccup. Highly recommended for corporate events.', rating: 5, avatar: 'TC' },
  { id: 3, name: 'Priya Nambiar', event: '50th Anniversary', date: 'August 2023', quote: 'They took care of everything from menu planning to execution. The food was warm, delicious, and served with a smile.', rating: 5, avatar: 'PN' },
  { id: 4, name: 'Dr. Ramesh Menon', event: 'Housewarming Feast', date: 'January 2024', quote: 'Exceeded all expectations. The presentation of the dishes was royal indeed. Best catering team in Malappuram.', rating: 5, avatar: 'RM' },
  { id: 5, name: 'Nithin & Kavya', event: 'Destination Wedding', date: 'November 2023', quote: "Anwar and team managed our 3-day wedding catering across 5 different events. The variety and taste consistency was incredible.", rating: 5, avatar: 'NK' },
  { id: 6, name: 'Kerala Medical Assoc.', event: 'State Conference', date: 'September 2023', quote: 'Very structured and hygienic catering service. The buffet lines were moving fast and the food quality was top tier.', rating: 4, avatar: 'KM' },
]

export default function TestimonialsPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-[#E31E24] relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.05] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'%3E%3Ccircle cx='30' cy='30' r='8' fill='white'/%3E%3Ccircle cx='10' cy='10' r='4' fill='white'/%3E%3Ccircle cx='50' cy='50' r='4' fill='white'/%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px',
          }}
        />
        <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
          <FadeUp>
            <span className="inline-block text-white/80 font-heading font-600 text-xs uppercase tracking-[0.2em] mb-4">Client Love</span>
            <h1 className="text-4xl md:text-5xl font-heading font-700 text-white mb-6">
              What Our Clients Say
            </h1>
            <div className="flex flex-col items-center gap-3">
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="fill-white text-white" size={22} />
                ))}
              </div>
              <p className="text-white/80 text-base">
                <span className="text-white font-heading font-700">4.9 / 5</span> — Based on 200+ Reviews
              </p>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Grid */}
      <section className="py-20 bg-[#FFFBF8]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-5 space-y-5">
            {mockTestimonials.map((t, i) => (
              <FadeUp key={t.id} delay={0.05 * Math.min(i, 6)} className="break-inside-avoid">
                <div className="bg-white border border-[#E5E7EB] rounded-2xl p-7 relative shadow-sm">
                  <Quote size={32} className="absolute top-5 right-5 text-[#E31E24]/12" />

                  <div className="flex gap-1 mb-5">
                    {[...Array(5)].map((_, index) => (
                      <Star
                        key={index}
                        size={15}
                        className={index < t.rating ? 'fill-[#E31E24] text-[#E31E24]' : 'fill-[#E5E7EB] text-[#E5E7EB]'}
                      />
                    ))}
                  </div>

                  <p className="text-[#0A0A0A] text-base italic leading-relaxed mb-6 font-body">
                    &ldquo;{t.quote}&rdquo;
                  </p>

                  <div className="flex items-center gap-3 border-t border-[#F3F4F6] pt-5">
                    <div className="w-9 h-9 rounded-full bg-[#E31E24] flex items-center justify-center text-white font-heading font-700 text-xs shrink-0">
                      {t.avatar}
                    </div>
                    <div>
                      <p className="font-heading font-700 text-[#0A0A0A] text-sm">{t.name}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[#6B7280] text-xs">{t.event}</span>
                        <span className="text-[#E5E7EB]">·</span>
                        <span className="text-[#9CA3AF] text-xs">{t.date}</span>
                      </div>
                    </div>
                  </div>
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
