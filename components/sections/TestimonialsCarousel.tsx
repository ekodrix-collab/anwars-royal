'use client'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Star, Quote } from 'lucide-react'
import { FadeUp } from '@/components/ui/FadeUp'

const testimonials = [
  {
    id: 1,
    name: 'Aisha & Fahad',
    event: 'Wedding Reception',
    quote: 'The Sadya was absolutely authentic and the live counters were a huge hit. Our guests are still talking about the Thalassery Biriyani!',
    rating: 5,
  },
  {
    id: 2,
    name: 'TechCorp Kerala',
    event: 'Annual Corporate Gala',
    quote: 'Professionalism at its best. Flawless service for 800 people without a single hiccup. Highly recommended for corporate events.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Priya Nambiar',
    event: '50th Anniversary',
    quote: 'They took care of everything from menu planning to execution. The food was warm, delicious, and served with a smile.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Dr. Ramesh Menon',
    event: 'Housewarming Fest',
    quote: 'Exceeded all expectations. The presentation of the dishes was royal indeed. Best catering team in Malappuram.',
    rating: 5,
  },
]

export function TestimonialsCarousel() {
  const [emblaRef] = useEmblaCarousel(
    { loop: true, align: 'start', slidesToScroll: 1 },
    [Autoplay({ delay: 5000, stopOnInteraction: true })]
  )

  return (
    <section className="py-24 bg-charcoal overflow-hidden border-t border-iron">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <FadeUp>
            <SectionLabel className="mx-auto text-center flex justify-center">CLIENT STORIES</SectionLabel>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mt-4 relative inline-block">
              Trusted by Families Across Kerala
            </h2>
          </FadeUp>
        </div>

        <FadeUp delay={0.2} className="pl-0 md:pl-[max(1.5rem,calc((100vw-80rem)/2))]">
          <div className="overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef}>
            <div className="flex gap-6 pb-4">
              {testimonials.map((t) => (
                <div key={t.id} className="flex-[0_0_90%] md:flex-[0_0_400px] min-w-0">
                  <div className="bg-obsidian border border-iron p-8 rounded-sm h-full flex flex-col relative">
                    <Quote size={40} className="absolute top-6 right-6 text-iron opacity-50" />
                    <div className="flex gap-1 mb-6">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} size={16} className="fill-gold text-gold" />
                      ))}
                    </div>
                    <p className="text-pearl/90 text-lg md:text-xl font-display italic leading-relaxed mb-8 flex-grow pr-6">
                      "{t.quote}"
                    </p>
                    <div className="border-t border-iron pt-6 mt-auto">
                      <p className="text-white font-bold tracking-wide">{t.name}</p>
                      <p className="text-gold-light text-xs font-accent tracking-widest uppercase mt-1">
                        {t.event}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
