'use client'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface SectionLabelProps {
  children: React.ReactNode
  className?: string
}

export function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <motion.span
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className={cn(
        'font-accent text-[11px] font-semibold text-gold tracking-[0.25em] uppercase block mb-4',
        className
      )}
    >
      {children}
    </motion.span>
  )
}
