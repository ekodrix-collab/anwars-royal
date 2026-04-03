'use client'
import { motion } from 'framer-motion'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { ArrowRight } from 'lucide-react'

const services = [
  {
    id: 'wedding',
    title: 'Wedding Catering',
    desc: 'Traditional banquets, multi-cuisine spreads, and live counters for your special day.',
    image: 'https://picsum.photos/seed/wedding1/800/600',
  },
  {
    id: 'corporate',
    title: 'Corporate Events',
    desc: 'Professional catering for conferences, galas, and office gatherings.',
    image: 'https://picsum.photos/seed/corp1/800/600',
  },
  {
    id: 'birthday',
    title: 'Social Gatherings',
    desc: 'Customized menus for birthdays, anniversaries, and family reunions.',
    image: 'https://picsum.photos/seed/party1/800/600',
  },
  {
    id: 'vip',
    title: 'Celebrity & VIP',
    desc: 'Exclusive, discreet, and highly personalized culinary experiences.',
    image: 'https://picsum.photos/seed/vip1/800/600',
  },
]

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } }
}

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
}

export function ServicesGrid() {
  return (
    <section id="services" className="py-24 bg-obsidian">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="mb-16 text-center">
          <SectionLabel className="mx-auto text-center justify-center flex">WHAT WE OFFER</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mt-4">
            Every Occasion. Perfectly Served.
          </h2>
        </div>

        <motion.div 
          variants={containerVariants} 
          initial="hidden" 
          whileInView="show" 
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {services.map((service) => (
            <motion.div 
              key={service.id} 
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="group relative overflow-hidden rounded-md h-[400px] cursor-pointer"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${service.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent opacity-80" />
              
              <div className="absolute inset-0 bg-royal-red/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8" />

              <div className="absolute bottom-0 left-0 w-full p-8 transition-transform duration-300 group-hover:-translate-y-4">
                <h3 className="text-2xl font-display font-bold text-white mb-2 relative z-10">{service.title}</h3>
                <p className="text-pearl/90 text-sm mb-4 line-clamp-2 relative z-10">{service.desc}</p>
                <div className="flex items-center text-white font-body text-sm uppercase tracking-widest font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 relative translate-y-4 group-hover:translate-y-0 z-10">
                  <span className="mr-2">Explore Service</span>
                  <ArrowRight size={16} />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
