'use client'
import { useState } from 'react'
import { FadeUp } from '@/components/ui/FadeUp'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Button } from '@/components/ui/Button'
import { MapPin, Phone, Mail, Clock, CheckCircle } from 'lucide-react'
import { WhatsAppCTA } from '@/components/ui/WhatsAppCTA'

const inputClass =
  'w-full bg-white border border-[#E5E7EB] rounded-lg px-4 py-3 text-[#0A0A0A] text-sm placeholder-[#9CA3AF] focus:outline-none focus:border-[#E31E24] focus:ring-1 focus:ring-[#E31E24] transition-colors'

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
      {/* Hero */}
      <section className="pt-32 pb-20 bg-[#E31E24] relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.05] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'%3E%3Ccircle cx='30' cy='30' r='8' fill='white'/%3E%3Ccircle cx='10' cy='10' r='4' fill='white'/%3E%3Ccircle cx='50' cy='50' r='4' fill='white'/%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px',
          }}
        />
        <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
          <FadeUp>
            <span className="inline-block text-white/80 font-heading font-600 text-xs uppercase tracking-[0.2em] mb-4">Get In Touch</span>
            <h1 className="text-4xl md:text-5xl font-heading font-700 text-white mb-5">
              Let&apos;s Plan Your Event
            </h1>
            <p className="text-white/85 text-lg leading-relaxed max-w-xl mx-auto">
              Get a free consultation via WhatsApp, phone, or our inquiry form.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-[#F9FAFB]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Left — Info */}
            <div className="w-full lg:w-1/3">
              <FadeUp>
                <div className="bg-white rounded-2xl border border-[#E5E7EB] p-8 mb-6">
                  <h2 className="text-xl font-heading font-700 text-[#0F0F0F] mb-6">Contact Info</h2>
                  <div className="space-y-6">
                    {[
                      { icon: Phone, label: 'Phone & WhatsApp', lines: ['+91 98765 43210', '+91 98765 01234'] },
                      { icon: Mail, label: 'Email', lines: ['hello@anwarsroyal.com'] },
                      { icon: MapPin, label: 'Headquarters', lines: ['Malappuram, Kerala, India'] },
                      { icon: Clock, label: 'Business Hours', lines: ['Mon – Sat: 9 AM – 8 PM', 'Sunday: 10 AM – 4 PM'] },
                    ].map(({ icon: Icon, label, lines }) => (
                      <div key={label} className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-xl bg-[#FEF2F2] flex items-center justify-center shrink-0">
                          <Icon size={18} className="text-[#E31E24]" />
                        </div>
                        <div>
                          <p className="font-heading font-700 text-[#0A0A0A] text-sm mb-1">{label}</p>
                          {lines.map((l) => (
                            <p key={l} className="text-[#4B5563] text-sm">{l}</p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <WhatsAppCTA className="w-full justify-center" label="WhatsApp Us Directly" />
              </FadeUp>
            </div>

            {/* Right — Form */}
            <div className="w-full lg:w-2/3">
              <FadeUp delay={0.15}>
                <div className="bg-white rounded-2xl border border-[#E5E7EB] p-8 md:p-10 shadow-sm">
                  <h3 className="text-2xl font-heading font-700 text-[#0A0A0A] mb-7">Get Your Free Quote</h3>

                  {submitted ? (
                    <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
                      <CheckCircle size={40} className="text-green-500 mx-auto mb-4" />
                      <h4 className="text-green-700 font-heading font-700 text-xl mb-2">Thank you!</h4>
                      <p className="text-green-600 text-sm">Your enquiry has been received. Our team will contact you within 24 hours.</p>
                      <Button className="mt-6" onClick={() => setSubmitted(false)}>Send Another Message</Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="name" className="block text-sm font-heading font-600 text-[#0A0A0A] mb-1.5">Full Name *</label>
                          <input required type="text" id="name" className={inputClass} placeholder="e.g. Ahmed Khan" />
                        </div>
                        <div>
                          <label htmlFor="phone" className="block text-sm font-heading font-600 text-[#1F2937] mb-1.5">Phone Number *</label>
                          <input required type="tel" id="phone" className={inputClass} placeholder="+91 98765 43210" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="eventType" className="block text-sm font-heading font-600 text-[#1F2937] mb-1.5">Event Type *</label>
                          <select required id="eventType" className={inputClass}>
                            <option value="" disabled>Select Event Type</option>
                            <option value="wedding">Wedding</option>
                            <option value="corporate">Corporate Event</option>
                            <option value="birthday">Birthday / Social</option>
                            <option value="sadya">Sadya / Traditional</option>
                            <option value="vip">VIP / Celebrity</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="date" className="block text-sm font-heading font-600 text-[#1F2937] mb-1.5">Event Date</label>
                            <input type="date" id="date" className={inputClass} />
                          </div>
                          <div>
                            <label htmlFor="guests" className="block text-sm font-heading font-600 text-[#1F2937] mb-1.5">Guests</label>
                            <input type="number" id="guests" className={inputClass} placeholder="100" min="50" />
                          </div>
                        </div>
                      </div>
                      <div>
                        <label htmlFor="message" className="block text-sm font-heading font-600 text-[#1F2937] mb-1.5">Message / Requirements</label>
                        <textarea id="message" rows={4} className={inputClass} placeholder="Tell us about your event, special requirements, cuisine preferences..." />
                      </div>
                      <Button type="submit" disabled={isSubmitting} size="lg" className="w-full md:w-auto px-12 mt-2">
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

      {/* Map */}
      <section className="h-[400px] w-full">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125322.42732924151!2d75.98686!3d11.073836!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba64a9be2baee9d%3A0xc665799bfb0ab01e!2sMalappuram%2C%20Kerala!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
          className="w-full h-full"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
        />
      </section>
    </>
  )
}
