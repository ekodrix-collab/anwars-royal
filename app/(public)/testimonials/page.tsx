import type { Metadata } from 'next'
import { FadeUp } from '@/components/ui/FadeUp'
import { ContactCTABanner } from '@/components/sections/ContactCTABanner'
import { Star, Quote } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Client Reviews | Anwar\'s Royal Catering Kerala',
  description: 'Real stories from families and businesses who trusted Anwar\'s Royal Catering for their most important events.',
}

const mockTestimonials = [
  { id: 1, name: 'Aisha & Fahad', event: 'Wedding Reception', date: 'October 2023', quote: 'The Sadya was absolutely authentic and the live counters were a huge hit. Our guests are still talking about the Thalassery Biriyani!', rating: 5 },
  { id: 2, name: 'TechCorp Kerala', event: 'Annual Corporate Gala', date: 'December 2023', quote: 'Professionalism at its best. Flawless service for 800 people without a single hiccup. Highly recommended for corporate events.', rating: 5 },
  { id: 3, name: 'Priya Nambiar', event: '50th Anniversary', date: 'August 2023', quote: 'They took care of everything from menu planning to execution. The food was warm, delicious, and served with a smile.', rating: 5 },
  { id: 4, name: 'Dr. Ramesh Menon', event: 'Housewarming Fest', date: 'January 2024', quote: 'Exceeded all expectations. The presentation of the dishes was royal indeed. Best catering team in Malappuram.', rating: 5 },
  { id: 5, name: 'Nithin & Kavya', event: 'Destination Wedding', date: 'November 2023', quote: 'Anwar and team managed our 3-day wedding catering across 5 different events. The variety and taste consistency was incredible.', rating: 5 },
  { id: 6, name: 'Kerala Medical Assoc.', event: 'State Conference', date: 'September 2023', quote: 'Very structured and hygienic catering service. The buffet lines were moving fast and the food quality was top tier.', rating: 4 },
]

export default function TestimonialsPage() {
  return (
    <>
      <section className="pt-32 pb-20 bg-obsidian border-b border-iron">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <FadeUp>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6">
              What Our <span className="text-gold">Clients Say</span>
            </h1>
            <div className="flex flex-col items-center justify-center gap-3">
              <div className="flex gap-1.5">
                {[1,2,3,4,5].map(i => <Star key={i} className="fill-gold text-gold" size={24} />)}
              </div>
              <p className="text-pearl/80 text-lg font-medium">
                <span className="text-white font-bold">4.9 / 5</span> — Based on 200+ Reviews
              </p>
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="py-24 bg-charcoal">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {mockTestimonials.map((t, i) => (
              <FadeUp key={t.id} delay={0.05 * Math.min(i, 6)} className="break-inside-avoid">
                <div className="bg-obsidian border border-iron p-8 rounded-sm relative inline-block w-full">
                  <Quote size={40} className="absolute top-6 right-6 text-iron opacity-30" />
                  
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, index) => (
                      <Star 
                        key={index} 
                        size={16} 
                        className={index < t.rating ? "fill-gold text-gold" : "fill-iron text-iron"} 
                      />
                    ))}
                  </div>
                  
                  <p className="text-pearl/90 text-lg font-display italic leading-relaxed mb-8">
                    "{t.quote}"
                  </p>
                  
                  <div className="border-t border-iron/50 pt-6 mt-auto">
                    <p className="text-white font-bold tracking-wide">{t.name}</p>
                    <div className="flex justify-between items-center mt-1">
                      <p className="text-gold-light text-[10px] font-accent tracking-widest uppercase">
                        {t.event}
                      </p>
                      <p className="text-ash text-xs">{t.date}</p>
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
