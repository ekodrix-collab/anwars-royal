'use client'
import { useState } from 'react'
import { FadeUp } from '@/components/ui/FadeUp'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Button } from '@/components/ui/Button'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitted(true)
    }, 1500)
  }

  return (
    <>
      <section className="pt-32 pb-20 bg-obsidian border-b border-iron">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <FadeUp>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6">
              Let's Plan Your <span className="text-gold">Event</span>
            </h1>
            <p className="text-pearl/80 text-lg md:text-xl font-medium leading-relaxed">
              Get in touch to plan your event with Anwar's Royal Catering. Free consultation available via WhatsApp, phone, or our online inquiry form.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-24 bg-charcoal">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-16">
            
            <div className="w-full lg:w-1/3">
              <FadeUp>
                <SectionLabel>GET IN TOUCH</SectionLabel>
                <h2 className="text-3xl font-display font-bold text-white mt-4 mb-8">
                  We'd love to hear from you
                </h2>
                
                <div className="space-y-8 mb-12">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-full bg-obsidian border border-iron flex items-center justify-center shrink-0">
                      <Phone className="text-royal-red" size={20} />
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-1">Phone & WhatsApp</h4>
                      <p className="text-ash text-sm mb-1">+91 98765 43210</p>
                      <p className="text-ash text-sm">+91 98765 01234</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-full bg-obsidian border border-iron flex items-center justify-center shrink-0">
                      <Mail className="text-royal-red" size={20} />
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-1">Email</h4>
                      <p className="text-ash text-sm">hello@anwarsroyal.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-full bg-obsidian border border-iron flex items-center justify-center shrink-0">
                      <MapPin className="text-royal-red" size={20} />
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-1">Headquarters</h4>
                      <p className="text-ash text-sm">123 Royal Catering Hub,<br />Malappuram, Kerala, India</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-full bg-obsidian border border-iron flex items-center justify-center shrink-0">
                      <Clock className="text-royal-red" size={20} />
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-1">Business Hours</h4>
                      <p className="text-ash text-sm">Mon - Sat: 9:00 AM - 8:00 PM<br />Sunday: 10:00 AM - 4:00 PM</p>
                    </div>
                  </div>
                </div>

              </FadeUp>
            </div>

            <div className="w-full lg:w-2/3">
              <FadeUp delay={0.2}>
                <div className="bg-obsidian border border-iron p-8 md:p-12 rounded-sm shadow-2xl">
                  <h3 className="text-2xl font-display font-bold text-white mb-8">Send an Enquiry</h3>
                  
                  {submitted ? (
                    <div className="bg-[#2ECC71]/10 border border-[#2ECC71]/30 p-8 rounded-sm text-center">
                      <h4 className="text-[#2ECC71] text-xl font-bold mb-2">Thank you!</h4>
                      <p className="text-pearl/90">Your enquiry has been received. Our team will contact you shortly.</p>
                      <Button className="mt-8" onClick={() => setSubmitted(false)}>Send Another Message</Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label htmlFor="name" className="text-sm font-semibold text-pearl/80">Full Name *</label>
                          <input required type="text" id="name" className="w-full bg-charcoal border border-iron rounded-sm px-4 py-3 text-white focus:outline-none focus:border-royal-red transition-colors" placeholder="John Doe" />
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="phone" className="text-sm font-semibold text-pearl/80">Phone Number *</label>
                          <input required type="tel" id="phone" className="w-full bg-charcoal border border-iron rounded-sm px-4 py-3 text-white focus:outline-none focus:border-royal-red transition-colors" placeholder="+91 98765 43210" />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label htmlFor="eventType" className="text-sm font-semibold text-pearl/80">Event Type *</label>
                          <select required id="eventType" className="w-full bg-charcoal border border-iron rounded-sm px-4 py-3 text-white focus:outline-none focus:border-royal-red transition-colors appearance-none">
                            <option value="" disabled selected>Select Event Type</option>
                            <option value="wedding">Wedding</option>
                            <option value="corporate">Corporate Event</option>
                            <option value="birthday">Birthday/Social</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label htmlFor="date" className="text-sm font-semibold text-pearl/80">Event Date</label>
                            <input type="date" id="date" className="w-full bg-charcoal border border-iron rounded-sm px-4 py-3 text-white focus:outline-none focus:border-royal-red transition-colors [color-scheme:dark]" />
                          </div>
                          <div className="space-y-2">
                            <label htmlFor="guests" className="text-sm font-semibold text-pearl/80">Guests</label>
                            <input type="number" id="guests" className="w-full bg-charcoal border border-iron rounded-sm px-4 py-3 text-white focus:outline-none focus:border-royal-red transition-colors" placeholder="100" min="50" />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="message" className="text-sm font-semibold text-pearl/80">Message / Requirements</label>
                        <textarea id="message" rows={5} className="w-full bg-charcoal border border-iron rounded-sm px-4 py-3 text-white focus:outline-none focus:border-royal-red transition-colors resize-none" placeholder="Tell us about your event..."></textarea>
                      </div>

                      <Button type="submit" disabled={isSubmitting} className="w-full md:w-auto mt-4 px-12">
                        {isSubmitting ? 'Sending...' : 'Submit Enquiry'}
                      </Button>
                    </form>
                  )}
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>
      
      <section className="h-[400px] w-full bg-charcoal relative">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125322.42732924151!2d75.98686!3d11.073836!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba64a9be2baee9d%3A0xc665799bfb0ab01e!2sMalappuram%2C%20Kerala!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
          className="w-full h-full grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy"
        ></iframe>
      </section>
    </>
  )
}
