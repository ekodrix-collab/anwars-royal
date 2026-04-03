'use client'
import { useState } from 'react'
import { FadeUp } from '@/components/ui/FadeUp'
import { Button } from '@/components/ui/Button'
import { WhatsAppCTA } from '@/components/ui/WhatsAppCTA'
import { ContactCTABanner } from '@/components/sections/ContactCTABanner'
import { Download, Check, Leaf } from 'lucide-react'
import { cn } from '@/lib/utils'

const mockMenuItems = [
  { id: '1', name: 'Thalassery Dum Biriyani', desc: 'Short-grain Jeerakasala rice layered with spiced mutton', category: 'Biriyani', dietary_tag: 'non_veg', image_url: 'https://picsum.photos/seed/b1/400/300' },
  { id: '2', name: 'Paneer Butter Masala', desc: 'Cottage cheese chunks in a rich, creamy tomato gravy', category: 'Main Course', dietary_tag: 'veg', image_url: 'https://picsum.photos/seed/p1/400/300' },
  { id: '3', name: 'Meen Pollichathu', desc: 'Karimeen marinated in spices, wrapped and grilled in banana leaf', category: 'Starters', dietary_tag: 'non_veg', image_url: 'https://picsum.photos/seed/m1/400/300' },
  { id: '4', name: 'Elaneer Payasam', desc: 'Tender coconut pudding infused with cardamom', category: 'Desserts', dietary_tag: 'veg', image_url: 'https://picsum.photos/seed/d1/400/300' },
  { id: '5', name: 'Live Appam Counter', desc: 'Hot, lacy appams served with stew', category: 'Live Counters', dietary_tag: 'veg', image_url: 'https://picsum.photos/seed/a1/400/300' },
  { id: '6', name: 'Chicken 65', desc: 'Spicy, deep-fried chicken starter', category: 'Starters', dietary_tag: 'non_veg', image_url: 'https://picsum.photos/seed/c1/400/300' },
]

const packages = [
  {
    id: 'silver',
    name: 'Silver Package',
    tier: 'Essential',
    desc: 'Perfect for intimate gatherings and small family functions up to 100 guests.',
    items: ['Welcome Drink (2 Options)', '2 Starters (Veg/Non-Veg)', '1 Biriyani or Pulao', '2 Main Course Curries', 'Assorted Breads', '1 Dessert', 'Mineral Water'],
    isPopular: false,
  },
  {
    id: 'gold',
    name: 'Gold Package',
    tier: 'Premium',
    desc: 'Our most popular choice, ideal for weddings and mid-sized events up to 300 guests.',
    items: ['Welcome Drink (3 Options)', '4 Starters (2 Veg/ 2 Non-Veg)', '1 Premium Biriyani', '3 Main Course Curries', 'Assorted Breads', 'Salad Bar', '2 Desserts', '1 Live Counter'],
    isPopular: true,
  },
  {
    id: 'platinum',
    name: 'Platinum Package',
    tier: 'Royal',
    desc: 'The ultimate royal feast with full event management support, unlimited guests.',
    items: ['Unlimited Welcome Drinks', '6 Starters (Premium Options)', '2 Royal Biriyanis', '5 Main Course Curries', 'Live Bread Station', 'Elaborate Salad & Fruit Bar', '4 Premium Desserts', '3 Live Counters', 'Dedicated Event Manager'],
    isPopular: false,
  },
]

const categories = ['All', 'Starters', 'Main Course', 'Biriyani', 'Desserts', 'Live Counters', 'Beverages']

export default function MenuPage() {
  const [activeTab, setActiveTab] = useState('All')

  const filteredItems = activeTab === 'All' 
    ? mockMenuItems 
    : mockMenuItems.filter(item => item.category === activeTab)

  return (
    <>
      <section className="pt-32 pb-20 bg-obsidian border-b border-iron">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <FadeUp>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6">
              Curated Menus for <span className="text-gold">Every Occasion</span>
            </h1>
            <p className="text-pearl/80 text-lg md:text-xl font-medium leading-relaxed">
              Our menus blend authentic Kerala flavors with multi-cuisine expertise — crafted fresh, served with precision.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-24 bg-charcoal">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
            <h2 className="text-3xl font-display font-bold text-white">Explore Our Menu</h2>
            <Button variant="outline" className="border-gold text-gold hover:bg-gold hover:text-charcoal gap-2">
              <Download size={18} />
              Download Full Menu PDF
            </Button>
          </div>

          <div className="flex flex-wrap gap-2 mb-12">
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item, i) => (
              <FadeUp key={item.id} delay={0.05 * i}>
                <div className="bg-obsidian border border-iron rounded-sm overflow-hidden group h-full flex flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img 
                      src={item.image_url} 
                      alt={item.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 right-4 bg-obsidian/80 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1.5">
                      {item.dietary_tag === 'veg' ? (
                        <Leaf size={12} className="text-success" />
                      ) : (
                        <div className="h-2 w-2 rounded-full bg-error" />
                      )}
                      <span className="text-xs font-semibold uppercase tracking-wider text-pearl">
                        {item.dietary_tag === 'veg' ? 'Veg' : 'Non-Veg'}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex-grow">
                    <h3 className="text-xl font-display font-bold text-white mb-2">{item.name}</h3>
                    <p className="text-ash text-sm line-clamp-2">{item.desc}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
          
          {filteredItems.length === 0 && (
            <div className="text-center py-20 text-ash text-lg font-display italic">
              No items found in this category.
            </div>
          )}
        </div>
      </section>

      <section className="py-24 bg-obsidian border-t border-iron">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <FadeUp>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
                Event Packages
              </h2>
              <p className="text-pearl/80 text-lg max-w-2xl mx-auto">
                Carefully curated packages designed to provide a comprehensive dining experience for every scale of event.
              </p>
            </FadeUp>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {packages.map((pkg, i) => (
              <FadeUp key={pkg.id} delay={0.1 * i}>
                <div className={cn(
                  "relative bg-charcoal rounded-sm p-8 h-full flex flex-col border",
                  pkg.isPopular ? "border-gold shadow-2xl shadow-gold/5" : "border-iron"
                )}>
                  {pkg.isPopular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gold text-obsidian px-4 py-1 rounded-full text-xs font-accent tracking-widest font-bold uppercase shadow-lg whitespace-nowrap">
                      Most Popular
                    </div>
                  )}
                  
                  <div className="text-center mb-8 border-b border-iron/50 pb-8">
                    <h3 className="text-2xl font-display font-bold text-white mb-2">{pkg.name}</h3>
                    <p className="text-gold font-accent tracking-widest text-[10px] uppercase mb-4">{pkg.tier}</p>
                    <p className="text-ash text-sm">{pkg.desc}</p>
                  </div>

                  <ul className="space-y-4 mb-10 flex-grow">
                    {pkg.items.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <Check size={18} className={cn("shrink-0 mt-0.5", pkg.isPopular ? "text-gold" : "text-royal-red")} />
                        <span className="text-pearl/90 text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <WhatsAppCTA 
                    context="menu" 
                    label={pkg.isPopular ? "Enquire Now" : "Get a Quote"}
                    variant="button"
                    className={cn(
                      "w-full justify-center text-sm mt-auto",
                      !pkg.isPopular && "bg-transparent border border-white text-white hover:bg-white hover:text-obsidian"
                    )}
                  />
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
