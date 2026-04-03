import type { Metadata } from 'next'
import { Poppins, Inter } from 'next/font/google'
import './globals.css'
import LenisProvider from '@/components/providers/LenisProvider'
import GSAPProvider from '@/components/providers/GSAPProvider'
import PageTransition from '@/components/providers/PageTransition'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { WhatsAppCTA } from '@/components/ui/WhatsAppCTA'
import { JsonLd } from '@/components/SEO/JsonLd'
import { createClient } from '@/lib/supabase/server'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-heading',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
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
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body className="bg-white text-[#0A0A0A] font-body selection:bg-[#E31E24] selection:text-white">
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
