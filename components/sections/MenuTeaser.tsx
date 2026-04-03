'use client'
import { FadeUp } from '@/components/ui/FadeUp'
import { SectionLabel } from '@/components/ui/SectionLabel'
import Link from 'next/link'
import { Tag } from 'lucide-react'

const highlights = [
  {
    name: 'Thalassery Mutton Dum Biriyani',
    category: 'Signature Dish',
    tag: 'Most Ordered',
    image: 'https://picsum.photos/seed/biryani-r/600/400',
    isVeg: false,
  },
  {
    name: 'Karimeen Pollichathu',
    category: 'Kerala Special',
    tag: "Chef's Pick",
    image: 'https://picsum.photos/seed/fish-r/600/400',
    isVeg: false,
  },
  {
    name: 'Badam Milk & Saffron Kheer',
    category: 'Royal Desserts',
    tag: 'Fan Favourite',
    image: 'https://picsum.photos/seed/dessert-r/600/400',
    isVeg: true,
  },
]

export function MenuTeaser() {
  return (
    <section className="py-20 bg-[#FEF2F2]">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-12">
          <FadeUp>
            <SectionLabel className="justify-center mb-4">OUR CULINARY PROMISE</SectionLabel>
            <h2 className="text-3xl md:text-4xl font-heading font-700 text-[#0A0A0A] mb-4">
              Curated Menus. Premium Ingredients.
            </h2>
            <p className="text-[#4B5563] max-w-xl mx-auto text-base font-body">
              Every dish crafted from locally sourced premium ingredients, traditional spice blends,
              and the masterful hands of our expert chefs.
            </p>
          </FadeUp>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {highlights.map((dish, i) => (
            <FadeUp key={i} delay={0.1 * i}>
              <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-white hover:border-[#E31E24]/25">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Tag badge */}
                  <div className="absolute top-3 left-3 bg-[#E31E24] text-white text-[11px] font-heading font-600 px-2.5 py-1 rounded-full flex items-center gap-1">
                    <Tag size={10} />
                    {dish.tag}
                  </div>
                  {/* Veg indicator */}
                  <div className="absolute top-3 right-3">
                    <div className={`w-5 h-5 border-2 ${dish.isVeg ? 'border-green-500' : 'border-red-500'} rounded-sm flex items-center justify-center bg-white`}>
                      <div className={`w-2.5 h-2.5 rounded-full ${dish.isVeg ? 'bg-green-500' : 'bg-red-500'}`} />
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <span className="text-[11px] font-heading font-600 text-[#E31E24] uppercase tracking-wider block mb-1">{dish.category}</span>
                  <h3 className="font-heading font-700 text-[#0A0A0A] text-base group-hover:text-[#E31E24] transition-colors">{dish.name}</h3>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>

        <div className="text-center">
          <FadeUp delay={0.3}>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 bg-[#E31E24] text-white font-heading font-700 text-sm px-7 py-3.5 rounded-xl hover:bg-[#B91419] transition-colors shadow-sm shadow-[#E31E24]/20"
            >
              View Full Menu
            </Link>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
