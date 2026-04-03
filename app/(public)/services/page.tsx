import type { Metadata } from 'next'
import { FadeUp } from '@/components/ui/FadeUp'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { WhatsAppCTA } from '@/components/ui/WhatsAppCTA'
import { ContactCTABanner } from '@/components/sections/ContactCTABanner'
import { CheckCircle2 } from 'lucide-react'

export const metadata: Metadata = {
  title: "Catering & Event Services | Anwar's Royal Catering Kerala",
  description: 'Weddings, corporate events, birthdays and VIP gatherings — explore our full range of premium catering and event management services in Kerala.',
}

const servicesList = [
  {
    id: 'wedding-catering',
    title: 'Wedding Catering',
    desc: 'Traditional Kerala spreads, multi-cuisine, live counters, serving from 100 up to 5,000 guests.',
    image: 'https://picsum.photos/seed/wedding-pg/1200/800',
    included: ['Menu Tasting & Customisation', 'Live Interactive Counters', 'Traditional Welcome Drinks', 'Dedicated Event Manager', 'Premium Cutlery & Serveware'],
    context: 'wedding' as const,
  },
  {
    id: 'corporate-events',
    title: 'Corporate Events',
    desc: 'Conference lunches, award dinners, product launches, and branded service designed for professionals.',
    image: 'https://picsum.photos/seed/corp-pg/1200/800',
    included: ['Punctual Service Timelines', 'Catering to Diet Restrictions', 'Branded Waitstaff', 'Coffee/Tea Stations', 'Post-Event Clean Up'],
    context: 'corporate' as const,
  },
  {
    id: 'social-gatherings',
    title: 'Birthday & Social Gatherings',
    desc: 'Themed parties, customized engaging menus, and complete decoration packages.',
    image: 'https://picsum.photos/seed/party-pg/1200/800',
    included: ['Themed Menu Options', 'Kid-Friendly Stations', 'Dessert & Cake Tables', 'Flexible Guest Counts', 'Setup & Decor Support'],
    context: 'birthday' as const,
  },
  {
    id: 'vip-events',
    title: 'Celebrity & VIP Events',
    desc: 'Exclusive setups, personal chef service, and concierge catering with deep discretion.',
    image: 'https://picsum.photos/seed/vip-pg/1200/800',
    included: ['Non-Disclosure Agreements', 'Personal Head Chef', 'Rare Premium Ingredients', 'High-End Plated Service', '24/7 Concierge Support'],
    context: 'general' as const,
  },
  {
    id: 'sadya',
    title: 'Sadya & Traditional Kerala Feasts',
    desc: 'Authentic banana-leaf sadya for weddings, Onam, and cultural festivals.',
    image: 'https://picsum.photos/seed/sadya-pg/1200/800',
    included: ['28+ Traditional Items', 'Authentic Banana Leaf Serving', 'Vastu-Aligned Setup', 'Expert Sadya Staff', 'Payasam Varieties'],
    context: 'menu' as const,
  },
  {
    id: 'outdoor-catering',
    title: 'Off-Site & Outdoor Catering',
    desc: 'Fully equipped mobile kitchen units providing statewide coverage across Kerala.',
    image: 'https://picsum.photos/seed/outdoor-pg/1200/800',
    included: ['Mobile Base Kitchens', 'Statewide Logistics', 'Weather-Proof Setup', 'Waste Management', 'Backup Power Included'],
    context: 'general' as const,
  },
]

export default function ServicesPage() {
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
            <span className="inline-block text-white/80 font-heading font-600 text-xs uppercase tracking-[0.2em] mb-4">Our Services</span>
            <h1 className="text-4xl md:text-5xl font-heading font-700 text-white mb-5">
              Premium Catering &amp; Event Management
            </h1>
            <p className="text-white/85 text-lg leading-relaxed max-w-xl mx-auto">
              From royal weddings to intimate corporate lunches — Anwar&apos;s Royal delivers flawless catering across Kerala.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="space-y-24">
            {servicesList.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                className={`flex flex-col lg:flex-row gap-12 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
              >
                {/* Image */}
                <div className="w-full lg:w-1/2">
                  <FadeUp delay={0.05}>
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    </div>
                  </FadeUp>
                </div>

                {/* Content */}
                <div className="w-full lg:w-1/2">
                  <FadeUp delay={0.15}>
                    <SectionLabel className="mb-3">
                      SERVICE {String(index + 1).padStart(2, '0')}
                    </SectionLabel>
                    <h2 className="text-3xl md:text-4xl font-heading font-700 text-[#0A0A0A] mb-4 mt-3">
                      {service.title}
                    </h2>
                    <p className="text-[#4B5563] text-base mb-8 leading-relaxed">{service.desc}</p>

                    <div className="mb-8">
                      <p className="text-xs font-heading font-700 text-[#E31E24] uppercase tracking-widest mb-4">
                        What&apos;s Included
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {service.included.map((item, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-[#0A0A0A] text-sm">
                            <CheckCircle2 size={16} className="text-[#E31E24] mt-0.5 shrink-0" />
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
