'use client'
import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'
import { Calendar, Award, Users, Star } from 'lucide-react'

const stats = [
  { end: 500, label: 'Events Catered', suffix: '+', icon: Calendar },
  { end: 15, label: 'Years of Excellence', suffix: '+', icon: Award },
  { end: 10000, label: 'Happy Guests', suffix: '+', icon: Users },
  { end: 4.9, label: 'Client Rating', suffix: '/5', icon: Star, decimals: 1 },
]

export function StatsBar() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.4 })

  return (
    <section className="bg-[#FEF2F2] py-20 border-b border-[#E5E7EB]">
      <div className="container mx-auto px-6 max-w-7xl">
        <div
          ref={ref}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
        >
          {stats.map((stat, i) => {
            const Icon = stat.icon
            return (
              <div
                key={i}
                className="flex flex-col items-center justify-center text-center group"
              >
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
                  <Icon size={24} className="text-[#E31E24]" />
                </div>
                <span className="text-[36px] md:text-[48px] font-heading font-700 text-[#E31E24] leading-none mb-2">
                  {inView ? <CountUp end={stat.end} duration={2.5} decimals={stat.decimals || 0} separator="," /> : '0'}
                  {stat.suffix}
                </span>
                <span className="text-[14px] text-[#4B5563] font-body font-400 uppercase tracking-wider">
                  {stat.label}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
