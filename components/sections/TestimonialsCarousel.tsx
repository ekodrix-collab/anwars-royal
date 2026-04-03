'use client'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Star, Quote } from 'lucide-react'
import { FadeUp } from '@/components/ui/FadeUp'

const testimonials = [
  {
    name: 'Priya & Rahul',
    event: 'Celebrity Wedding',
    text: "Anwar's team made our celebrity wedding unforgettable. The food was exceptional and the service was royal in every sense!",
    rating: 5
  },
  {
    name: 'Tech Corp Calicut',
    event: 'Annual Gala',
    text: 'Professional, punctual, and delicious. Our corporate event was a huge success. Highly recommended for business gatherings.',
    rating: 5
  },
  {
    name: 'Nair Family',
    event: 'Family Reunion',
    text: 'The traditional sadya was authentic and served 1000+ guests flawlessly. Every item was perfect and fresh.',
    rating: 5
  },
]

export function TestimonialsCarousel() {
  const [emblaRef] = useEmblaCarousel(
    { loop: true, align: 'start', slidesToScroll: 1 },
    [Autoplay({ delay: 5000 })]
  )

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <SectionLabel className="mb-4">CLIENT LOVE</SectionLabel>
          <h2 className="text-[32px] md:text-[40px] font-heading font-700 text-[#0A0A0A]">
            What Our Clients Say
          </h2>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex -ml-6">
            {testimonials.map((t, i) => (
              <div key={i} className="flex-[0_0_100%] md:flex-[0_0_33.333%] pl-6 min-w-0">
                <div className="bg-[#FFF8F3] p-10 rounded-2xl relative h-full flex flex-col shadow-sm border border-[#E5E7EB]">
                  <Quote className="absolute top-6 right-6 text-[#E31E24]/10 w-16 h-16" />
                  
                  <div className="flex gap-1 mb-6">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} size={18} fill="#E31E24" className="text-[#E31E24]" />
                    ))}
                  </div>

                  <p className="text-[#4B5563] text-[18px] italic font-body leading-relaxed mb-8 flex-1">
                    &ldquo;{t.text}&rdquo;
                  </p>

                  <div className="pt-6 border-t border-[#E31E24]/10">
                    <p className="text-[#E31E24] font-heading font-700 text-[18px] mb-1">
                      {t.name}
                    </p>
                    <p className="text-[#4B5563] text-[14px] font-heading font-600 uppercase tracking-widest">
                      {t.event}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
