'use client'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { MapPin } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'

const events = [
  {
    id: 1,
    title: 'Grand Royal Wedding',
    location: 'Lulu Convention Center, Thrissur',
    image: 'https://picsum.photos/seed/event1/800/600',
    category: 'Wedding',
  },
  {
    id: 2,
    title: 'Tech Summit Gala Dinner',
    location: 'Grand Hyatt, Kochi',
    image: 'https://picsum.photos/seed/event2/800/600',
    category: 'Corporate',
  },
  {
    id: 3,
    title: '50th Golden Anniversary',
    location: 'Taj Malabar, Kochi',
    image: 'https://picsum.photos/seed/event3/800/600',
    category: 'Social',
  },
  {
    id: 4,
    title: 'Celebrity Product Launch',
    location: 'Kozhikode Beach Grounds',
    image: 'https://picsum.photos/seed/event4/800/600',
    category: 'VIP',
  },
]

export function FeaturedEvents() {
  const [emblaRef] = useEmblaCarousel(
    { loop: true, align: 'start', slidesToScroll: 1 },
    [Autoplay({ delay: 4000, stopOnInteraction: true })]
  )

  return (
    <section className="py-24 bg-charcoal overflow-hidden border-t border-iron">
      <div className="container mx-auto px-6 max-w-7xl mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <SectionLabel>RECENT CELEBRATIONS</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mt-4">
            A Glimpse of Royal Excellence
          </h2>
        </div>
        <Link href="/gallery">
          <Button variant="outline" className="hidden md:inline-flex border-iron text-pearl hover:bg-white hover:text-obsidian hover:border-white">
            View All Events
          </Button>
        </Link>
      </div>

      <div className="pl-6 md:pl-[max(1.5rem,calc((100vw-80rem)/2))] pb-8">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6">
            {events.map((event) => (
              <div key={event.id} className="flex-[0_0_85%] md:flex-[0_0_60%] lg:flex-[0_0_40%] min-w-0">
                <Link href={`/gallery?category=${event.category}`} className="block group">
                  <div className="relative aspect-[4/3] rounded-md overflow-hidden mb-6">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 bg-obsidian/80 backdrop-blur-md px-4 py-1.5 rounded-full">
                      <span className="text-gold text-xs font-accent tracking-widest uppercase font-semibold">{event.category}</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-display font-bold text-white mb-2 group-hover:text-royal-red transition-colors">
                    {event.title}
                  </h3>
                  <div className="flex items-center text-ash text-sm">
                    <MapPin size={14} className="mr-2 text-royal-red" />
                    {event.location}
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-6 mt-6 md:hidden">
        <Link href="/gallery" className="w-full block">
          <Button variant="outline" className="w-full border-iron text-pearl hover:bg-white hover:text-obsidian">
            View All Events
          </Button>
        </Link>
      </div>
    </section>
  )
}
