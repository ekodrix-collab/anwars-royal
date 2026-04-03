'use client'
import { MessageCircle } from 'lucide-react'
import { buildWhatsAppUrl, cn } from '@/lib/utils'
import { motion } from 'framer-motion'

interface WhatsAppCTAProps {
  context?: 'general' | 'wedding' | 'corporate' | 'birthday' | 'menu' | 'careers'
  label?: string
  variant?: 'button' | 'fab'
  className?: string
}

export function WhatsAppCTA({ 
  context = 'general', 
  label = 'Enquire on WhatsApp',
  variant = 'button',
  className 
}: WhatsAppCTAProps) {
  const href = buildWhatsAppUrl(context)

  if (variant === 'fab') {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className={cn(
          "fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg",
          className
        )}
        aria-label="Contact us on WhatsApp"
      >
        <MessageCircle size={28} />
      </motion.a>
    )
  }

  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-body font-semibold text-white transition-transform hover:scale-105",
        className
      )}
    >
      <MessageCircle size={20} />
      {label}
    </a>
  )
}
