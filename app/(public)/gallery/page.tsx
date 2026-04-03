'use client'
import { useState } from 'react'
import { FadeUp } from '@/components/ui/FadeUp'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { ContactCTABanner } from '@/components/sections/ContactCTABanner'
import { Lightbox } from '@/components/ui/Lightbox'
import { cn } from '@/lib/utils'

const mockGalleryItems = [
  { id: '1', title: 'Grand Royal Wedding', category: 'Weddings', image_url: 'https://picsum.photos/seed/gall1/800/600' },
  { id: '2', title: 'Tech Summit 2024', category: 'Corporate', image_url: 'https://picsum.photos/seed/gall2/600/800' },
  { id: '3', title: "Isha's 1st Birthday", category: 'Birthdays', image_url: 'https://picsum.photos/seed/gall3/800/800' },
  { id: '4', title: 'High-Profile VIP Dinner', category: 'Celebrity', image_url: 'https://picsum.photos/seed/gall4/800/600' },
  { id: '5', title: 'Traditional Sadya Setup', category: 'Sadya', image_url: 'https://picsum.photos/seed/gall5/600/800' },
  { id: '6', title: 'Outdoor Reception', category: 'Weddings', image_url: 'https://picsum.photos/seed/gall6/800/800' },
  { id: '7', title: 'Annual Corporate Gala', category: 'Corporate', image_url: 'https://picsum.photos/seed/gall7/800/600' },
  { id: '8', title: 'Onam Sadya Fest', category: 'Sadya', image_url: 'https://picsum.photos/seed/gall8/600/800' },
]

const categories = ['All', 'Weddings', 'Corporate', 'Birthdays', 'Celebrity', 'Sadya']

export default function GalleryPage() {
  const [activeTab, setActiveTab] = useState('All')
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)

  const filteredItems = activeTab === 'All'
    ? mockGalleryItems
    : mockGalleryItems.filter((item) => item.category === activeTab)

  const openLightbox = (index: number) => {
    setCurrentIndex(index)
    setLightboxOpen(true)
  }

  const lightboxImages = filteredItems.map((item) => ({
    url: item.image_url,
    title: item.title,
    alt: item.title,
  }))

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
            <span className="inline-block text-white/80 font-heading font-600 text-xs uppercase tracking-[0.2em] mb-4">Our Gallery</span>
            <h1 className="text-4xl md:text-5xl font-heading font-700 text-white mb-5">
              Moments We&apos;ve Made Royal
            </h1>
            <p className="text-white/85 text-lg leading-relaxed max-w-xl mx-auto">
              Browse our gallery of weddings, corporate events, and royal feasts catered across Kerala.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 bg-[#FFFBF8] min-h-[50vh]">
        <div className="container mx-auto px-6 max-w-7xl">
          {/* Filter tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={cn(
                  'px-5 py-2 rounded-full font-heading font-600 text-sm tracking-wide transition-all border',
                  activeTab === cat
                    ? 'bg-[#E31E24] text-white border-[#E31E24]'
                    : 'bg-white border-[#E5E7EB] text-[#4B5563] hover:border-[#E31E24] hover:text-[#E31E24]'
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-5 space-y-5">
            {filteredItems.map((item, i) => (
              <FadeUp key={item.id} delay={0.04 * Math.min(i, 6)} className="break-inside-avoid">
                <div
                  className="relative rounded-2xl overflow-hidden group cursor-pointer border border-[#E5E7EB] shadow-sm hover:shadow-md transition-shadow"
                  onClick={() => openLightbox(i)}
                >
                  <img
                    src={item.image_url}
                    alt={item.title}
                    className="w-full h-auto transition-transform duration-500 group-hover:scale-103"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-[#E31E24]/85 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                    <span className="text-white/80 text-[11px] font-heading font-700 uppercase tracking-widest mb-1">{item.category}</span>
                    <h3 className="text-white font-heading font-700 text-base">{item.title}</h3>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-20 text-[#6B7280] text-base">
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
