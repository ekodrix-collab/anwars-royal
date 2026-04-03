import { HeroSection } from '@/components/sections/HeroSection'
import { StatsBar } from '@/components/sections/StatsBar'
import { ServicesGrid } from '@/components/sections/ServicesGrid'
import { FeaturedGallery } from '@/components/sections/FeaturedGallery'
import { WhyChooseUs } from '@/components/sections/WhyChooseUs'
import { MenuTeaser } from '@/components/sections/MenuTeaser'
import { TestimonialsCarousel } from '@/components/sections/TestimonialsCarousel'
import { SocialFeedTeaser } from '@/components/sections/SocialFeedTeaser'
import { ContactCTABanner } from '@/components/sections/ContactCTABanner'

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <ServicesGrid />
      <FeaturedGallery />
      <WhyChooseUs />
      <MenuTeaser />
      <TestimonialsCarousel />
      <SocialFeedTeaser />
      <ContactCTABanner />
    </>
  )
}
