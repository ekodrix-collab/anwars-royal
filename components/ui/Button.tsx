import { cn } from '@/lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost' | 'white-red'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
  className?: string
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  className,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 font-heading font-700 rounded-xl transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E31E24] focus-visible:ring-offset-2 disabled:opacity-50'

  const variants = {
    primary: 'bg-[#E31E24] text-white hover:bg-[#B91419] shadow-sm shadow-[#E31E24]/25',
    outline: 'border-2 border-[#E31E24] text-[#E31E24] hover:bg-[#E31E24] hover:text-white',
    ghost:   'text-[#E31E24] hover:text-[#B91419] underline-offset-2 hover:underline',
    'white-red': 'bg-white text-[#E31E24] hover:bg-[#FEF2F2] shadow-sm',
  }

  const sizes = {
    sm: 'text-xs px-4 py-2',
    md: 'text-sm px-5 py-2.5',
    lg: 'text-sm px-7 py-3.5',
  }

  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </button>
  )
}
