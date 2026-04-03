'use client'
import { useState } from 'react'
import { FadeUp } from '@/components/ui/FadeUp'
import { ContactCTABanner } from '@/components/sections/ContactCTABanner'
import { Lightbox } from '@/components/ui/Lightbox'
import { cn } from '@/lib/utils'

const mockGalleryItems = [
  { id: '1', title: 'Grand Royal Wedding', category: 'Weddings', image_url: 'https://picsum.photos/seed/g1/800/600' },
  { id: '2', title: 'Tech Summit 2024', category: 'Corporate', image_url: 'https://picsum.photos/seed/g2/600/800' },
  { id: '3', title: 'Isha\'s 1st Birthday', category: 'Birthdays', image_url: 'https://picsum.photos/seed/g3/800/800' },
  { id: '4', title: 'High-Profile VIP Dinner', category: 'Celebrity', image_url: 'https://picsum.photos/seed/g4/800/600' },
  { id: '5', title: 'Traditional Sadya Setup', category: 'Sadya', image_url: 'https://picsum.photos/seed/g5/600/800' },
  { id: '6', title: 'Outdoor Reception', category: 'Weddings', image_url: 'https://picsum.photos/seed/g6/800/800' },
  { id: '7', title: 'Annual Corporate Gala', category: 'Corporate', image_url: 'https://picsum.photos/seed/g7/800/600' },
  { id: '8', title: 'Onam Sadya Fest', category: 'Sadya', image_url: 'https://picsum.photos/seed/g8/600/800' },
]

const categories = ['All', 'Weddings', 'Corporate', 'Birthdays', 'Celebrity', 'Sadya']

export default function GalleryPage() {
  const [activeTab, setActiveTab] = useState('All')
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)

  const filteredItems = activeTab === 'All' 
    ? mockGalleryItems 
    : mockGalleryItems.filter(item => item.category === activeTab)

  const openLightbox = (index: number) => {
    setCurrentIndex(index)
    setLightboxOpen(true)
  }

  const lightboxImages = filteredItems.map(item => ({
    url: item.image_url,
    title: item.title,
    alt: item.title,
  }))

  return (
    <>
      <section className="pt-32 pb-20 bg-obsidian border-b border-iron">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <FadeUp>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6">
              Moments We've Made <span className="text-gold">Royal</span>
            </h1>
            <p className="text-pearl/80 text-lg md:text-xl font-medium leading-relaxed">
              Browse our gallery of weddings, corporate events, and royal feasts catered across Kerala.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-24 bg-charcoal min-h-[50vh]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-wrap justify-center gap-2 mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={cn(
                  "px-6 py-2 rounded-full font-body text-sm font-semibold tracking-wide transition-colors border",
                  activeTab === cat 
                    ? "bg-royal-red text-white border-royal-red" 
                    : "bg-obsidian border-iron text-pearl hover:border-royal-red/50"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredItems.map((item, i) => (
              <FadeUp key={item.id} delay={0.05 * Math.min(i, 6)} className="break-inside-avoid">
                <div 
                  className="relative rounded-sm overflow-hidden group cursor-pointer border border-iron shadow-sm"
                  onClick={() => openLightbox(i)}
                >
                  <img
                    src={item.image_url}
                    alt={item.title}
                    className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <p className="text-gold font-accent text-[10px] uppercase tracking-widest font-bold mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{item.category}</p>
                    <h3 className="text-white font-display text-xl font-bold translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">{item.title}</h3>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-20 text-ash text-lg font-display italic">
              No photos found for this category.
            </div>
          )}
        </div>
      </section>

      <ContactCTABanner />

      <Lightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={lightboxImages}
        currentIndex={currentIndex}
        onNavigate={setCurrentIndex}
      />
    </>
  )
}
