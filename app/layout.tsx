import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Sans, Cinzel } from 'next/font/google'
import './globals.css'
import LenisProvider from '@/components/providers/LenisProvider'
import GSAPProvider from '@/components/providers/GSAPProvider'
import PageTransition from '@/components/providers/PageTransition'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { WhatsAppCTA } from '@/components/ui/WhatsAppCTA'
import { JsonLd } from '@/components/SEO/JsonLd'
import { createClient } from '@/lib/supabase/server'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '600', '700'],
  variable: '--font-display',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
})

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-accent',
})

export const metadata: Metadata = {
  title: "Anwar's Royal Catering & Events | Premium Catering in Kerala",
  description: "Kerala's most trusted premium catering and events company. From royal weddings to corporate galas — Anwar's Royal delivers extraordinary experiences.",
  keywords: ['premium catering Kerala', 'wedding catering Malappuram', 'catering services Kerala', 'event management Kerala', 'sadya catering', 'corporate event catering Kerala'],
  authors: [{ name: "Anwar's Royal Catering & Events" }],
  openGraph: {
    title: "Anwar's Royal Catering & Events | Premium Catering in Kerala",
    description: "Kerala's most trusted premium catering and events company. From royal weddings to corporate galas.",
    url: 'https://anwarsroyal.com',
    siteName: "Anwar's Royal Catering & Events",
    images: [
      {
        url: '/og-default.jpg',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Anwar's Royal Catering & Events | Premium Catering in Kerala",
    description: "Kerala's most trusted premium catering and events company.",
    images: ['/og-default.jpg'],
  },
  icons: {
    icon: '/favicon.ico',
  },
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data: settings } = await supabase.from('site_settings').select('*').single()

  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable} ${cinzel.variable}`}>
      <body className="bg-obsidian text-pearl font-body selection:bg-royal-red selection:text-white">
        <JsonLd settings={settings || {}} />
        <LenisProvider>
          <GSAPProvider>
            <Navbar />
            <PageTransition>
              <main className="min-h-screen">
                {children}
              </main>
            </PageTransition>
            <Footer />
            <WhatsAppCTA variant="fab" />
          </GSAPProvider>
        </LenisProvider>
      </body>
    </html>
  )
}
