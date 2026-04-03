'use client'
import { motion } from 'framer-motion'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { CheckCircle2 } from 'lucide-react'

const features = [
  {
    title: 'Premium Quality',
    desc: 'Exquisite ingredients and culinary artistry in every dish we serve.',
  },
  {
    title: 'Hygiene First',
    desc: 'Strict adherence to international food safety and hygiene standards.',
  },
  {
    title: 'Custom Menus',
    desc: 'Bespoke culinary creations tailored to your specific event theme.',
  },
  {
    title: 'On-Time Service',
    desc: 'Flawless execution and punctual delivery for every royal feast.',
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-24 md:py-32 bg-[#FEF2F2]">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Left Content (40%) */}
          <div className="w-full lg:w-[40%]">
            <SectionLabel className="mb-6">WHY US?</SectionLabel>
            <h2 className="text-[32px] md:text-[40px] font-heading font-700 text-[#0A0A0A] mb-6 leading-tight">
              Excellence is Our Only Standard
            </h2>
            <p className="text-[#4B5563] text-[18px] leading-[1.7] font-body mb-8">
              Since 2008, we&apos;ve been setting the standard for premium catering in Kerala. 
              Our commitment to quality, hygiene, and customer satisfaction has made us 
              the choice of celebrities and corporations.
            </p>
            <div className="pt-6 border-t border-[#E5E7EB]">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#E31E24] flex items-center justify-center text-white font-heading font-700">
                  AR
                </div>
                <div>
                  <p className="text-[#0A0A0A] font-heading font-700 text-[16px]">Anwar S.</p>
                  <p className="text-[#4B5563] text-[14px]">Founder &amp; Executive Chef</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Features (60%) */}
          <div className="w-full lg:w-[60%]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="bg-white p-8 rounded-xl shadow-sm border border-[#E5E7EB] hover:border-[#E31E24] transition-all group"
                >
                  <div className="w-12 h-12 rounded-full bg-[#FEF2F2] flex items-center justify-center mb-6 group-hover:bg-[#E31E24] transition-colors">
                    <CheckCircle2 size={24} className="text-[#E31E24] group-hover:text-white" />
                  </div>
                  <h3 className="text-[18px] font-heading font-700 text-[#0A0A0A] mb-3">
                    {f.title}
                  </h3>
                  <p className="text-[#4B5563] text-[15px] leading-relaxed font-body">
                    {f.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
