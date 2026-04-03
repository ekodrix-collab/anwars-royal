import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function buildWhatsAppUrl(context: string = 'general', customMessage?: string) {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER
  
  const messages: Record<string, string> = {
    general:    "Hi Anwar's Royal, I'd like to enquire about catering services.",
    wedding:    "Hi, I'm interested in wedding catering. Can you share details and pricing?",
    corporate:  "Hi, I need catering for a corporate event. Please share your packages.",
    birthday:   "Hi, I'm planning a birthday event and need catering. Can we discuss?",
    menu:       "Hi, I'd like to know more about your menu and packages.",
    careers:    "Hi, I'd like to apply for a position at Anwar's Royal Catering.",
  }

  const msg = encodeURIComponent(customMessage || messages[context] || messages.general)
  return `https://wa.me/${number}?text=${msg}`
}

export function formatDate(date: string | Date) {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(date))
}
