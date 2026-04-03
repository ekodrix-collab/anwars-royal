'use client'
import { MessageCircle, Phone } from 'lucide-react'
import Link from 'next/link'

export function ContactCTABanner() {
  return (
    <section className="relative py-24 md:py-32 bg-[#E31E24] overflow-hidden">
      {/* Background Pattern: Subtle Food Icons */}
      <div 
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'%3E%3Cpath d='M30 10c-5.52 0-10 4.48-10 10s4.48 10 10 10 10-4.48 10-10-4.48-10-10-10zm0 16c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z' fill='%23B91419'/%3E%3C/svg%3E")`,
          backgroundSize: '80px 80px',
        }}
      />

      <div className="container mx-auto px-6 max-w-5xl relative z-10 text-center">
        <h2 className="text-[36px] md:text-[48px] font-heading font-700 text-white mb-6 leading-tight">
          Ready to Make Your Event Royal?
        </h2>
        <p className="text-white/80 text-[18px] md:text-[20px] font-body max-w-2xl mx-auto mb-12">
          Get a free quote today — let&apos;s create something unforgettable together.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="https://wa.me/91XXXXXXXXXX"
            target="_blank"
            className="flex items-center justify-center gap-3 bg-white text-[#E31E24] font-heading font-700 text-[18px] h-[64px] px-10 rounded-lg hover:bg-[#FEF2F2] transition-colors shadow-xl"
          >
            <MessageCircle size={24} className="text-[#10B981]" fill="#10B981" />
            WhatsApp Us Now
          </Link>
          <Link
            href="tel:+91XXXXXXXXXX"
            className="flex items-center justify-center gap-3 border-2 border-white text-white font-heading font-700 text-[18px] h-[64px] px-10 rounded-lg hover:bg-white/10 transition-colors"
          >
            <Phone size={24} />
            Call +91 XXXXX
          </Link>
        </div>
        
        <p className="mt-8 text-white/60 text-[14px] font-body">
          Response time: Within 2 hours
        </p>
      </div>
    </section>
  )
}
