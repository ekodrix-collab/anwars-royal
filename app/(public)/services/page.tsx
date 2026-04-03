import type { Metadata } from 'next'
import { FadeUp } from '@/components/ui/FadeUp'
import { WhatsAppCTA } from '@/components/ui/WhatsAppCTA'
import { ContactCTABanner } from '@/components/sections/ContactCTABanner'
import { CheckCircle2 } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Catering & Event Services | Anwar\'s Royal Catering Kerala',
  description: 'Weddings, corporate events, birthdays and VIP gatherings — explore our full range of premium catering and event management services in Kerala.',
}

const servicesList = [
  {
    id: 'wedding-catering',
    title: 'Wedding Catering',
    desc: 'Traditional Kerala spreads, multi-cuisine, live counters, serving from 100 up to 5,000 guests.',
    image: 'https://picsum.photos/seed/wedding1/1200/800',
    included: ['Menu Tasting & Customisation', 'Live Interactive Counters', 'Traditional Welcome Drinks', 'Dedicated Event Manager', 'Premium Cutlery & Serveware'],
    context: 'wedding' as const,
  },
  {
    id: 'corporate-events',
    title: 'Corporate Events',
    desc: 'Conference lunches, award dinners, product launches, and branded service designed for professionals.',
    image: 'https://picsum.photos/seed/corp2/1200/800',
    included: ['Punctual Service Timelines', 'Catering to Diet Restrictions', 'Branded Waitstaff', 'Coffee/Tea Stations', 'Post-Event Clean Up'],
    context: 'corporate' as const,
  },
  {
    id: 'social-gatherings',
    title: 'Birthday & Social Gatherings',
    desc: 'Themed parties, customized engaging menus, and complete decoration packages.',
    image: 'https://picsum.photos/seed/party2/1200/800',
    included: ['Themed Menu Options', 'Kid-Friendly Stations', 'Dessert & Cake Tables', 'Flexible Guest Counts', 'Setup & Decor Support'],
    context: 'birthday' as const,
  },
  {
    id: 'vip-events',
    title: 'Celebrity & VIP Events',
    desc: 'Exclusive setups, personal chef service, and concierge catering with deep discretion.',
    image: 'https://picsum.photos/seed/vip2/1200/800',
    included: ['Non-Disclosure Agreements', 'Personal Head Chef', 'Rare Premium Ingredients', 'High-End Plated Service', '24/7 Concierge Support'],
    context: 'general' as const,
  },
  {
    id: 'sadya',
    title: 'Sadya & Traditional Kerala Feasts',
    desc: 'Authentic banana-leaf sadya for weddings, Onam, and cultural festivals.',
    image: 'https://picsum.photos/seed/sadya/1200/800',
    included: ['28+ Traditional Items', 'Authentic Banana Leaf Serving', 'Vastu-Aligned Setup', 'Expert Sadya Staff', 'Payasam Varieties'],
    context: 'menu' as const,
  },
  {
    id: 'outdoor-catering',
    title: 'Off-Site & Outdoor Catering',
    desc: 'Fully equipped mobile kitchen units providing statewide coverage across Kerala.',
    image: 'https://picsum.photos/seed/outdoor/1200/800',
    included: ['Mobile Base Kitchens', 'Statewide Logistics', 'Weather-Proof Setup', 'Waste Management', 'Backup Power Included'],
    context: 'general' as const,
  },
]

export default function ServicesPage() {
  return (
    <>
      <section className="pt-32 pb-20 bg-obsidian border-b border-iron">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <FadeUp>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6">
              Premium Catering & <span className="text-gold">Event Management</span>
            </h1>
            <p className="text-pearl/80 text-lg md:text-xl font-medium leading-relaxed">
              From royal weddings with 2,000 guests to intimate corporate lunches — Anwar's Royal Catering delivers flawless, customized catering experiences across Kerala.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-24 bg-charcoal">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="space-y-32">
            {servicesList.map((service, index) => (
              <div key={service.id} id={service.id} className={`flex flex-col lg:flex-row gap-12 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
                <div className="w-full lg:w-1/2">
                  <FadeUp delay={0.1}>
                    <div className="relative aspect-[4/3] rounded-sm overflow-hidden border border-iron/50 shadow-2xl">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 to-transparent opacity-80" />
                    </div>
                  </FadeUp>
                </div>
                
                <div className="w-full lg:w-1/2">
                  <FadeUp delay={0.2}>
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">{service.title}</h2>
                    <p className="text-pearl/80 text-lg mb-8 leading-relaxed">
                      {service.desc}
                    </p>
                    
                    <div className="mb-10">
                      <h4 className="text-gold font-accent tracking-widest text-[11px] font-semibold mb-4 uppercase">What's Included</h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {service.included.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-pearl/90 text-sm">
                            <CheckCircle2 size={16} className="text-royal-red mt-0.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <WhatsAppCTA 
                      context={service.context} 
                      label={`Get a Quote for ${service.title.split(' ')[0]}`}
                      className="w-full sm:w-auto"
                    />
                  </FadeUp>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTABanner />
    </>
  )
}
