'use client'
import Link from 'next/link'
import { MapPin, Phone, Mail, Clock, LayoutGrid, Square, PlaySquare } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#0A0A0A] text-[#E5E7EB] pt-20">
      <div className="container mx-auto px-6 max-w-7xl pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Column 1: Brand */}
          <div>
            <Link href="/" className="flex flex-col leading-none mb-6">
              <span className="text-2xl font-heading font-700 text-white tracking-tight">
                ANWAR&apos;S <span className="text-[#E31E24]">ROYAL</span>
              </span>
              <span className="text-[10px] font-heading font-500 tracking-[0.25em] text-[#9CA3AF] uppercase mt-1">
                Catering &amp; Events
              </span>
            </Link>
            <p className="text-[14px] leading-relaxed mb-6 font-body text-[#9CA3AF]">
              Kerala&apos;s finest catering since 2008. From royal weddings 
              to corporate galas, we deliver extraordinary culinary experiences.
            </p>
            <div className="flex gap-4">
              {[LayoutGrid, Square, PlaySquare].map((Icon, i) => (
                <Link 
                  key={i} 
                  href="#" 
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#E31E24] hover:text-white transition-all text-[#9CA3AF]"
                >
                  <Icon size={18} />
                </Link>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white font-heading font-700 text-[18px] mb-6">Quick Links</h4>
            <ul className="space-y-4 font-body text-[15px]">
              {['Home', 'About', 'Services', 'Gallery', 'Contact', 'Careers'].map((link) => (
                <li key={link}>
                  <Link href={`/${link.toLowerCase()}`} className="hover:text-[#E31E24] transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 className="text-white font-heading font-700 text-[18px] mb-6">Our Services</h4>
            <ul className="space-y-4 font-body text-[15px]">
              {['Wedding Catering', 'Corporate Events', 'VIP Events', 'Traditional Sadya', 'Custom Menus'].map((service) => (
                <li key={service}>
                  <Link href="/services" className="hover:text-[#E31E24] transition-colors">
                    {service}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link href="/menu" className="text-[#E31E24] font-heading font-600 hover:underline">
                  Download Menu PDF
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="text-white font-heading font-700 text-[18px] mb-6">Contact Us</h4>
            <ul className="space-y-5 font-body text-[14px]">
              <li className="flex gap-3">
                <MapPin size={18} className="text-[#E31E24] shrink-0" />
                <span>Anwar&apos;s Royal Buildings,<br />Calicut Road, Malappuram, Kerala</span>
              </li>
              <li className="flex gap-3">
                <Phone size={18} className="text-[#E31E24] shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex gap-3">
                <Mail size={18} className="text-[#E31E24] shrink-0" />
                <span>info@anwarsroyal.com</span>
              </li>
              <li className="flex gap-3">
                <Clock size={18} className="text-[#E31E24] shrink-0" />
                <span>Mon – Sat: 9 AM – 8 PM<br />Sunday: 10 AM – 4 PM</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-[#000000] py-8 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-7xl flex flex-col md:flex-row justify-between items-center gap-4 text-[13px] text-[#9CA3AF] font-body text-center">
          <p>© {currentYear} Anwar&apos;s Royal Catering &amp; Events. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            <span>Website by <span className="text-white">Ekodrix</span></span>
          </div>
        </div>
      </div>
    </footer>
  )
}
