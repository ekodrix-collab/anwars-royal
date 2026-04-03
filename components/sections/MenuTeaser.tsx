'use client'
import { FadeUp } from '@/components/ui/FadeUp'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'

const highlights = [
  {
    name: 'Thalassery Mutton Dum Biriyani',
    category: 'Signature Dish',
    image: 'https://picsum.photos/seed/biriyani/600/400',
  },
  {
    name: 'Karimeen Pollichathu',
    category: 'Kerala Special',
    image: 'https://picsum.photos/seed/fish/600/400',
  },
  {
    name: 'Badam Milk & Saffron Kheer',
    category: 'Royal Desserts',
    image: 'https://picsum.photos/seed/dessert/600/400',
  },
]

export function MenuTeaser() {
  return (
    <section className="py-24 bg-royal-red-deep relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-royal-red rounded-full blur-[120px] opacity-30 -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-obsidian rounded-full blur-[150px] opacity-40 translate-y-1/2 -translate-x-1/3 pointer-events-none" />
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <FadeUp>
            <SectionLabel className="mx-auto text-gold-light opacity-90 text-center flex justify-center">OUR CULINARY PROMISE</SectionLabel>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mt-4 mb-6">
              Curated Menus. Royal Ingredients.
            </h2>
            <p className="text-pearl/90 max-w-2xl mx-auto text-lg pt-2 font-medium">
              Every dish is crafted from locally sourced premium ingredients, traditional spice blends, and the masterful hands of our head chefs.
            </p>
          </FadeUp>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {highlights.map((dish, i) => (
            <FadeUp key={i} delay={0.1 * i}>
              <div className="group cursor-pointer">
                <div className="relative aspect-[4/3] rounded-sm overflow-hidden mb-6 bg-charcoal border border-white/10 shadow-2xl">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent opacity-80" />
                </div>
                <div className="text-center">
                  <span className="text-gold-light text-[10px] font-accent uppercase tracking-widest block mb-2 font-semibold">
                    {dish.category}
                  </span>
                  <h3 className="text-xl font-display font-bold text-white group-hover:text-gold-light transition-colors">
                    {dish.name}
                  </h3>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>

        <div className="text-center flex justify-center">
          <FadeUp delay={0.4}>
            <Link href="/menu">
              <Button variant="ghost" className="border-gold-light text-gold-light hover:bg-gold-light hover:text-royal-red-deep">
                View Full Menu
              </Button>
            </Link>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
