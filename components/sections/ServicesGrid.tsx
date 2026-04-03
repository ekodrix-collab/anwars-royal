'use client'
import { motion } from 'framer-motion'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { ArrowRight, Heart, Building2, PartyPopper, Star, UtensilsCrossed, Leaf } from 'lucide-react'
import Link from 'next/link'

const services = [
  {
    id: 'wedding',
    icon: Heart,
    title: 'Wedding Catering',
    desc: 'Traditional banquets, multi-cuisine spreads & live counters for your special day.',
    href: '/services#wedding',
  },
  {
    id: 'corporate',
    icon: Building2,
    title: 'Corporate Events',
    desc: 'Professional catering for conferences, award dinners & product launches.',
    href: '/services#corporate',
  },
  {
    id: 'social',
    icon: PartyPopper,
    title: 'Social Gatherings',
    desc: 'Themed menus for birthdays, anniversaries & intimate family celebrations.',
    href: '/services#social',
  },
  {
    id: 'vip',
    icon: Star,
    title: 'VIP & Celebrity',
    desc: 'Exclusive, discreet, high-end culinary experiences with personal chef service.',
    href: '/services#vip',
  },
  {
    id: 'sadya',
    icon: Leaf,
    title: 'Traditional Sadya',
    desc: 'Authentic 28+ item banana-leaf sadya for Onam, weddings & cultural festivals.',
    href: '/services#sadya',
  },
  {
    id: 'custom',
    icon: UtensilsCrossed,
    title: 'Custom Menus',
    desc: 'Bespoke culinary creations tailored specifically to your unique tastes.',
    href: '/services#custom',
  },
]

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as any } },
}

export function ServicesGrid() {
  return (
    <section id="services" className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="mb-16 text-center">
          <SectionLabel className="mb-4">WHAT WE DO</SectionLabel>
          <h2 className="text-[32px] md:text-[40px] font-heading font-700 text-[#0A0A0A] mb-4">
            Premium Catering for Every Occasion
          </h2>
          <p className="text-[#4B5563] text-[18px] max-w-2xl mx-auto font-body">
            From grand celebrity weddings to intimate gatherings, we set the standard for excellence.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service) => {
            const Icon = service.icon
            return (
              <motion.div key={service.id} variants={itemVariants}>
                <Link href={service.href} className="group block h-full">
                  <div className="bg-white border border-[#E5E7EB] rounded-xl p-8 h-full transition-all duration-300 hover:bg-[#FEF2F2] hover:border-[#E31E24] hover:-translate-y-1 shadow-sm hover:shadow-strong">
                    <div className="w-14 h-14 rounded-full bg-[#FEF2F2] flex items-center justify-center mb-6 group-hover:bg-white transition-colors">
                      <Icon size={28} className="text-[#E31E24]" />
                    </div>
                    <h3 className="text-[24px] font-heading font-600 text-[#0A0A0A] mb-4">
                      {service.title}
                    </h3>
                    <p className="text-[#4B5563] text-[16px] leading-relaxed mb-6 font-body">
                      {service.desc}
                    </p>
                    <div className="flex items-center gap-2 text-[#E31E24] font-heading font-600 text-[14px]">
                      Learn More <ArrowRight size={16} />
                    </div>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
