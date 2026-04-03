'use client'
import { FadeUp } from '@/components/ui/FadeUp'
import { WhatsAppCTA } from '@/components/ui/WhatsAppCTA'

export function ContactCTABanner() {
  return (
    <section className="py-24 relative overflow-hidden bg-royal-red-deep">
      <div 
        className="absolute inset-0 opacity-10 mix-blend-overlay"
        style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")' }}
      />
      
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
        <FadeUp>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6 leading-tight">
            Ready to Make Your Event Legendary?
          </h2>
          <p className="text-pearl/90 text-lg md:text-xl mb-10 font-medium">
            Get a free consultation and customized quote in 24 hours. Our royal event planners are ready to assist you.
          </p>
          
          <div className="flex justify-center">
            <WhatsAppCTA 
              label="WhatsApp Us Now" 
              className="bg-white text-royal-red hover:bg-gold-light hover:text-obsidian shadow-2xl"
            />
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
