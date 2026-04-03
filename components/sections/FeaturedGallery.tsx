'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Users, Maximize2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'
import { cn } from '@/lib/utils'

const categories = ['All', 'Weddings', 'Corporate', 'Celebrity', 'Food', 'Sadya']

const galleryItems = [
  { id: 1, title: 'Grand Royal Wedding', category: 'Weddings', guests: '2000+', image: 'https://picsum.photos/seed/gall1/800/1000', size: 'large' },
  { id: 2, title: 'Tech Summit Buffet', category: 'Corporate', guests: '800', image: 'https://picsum.photos/seed/gall2/800/600', size: 'small' },
  { id: 3, title: 'Celebrity Gala', category: 'Celebrity', guests: '500', image: 'https://picsum.photos/seed/gall3/800/800', size: 'medium' },
  { id: 4, title: 'Traditional Sadya', category: 'Sadya', guests: '1200', image: 'https://picsum.photos/seed/gall4/800/1200', size: 'large' },
  { id: 5, title: 'Gourmet Starters', category: 'Food', guests: '-', image: 'https://picsum.photos/seed/gall5/800/600', size: 'small' },
  { id: 6, title: 'Corporate Lunch', category: 'Corporate', guests: '300', image: 'https://picsum.photos/seed/gall6/800/800', size: 'medium' },
  { id: 7, title: 'Beach Wedding', category: 'Weddings', guests: '1500', image: 'https://picsum.photos/seed/gall7/800/600', size: 'small' },
  { id: 8, title: 'Luxury Plating', category: 'Food', guests: '-', image: 'https://picsum.photos/seed/gall8/800/1000', size: 'large' },
]

export function FeaturedGallery() {
  const [activeTab, setActiveTab] = useState('All')

  const filteredItems = galleryItems.filter(item => 
    activeTab === 'All' || item.category === activeTab
  )

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <SectionLabel className="mb-4">OUR WORK</SectionLabel>
          <h2 className="text-[32px] md:text-[40px] font-heading font-700 text-[#0A0A0A] mb-4">
            Events We&apos;re Proud Of
          </h2>
          <p className="text-[#4B5563] text-[18px] max-w-2xl mx-auto font-body">
            Real events, real satisfaction. Browse our portfolio of royal celebrations.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={cn(
                'px-6 py-2 rounded-full font-heading font-600 text-[14px] transition-all border',
                activeTab === cat 
                  ? 'bg-[#E31E24] text-white border-[#E31E24] shadow-md' 
                  : 'bg-white text-[#4B5563] border-[#E5E7EB] hover:border-[#E31E24] hover:text-[#E31E24]'
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid (CSS Columns focus) */}
        <div className="columns-1 sm:columns-2 lg:columns-4 gap-4 space-y-4">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="relative group rounded-xl overflow-hidden cursor-pointer"
              >
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-auto transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-between p-6">
                  <div className="flex justify-between items-start">
                    <span className="bg-[#E31E24] text-white text-[10px] font-heading font-700 px-3 py-1 rounded-full uppercase tracking-widest">
                      {item.category}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                      <Maximize2 size={18} />
                    </div>
                  </div>
                  
                  <div className="text-white">
                    <h3 className="font-heading font-700 text-[18px] mb-1">{item.title}</h3>
                    <div className="flex items-center gap-1.5 opacity-80 text-[12px]">
                      <Users size={12} />
                      <span>{item.guests} Guests</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-16 text-center">
          <Link href="/gallery">
            <Button size="lg" className="px-12">View Full Gallery</Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
