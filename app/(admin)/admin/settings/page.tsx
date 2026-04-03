'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Settings, Save, Loader2, Globe, Phone, Mail, MapPin, Share2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

export default function SiteSettings() {
  const [settings, setSettings] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const supabase = createClient()

  useEffect(() => {
    fetchSettings()
  }, [])

  async function fetchSettings() {
    setLoading(true)
    const { data } = await supabase.from('site_settings').select('*')
    if (data) {
      const settingsMap = data.reduce((acc: any, curr: any) => {
        acc[curr.key] = curr.value
        return acc
      }, {})
      setSettings(settingsMap)
    }
    setLoading(false)
  }

  const handleChange = (key: string, value: string) => {
    setSettings(prev => ({ ...prev, [key]: value }))
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    setSuccess(false)

    const updates = Object.entries(settings).map(([key, value]) => ({
      key,
      value,
      updated_at: new Date().toISOString()
    }))

    const { error } = await supabase.from('site_settings').upsert(updates)

    if (error) {
      alert(error.message)
    } else {
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    }
    setSubmitting(false)
  }

  if (loading) {
    return (
      <div className="py-24 flex flex-col items-center justify-center text-ash">
        <Loader2 className="animate-spin mb-4" size={48} />
        <p className="font-display italic">Loading your site configurations...</p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-obsidian">Site Settings</h1>
          <p className="text-ash mt-1">Configure global site information and contact details.</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        {/* SEO & Branding */}
        <div className="bg-white p-8 rounded-lg border border-iron/10 shadow-sm space-y-6">
          <h2 className="text-xl font-display font-bold text-obsidian flex items-center gap-2 border-b border-iron/5 pb-4">
            <Globe size={20} className="text-royal-red" /> General & SEO
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-ash uppercase tracking-widest">Site Title</label>
              <input 
                value={settings.site_title || ''} 
                onChange={e => handleChange('site_title', e.target.value)}
                className="w-full px-4 py-2 rounded border border-iron/20 focus:border-royal-red" 
                placeholder="Anwar's Royal Catering"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-ash uppercase tracking-widest">WhatsApp Number</label>
              <input 
                value={settings.whatsapp_number || ''} 
                onChange={e => handleChange('whatsapp_number', e.target.value)}
                className="w-full px-4 py-2 rounded border border-iron/20 focus:border-royal-red" 
                placeholder="919876543210"
              />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-ash uppercase tracking-widest">Site Description (Meta)</label>
            <textarea 
              value={settings.site_description || ''} 
              onChange={e => handleChange('site_description', e.target.value)}
              className="w-full px-4 py-2 rounded border border-iron/20 focus:border-royal-red h-24" 
              placeholder="Exquisite catering services for weddings and events in Kerala..."
            />
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-white p-8 rounded-lg border border-iron/10 shadow-sm space-y-6">
          <h2 className="text-xl font-display font-bold text-obsidian flex items-center gap-2 border-b border-iron/5 pb-4">
            <Phone size={20} className="text-royal-red" /> Contact Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-ash uppercase tracking-widest">Primary Phone</label>
              <input 
                value={settings.contact_phone || ''} 
                onChange={e => handleChange('contact_phone', e.target.value)}
                className="w-full px-4 py-2 rounded border border-iron/20 focus:border-royal-red" 
                placeholder="+91 98765 43210"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-ash uppercase tracking-widest">Email Address</label>
              <input 
                value={settings.contact_email || ''} 
                onChange={e => handleChange('contact_email', e.target.value)}
                className="w-full px-4 py-2 rounded border border-iron/20 focus:border-royal-red" 
                placeholder="hello@anwarsroyal.com"
              />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-ash uppercase tracking-widest">Full Address</label>
            <textarea 
              value={settings.contact_address || ''} 
              onChange={e => handleChange('contact_address', e.target.value)}
              className="w-full px-4 py-2 rounded border border-iron/20 focus:border-royal-red h-20" 
              placeholder="123 Royal Hub, Malappuram..."
            />
          </div>
        </div>

        {/* Social Links */}
        <div className="bg-white p-8 rounded-lg border border-iron/10 shadow-sm space-y-6">
          <h2 className="text-xl font-display font-bold text-obsidian flex items-center gap-2 border-b border-iron/5 pb-4">
            <Share2 size={20} className="text-royal-red" /> Social Presence
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-ash uppercase tracking-widest flex items-center gap-1.5"><Share2 size={10} /> Instagram URL</label>
              <input 
                value={settings.instagram_url || ''} 
                onChange={e => handleChange('instagram_url', e.target.value)}
                className="w-full px-4 py-2 rounded border border-iron/20 focus:border-royal-red" 
                placeholder="https://instagram.com/..."
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-ash uppercase tracking-widest flex items-center gap-1.5"><Share2 size={10} /> Facebook URL</label>
              <input 
                value={settings.facebook_url || ''} 
                onChange={e => handleChange('facebook_url', e.target.value)}
                className="w-full px-4 py-2 rounded border border-iron/20 focus:border-royal-red" 
                placeholder="https://facebook.com/..."
              />
            </div>
          </div>
        </div>

        <div className="fixed bottom-8 right-8 z-50">
          <Button 
            type="submit" 
            disabled={submitting} 
            className={cn(
              "shadow-2xl px-12 h-14 text-lg gap-2 transition-all",
              success ? "bg-success hover:bg-success" : "bg-royal-red hover:bg-royal-red-deep"
            )}
          >
            {submitting ? <Loader2 className="animate-spin" /> : <Save size={20} />}
            {success ? 'Settings Saved!' : 'Save All Changes'}
          </Button>
        </div>
      </form>
    </div>
  )
}
