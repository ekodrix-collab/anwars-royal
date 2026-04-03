'use client'
import { FadeUp } from '@/components/ui/FadeUp'

function InstagramIcon({ size = 24, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
    </svg>
  )
}

const images = [
  'https://picsum.photos/seed/social1/400/400',
  'https://picsum.photos/seed/social2/400/400',
  'https://picsum.photos/seed/social3/400/400',
  'https://picsum.photos/seed/social4/400/400',
  'https://picsum.photos/seed/social5/400/400',
  'https://picsum.photos/seed/social6/400/400',
]

export function SocialFeedTeaser() {
  return (
    <section className="py-24 bg-obsidian border-t border-iron">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-12">
          <FadeUp>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-white flex items-center justify-center gap-3">
              <InstagramIcon className="text-royal-red" size={24} /> 
              Follow Our Journey
            </h2>
            <p className="text-pearl/70 mt-3 font-accent tracking-widest text-sm uppercase">@anwarsroyalcatering</p>
          </FadeUp>
        </div>

        <FadeUp delay={0.2}>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-4">
            {images.map((img, i) => (
              <a 
                key={i} 
                href="#" 
                target="_blank" 
                rel="noreferrer"
                className="group block relative aspect-square overflow-hidden bg-charcoal rounded-sm"
              >
                <img 
                  src={img} 
                  alt="Instagram feed image" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-royal-red/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                  <InstagramIcon className="text-white transform scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300 delay-100" size={32} />
                </div>
              </a>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
