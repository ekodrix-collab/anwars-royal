'use client'
import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'

const stats = [
  { end: 500, label: 'Events Catered', suffix: '+' },
  { end: 15, label: 'Years of Excellence', suffix: '+' },
  { end: 10000, label: 'Happy Guests', suffix: '+' },
  { end: 1, label: 'Rated Caterer in Kerala', prefix: '#' },
]

export function StatsBar() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 })

  return (
    <section className="bg-charcoal py-16 border-y border-iron">
      <div className="container mx-auto px-6 max-w-7xl">
        <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-px md:bg-gold/20">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center justify-center py-4 bg-charcoal">
              <span className="text-4xl md:text-5xl font-display font-bold text-gold mb-2 flex items-center">
                {stat.prefix}
                {inView ? <CountUp end={stat.end} duration={2.5} separator="," /> : '0'}
                {stat.suffix}
              </span>
              <span className="text-sm text-pearl font-body uppercase tracking-wider text-center">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
