import Link from 'next/link'
import { MapPin, Phone, Mail } from 'lucide-react'

// Brand icons removed from lucide-react — using inline SVGs
function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
    </svg>
  )
}
function FacebookIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  )
}
function XIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  )
}

export function Footer() {
  return (
    <footer className="bg-charcoal border-t-4 border-t-royal-red pt-16 pb-8">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <Link href="/" className="text-3xl font-display font-bold text-white tracking-widest block mb-6">
              ANWAR'S <span className="text-royal-red">ROYAL</span>
            </Link>
            <p className="text-ash mb-8 text-sm leading-relaxed max-w-sm">
              Kerala's most trusted premium catering and events company. From intimate family celebrations to grand wedding banquets.
            </p>
            <div className="flex gap-4">
              <a href="#" aria-label="Instagram" className="h-10 w-10 flex items-center justify-center rounded-full border border-iron text-pearl hover:bg-royal-red hover:border-royal-red transition-all">
                <InstagramIcon size={18} />
              </a>
              <a href="#" aria-label="Facebook" className="h-10 w-10 flex items-center justify-center rounded-full border border-iron text-pearl hover:bg-royal-red hover:border-royal-red transition-all">
                <FacebookIcon size={18} />
              </a>
              <a href="#" aria-label="Twitter" className="h-10 w-10 flex items-center justify-center rounded-full border border-iron text-pearl hover:bg-royal-red hover:border-royal-red transition-all">
                <XIcon size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gold font-accent tracking-widest text-sm font-semibold mb-6 uppercase">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link href="/services" className="text-pearl hover:text-royal-red transition-colors text-sm">Our Services</Link></li>
              <li><Link href="/menu" className="text-pearl hover:text-royal-red transition-colors text-sm">Curated Menus</Link></li>
              <li><Link href="/gallery" className="text-pearl hover:text-royal-red transition-colors text-sm">Event Gallery</Link></li>
              <li><Link href="/about" className="text-pearl hover:text-royal-red transition-colors text-sm">Our Story</Link></li>
              <li><Link href="/careers" className="text-pearl hover:text-royal-red transition-colors text-sm">Careers</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-gold font-accent tracking-widest text-sm font-semibold mb-6 uppercase">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-pearl">
                <MapPin size={18} className="text-royal-red shrink-0 mt-0.5" />
                <span>Malappuram, Kerala, India</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-pearl">
                <Phone size={18} className="text-royal-red shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-pearl">
                <Mail size={18} className="text-royal-red shrink-0" />
                <span>hello@anwarsroyal.com</span>
              </li>
            </ul>
          </div>

          {/* Business Hours */}
          <div>
            <h4 className="text-gold font-accent tracking-widest text-sm font-semibold mb-6 uppercase">Business Hours</h4>
            <ul className="space-y-4 text-sm text-pearl">
              <li className="flex justify-between border-b border-iron pb-2">
                <span>Mon - Sat</span>
                <span>9:00 AM - 8:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-iron pb-2">
                <span>Sunday</span>
                <span>10:00 AM - 4:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-iron flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-ash">
          <p>&copy; {new Date().getFullYear()} Anwar's Royal Catering & Events. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-pearl transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-pearl transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
