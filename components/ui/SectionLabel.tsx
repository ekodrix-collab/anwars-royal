import { cn } from '@/lib/utils'

interface SectionLabelProps {
  children: React.ReactNode
  className?: string
}

export function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <div className={cn(
      'inline-block bg-[#E31E24] text-white text-[12px] font-heading font-700 uppercase tracking-widest px-4 py-2 rounded-lg',
      className
    )}>
      {children}
    </div>
  )
}
