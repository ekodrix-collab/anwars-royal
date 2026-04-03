import type { Metadata } from 'next'
import { FadeUp } from '@/components/ui/FadeUp'
import { ContactCTABanner } from '@/components/sections/ContactCTABanner'
import { WhatsAppCTA } from '@/components/ui/WhatsAppCTA'
import { MapPin, Briefcase } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Join Our Team | Anwar\'s Royal Catering Kerala',
  description: 'We\'re hiring! Join Kerala\'s premier catering team. View open positions and apply via WhatsApp.',
}

const mockJobs = [
  {
    id: 1,
    title: 'Executive Sous Chef',
    type: 'Full-time',
    location: 'Malappuram Base Kitchen',
    desc: 'Looking for an experienced sous chef specializing in traditional Kerala and North Indian cuisine to assist our head chef.',
    reqs: ['5+ years of high-volume banquet experience', 'Expertise in traditional Kerala Sadya', 'Strong team leadership skills'],
  },
  {
    id: 2,
    title: 'Event Catering Manager',
    type: 'Full-time',
    location: 'Kerala (Statewide Travel)',
    desc: 'Seeking a highly organized event manager to oversee on-site food and beverage operations during weddings and corporate events.',
    reqs: ['Degree in Event Management or Hospitality', 'Excellent client communication skills', 'Ability to manage teams of 30+ staff'],
  },
  {
    id: 3,
    title: 'Service Staff / Captain',
    type: 'Part-time',
    location: 'Malappuram & Kochi',
    desc: 'Professional service staff needed for premium events. Must possess excellent etiquette and grooming standards.',
    reqs: ['Prior F&B service experience preferred', 'Good communication skills', 'Willingness to work flexible weekend hours'],
  },
]

export default function CareersPage() {
  return (
    <>
      <section className="pt-32 pb-20 bg-obsidian border-b border-iron">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <FadeUp>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6">
              Build Your Career in <span className="text-gold">Culinary Excellence</span>
            </h1>
            <p className="text-pearl/80 text-lg md:text-xl font-medium leading-relaxed">
              We're always looking for passionate chefs, event managers, and service professionals to join Kerala's premier catering team.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-24 bg-charcoal">
        <div className="container mx-auto px-6 max-w-5xl">
          {mockJobs.length > 0 ? (
            <div className="space-y-8">
              {mockJobs.map((job, i) => (
                <FadeUp key={job.id} delay={i * 0.1}>
                  <div className="bg-obsidian border border-iron p-8 rounded-sm shadow-sm transition-shadow hover:shadow-lg">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6 pb-6 border-b border-iron">
                      <div>
                        <h2 className="text-2xl font-display font-bold text-white mb-3">{job.title}</h2>
                        <div className="flex flex-wrap gap-4 text-sm text-ash font-medium">
                          <span className="flex items-center gap-1.5"><Briefcase size={16} className="text-gold" /> {job.type}</span>
                          <span className="flex items-center gap-1.5"><MapPin size={16} className="text-royal-red" /> {job.location}</span>
                        </div>
                      </div>
                      <WhatsAppCTA 
                        context="careers" 
                        label="Apply via WhatsApp" 
                        className="w-full md:w-auto text-sm bg-obsidian border border-success text-success hover:bg-success hover:text-white"
                      />
                    </div>
                    
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-white font-bold mb-2 tracking-wide">Role Overview</h4>
                        <p className="text-pearl/80 text-sm leading-relaxed">{job.desc}</p>
                      </div>
                      <div>
                        <h4 className="text-white font-bold mb-2 tracking-wide">Requirements</h4>
                        <ul className="list-disc leading-relaxed text-pearl/80 text-sm pl-5 space-y-1">
                          {job.reqs.map((req, j) => (
                            <li key={j}>{req}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          ) : (
            <FadeUp>
              <div className="bg-obsidian border border-iron p-12 rounded-sm text-center">
                <h3 className="text-2xl font-display font-bold text-white mb-4">No Current Openings</h3>
                <p className="text-pearl/80 mb-8 max-w-lg mx-auto">
                  We don't have any specific roles open at the moment, but we are always on the lookout for great talent. Send your CV to us and we'll reach out when a position opens up.
                </p>
                <div className="flex justify-center flex-wrap gap-4">
                  <WhatsAppCTA context="careers" label="Send CV via WhatsApp" />
                  <a href="mailto:careers@anwarsroyal.com" className="inline-flex items-center gap-2 rounded-full border border-white text-white px-6 py-3 font-semibold hover:bg-white hover:text-obsidian transition-colors">
                    Email CV
                  </a>
                </div>
              </div>
            </FadeUp>
          )}
        </div>
      </section>

      <ContactCTABanner />
    </>
  )
}
