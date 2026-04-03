'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, MessageCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Menu', href: '/menu' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => { setIsMobileMenuOpen(false) }, [pathname])

  return (
    <>
      <nav
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-300 bg-white border-b border-[#E5E7EB]',
          isScrolled ? 'h-[80px] shadow-sm' : 'h-[80px]'
        )}
      >
        <div className="container mx-auto px-6 max-w-7xl h-full flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none group shrink-0">
            <span className="text-2xl font-heading font-700 text-[#E31E24] tracking-tight">
              ANWAR&apos;S ROYAL
            </span>
            <span className="text-[10px] font-heading font-500 tracking-[0.25em] text-[#4B5563] uppercase mt-1">
              Catering &amp; Events
            </span>
          </Link>

          {/* Desktop menu */}
          <div className="hidden lg:flex items-center gap-10">
            <div className="flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    'text-[16px] font-heading font-600 transition-colors',
                    pathname === link.href ? 'text-[#E31E24]' : 'text-[#0A0A0A] hover:text-[#E31E24]'
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <Link
              href="https://wa.me/91XXXXXXXXXX"
              target="_blank"
              className="flex items-center gap-2 bg-[#10B981] text-white font-heading font-700 text-[14px] px-6 h-[40px] rounded-lg hover:bg-opacity-90 transition-all shadow-sm"
            >
              <MessageCircle size={18} fill="currentColor" />
              WhatsApp
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden text-[#E31E24] p-1"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open Menu"
          >
            <Menu size={28} />
          </button>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed inset-0 z-[100] flex flex-col bg-white"
          >
            <div className="h-[64px] flex justify-between items-center px-6 border-b border-[#E5E7EB]">
              <Link href="/" className="flex flex-col leading-none">
                <span className="text-xl font-heading font-700 text-[#E31E24]">
                  ANWAR&apos;S ROYAL
                </span>
              </Link>
              <button
                className="text-[#0A0A0A] p-1 border border-gray-100 rounded"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close Menu"
              >
                <X size={28} />
              </button>
            </div>

            <div className="flex flex-col p-6 gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    'block py-4 text-xl font-heading font-700 border-b border-[#F3F4F6]',
                    pathname === link.href ? 'text-[#E31E24]' : 'text-[#0A0A0A]'
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                className="mt-6 flex items-center justify-center gap-2 bg-[#10B981] text-white font-heading font-700 text-lg py-4 rounded-xl"
              >
                <MessageCircle size={24} fill="currentColor" />
                WhatsApp Us Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
