'use client'
import { useState } from 'react'
import { FadeUp } from '@/components/ui/FadeUp'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { WhatsAppCTA } from '@/components/ui/WhatsAppCTA'
import { ContactCTABanner } from '@/components/sections/ContactCTABanner'
import { Download, Check } from 'lucide-react'
import { cn } from '@/lib/utils'

const mockMenuItems = [
  { id: '1', name: 'Thalassery Dum Biriyani', desc: 'Short-grain Jeerakasala rice layered with spiced mutton', category: 'Biriyani', isVeg: false, image_url: 'https://picsum.photos/seed/menu1/400/300' },
  { id: '2', name: 'Paneer Butter Masala', desc: 'Cottage cheese chunks in a rich, creamy tomato gravy', category: 'Main Course', isVeg: true, image_url: 'https://picsum.photos/seed/menu2/400/300' },
  { id: '3', name: 'Meen Pollichathu', desc: 'Karimeen marinated in spices, grilled in banana leaf', category: 'Starters', isVeg: false, image_url: 'https://picsum.photos/seed/menu3/400/300' },
  { id: '4', name: 'Elaneer Payasam', desc: 'Tender coconut pudding infused with cardamom', category: 'Desserts', isVeg: true, image_url: 'https://picsum.photos/seed/menu4/400/300' },
  { id: '5', name: 'Live Appam Counter', desc: 'Hot, lacy appams served with stew', category: 'Live Counters', isVeg: true, image_url: 'https://picsum.photos/seed/menu5/400/300' },
  { id: '6', name: 'Chicken 65', desc: 'Spicy, deep-fried chicken starter — a crowd favourite', category: 'Starters', isVeg: false, image_url: 'https://picsum.photos/seed/menu6/400/300' },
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
    items: ['Welcome Drink (3 Options)', '4 Starters (2 Veg / 2 Non-Veg)', '1 Premium Biriyani', '3 Main Course Curries', 'Assorted Breads', 'Salad Bar', '2 Desserts', '1 Live Counter'],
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

const categories = ['All', 'Starters', 'Main Course', 'Biriyani', 'Desserts', 'Live Counters']

export default function MenuPage() {
  const [activeTab, setActiveTab] = useState('All')

  const filteredItems =
    activeTab === 'All' ? mockMenuItems : mockMenuItems.filter((item) => item.category === activeTab)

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
            <span className="inline-block text-white/80 font-heading font-600 text-xs uppercase tracking-[0.2em] mb-4">Our Culinary Promise</span>
            <h1 className="text-4xl md:text-5xl font-heading font-700 text-white mb-5">
              Curated Menus for Every Occasion
            </h1>
            <p className="text-white/85 text-lg leading-relaxed max-w-xl mx-auto">
              Authentic Kerala flavors with multi-cuisine expertise — crafted fresh, served with precision.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="py-20 bg-[#F9FAFB]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
            <h2 className="text-2xl font-heading font-700 text-[#0A0A0A]">Explore Our Menu</h2>
            <button className="inline-flex items-center gap-2 text-[#E31E24] border border-[#E31E24] font-heading font-600 text-sm px-5 py-2.5 rounded-lg hover:bg-[#E31E24] hover:text-white transition-colors">
              <Download size={16} />
              Download Full Menu PDF
            </button>
          </div>

          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={cn(
                  'px-5 py-2 rounded-full font-heading font-600 text-sm transition-all border',
                  activeTab === cat
                    ? 'bg-[#E31E24] text-white border-[#E31E24]'
                    : 'bg-white border-[#E5E7EB] text-[#4B5563] hover:border-[#E31E24] hover:text-[#E31E24]'
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, i) => (
              <FadeUp key={item.id} delay={0.05 * i}>
                <div className="bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-[#E31E24]/20 transition-all group h-full flex flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Veg/Non-veg dot indicator */}
                    <div className="absolute top-3 right-3 bg-white rounded-sm p-1.5 border-2 border-[#E5E7EB] flex items-center gap-1.5">
                      <div
                        className={`w-2.5 h-2.5 rounded-full ${item.isVeg ? 'bg-green-600' : 'bg-red-600'}`}
                      />
                      <span className="text-[10px] font-heading font-700 text-[#0A0A0A]">
                        {item.isVeg ? 'Veg' : 'Non-Veg'}
                      </span>
                    </div>
                    {/* Category badge */}
                    <div className="absolute bottom-3 left-3 bg-[#E85D5D] text-white text-[10px] font-heading font-700 uppercase tracking-wider px-2.5 py-1 rounded-full">
                      {item.category}
                    </div>
                  </div>
                  <div className="p-5 flex-1">
                    <h3 className="font-heading font-700 text-[#0A0A0A] text-base mb-1.5 group-hover:text-[#E31E24] transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-[#4B5563] text-sm leading-relaxed line-clamp-2">{item.desc}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-20 text-[#6B7280] text-base">
              No items found in this category.
            </div>
          )}
        </div>
      </section>

      {/* Packages */}
      <section className="py-20 bg-white border-t border-[#E5E7EB]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-12">
            <FadeUp>
              <SectionLabel className="justify-center">PACKAGES</SectionLabel>
              <h2 className="text-3xl md:text-4xl font-heading font-700 text-[#0A0A0A] mt-3 mb-4">
                Event Packages
              </h2>
              <p className="text-[#4B5563] text-base max-w-xl mx-auto">
                Carefully curated packages for every scale of event.
              </p>
            </FadeUp>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {packages.map((pkg, i) => (
              <FadeUp key={pkg.id} delay={0.1 * i}>
                <div
                  className={cn(
                    'relative rounded-2xl p-8 h-full flex flex-col border',
                    pkg.isPopular
                      ? 'bg-[#E31E24] border-[#E31E24] text-white shadow-xl shadow-[#E31E24]/20'
                      : 'bg-white border-[#E5E7EB]'
                  )}
                >
                  {pkg.isPopular && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-white text-[#E31E24] px-4 py-1 rounded-full text-xs font-heading font-700 uppercase tracking-wider shadow-sm whitespace-nowrap">
                      Most Popular
                    </div>
                  )}

                  <div className={cn('text-center mb-7 border-b pb-7', pkg.isPopular ? 'border-white/20' : 'border-[#E5E7EB]')}>
                    <h3 className={cn('text-2xl font-heading font-700 mb-1', pkg.isPopular ? 'text-white' : 'text-[#0A0A0A]')}>
                      {pkg.name}
                    </h3>
                    <p className={cn('text-xs font-heading font-600 uppercase tracking-widest mb-3', pkg.isPopular ? 'text-white/70' : 'text-[#E31E24]')}>
                      {pkg.tier}
                    </p>
                    <p className={cn('text-sm', pkg.isPopular ? 'text-white/80' : 'text-[#4B5563]')}>{pkg.desc}</p>
                  </div>

                  <ul className="space-y-3.5 mb-8 flex-grow">
                    {pkg.items.map((item, index) => (
                      <li key={index} className="flex items-start gap-2.5">
                        <Check
                          size={16}
                          className={cn('shrink-0 mt-0.5', pkg.isPopular ? 'text-white/90' : 'text-[#E85D5D]')}
                        />
                        <span className={cn('text-sm', pkg.isPopular ? 'text-white/90' : 'text-[#1F2937]')}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <WhatsAppCTA
                    context="menu"
                    label={pkg.isPopular ? 'Get This Package' : 'Get a Quote'}
                    variant="button"
                    className={cn(
                      'w-full justify-center text-sm mt-auto',
                      pkg.isPopular
                        ? 'bg-white text-[#E31E24] hover:bg-[#FFF1F1]'
                        : ''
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
