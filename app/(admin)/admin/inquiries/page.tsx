'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { MessageSquare, Trash2, MailOpen, Mail, Loader2, Calendar, Users, Phone } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

export default function InquiriesInbox() {
  const [inquiries, setInquiries] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<any>(null)
  const supabase = createClient()

  useEffect(() => {
    fetchInquiries()
  }, [])

  async function fetchInquiries() {
    setLoading(true)
    const { data } = await supabase
      .from('inquiries')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (data) setInquiries(data)
    setLoading(false)
  }

  async function toggleRead(id: string, currentStatus: boolean) {
    const { error } = await supabase
      .from('inquiries')
      .update({ is_read: !currentStatus })
      .match({ id })
    
    if (!error) fetchInquiries()
  }

  async function handleDelete(id: string) {
    if (!confirm('Permanently delete this inquiry?')) return
    const { error } = await supabase.from('inquiries').delete().match({ id })
    if (!error) {
      if (selected?.id === id) setSelected(null)
      fetchInquiries()
    }
  }

  return (
    <div className="space-y-8 h-[calc(100vh-160px)] flex flex-col">
      <div>
        <h1 className="text-3xl font-display font-bold text-obsidian">Inquiries Inbox</h1>
        <p className="text-ash mt-1">Manage client requests and event bookings.</p>
      </div>

      {loading ? (
        <div className="flex-1 flex flex-col items-center justify-center text-ash">
          <Loader2 className="animate-spin mb-4" size={48} />
          <p className="font-display italic">Fetching your messages...</p>
        </div>
      ) : (
        <div className="flex-1 flex gap-8 overflow-hidden">
          {/* List View */}
          <div className={cn(
            "flex-1 bg-white border border-iron/10 rounded-lg overflow-hidden shadow-sm flex flex-col transition-all",
            selected ? "max-w-md hidden md:flex" : "w-full"
          )}>
            <div className="bg-pearl/50 p-4 border-b border-iron/10 flex items-center justify-between">
              <span className="text-[10px] font-bold text-ash uppercase tracking-widest">{inquiries.length} Total Messages</span>
            </div>
            <div className="flex-1 overflow-y-auto divide-y divide-iron/5">
              {inquiries.map((iq) => (
                <div 
                  key={iq.id} 
                  onClick={() => setSelected(iq)}
                  className={cn(
                    "p-6 cursor-pointer transition-all hover:bg-pearl/30 relative",
                    selected?.id === iq.id ? "bg-royal-red/5 border-l-4 border-l-royal-red" : "bg-white",
                    !iq.is_read && "font-bold"
                  )}
                >
                  <div className="flex justify-between items-start mb-1">
                    <p className="text-obsidian flex items-center gap-2">
                       {!iq.is_read && <div className="h-2 w-2 rounded-full bg-royal-red" />}
                       {iq.name}
                    </p>
                    <span className="text-[10px] text-ash font-medium">{new Date(iq.created_at).toLocaleDateString()}</span>
                  </div>
                  <p className="text-ash text-xs uppercase tracking-widest font-semibold">{iq.event_type}</p>
                  <p className="text-ash text-sm line-clamp-1 mt-2 font-normal">{iq.message}</p>
                </div>
              ))}
              {inquiries.length === 0 && (
                <div className="p-12 text-center text-ash font-display italic">No inquiries found.</div>
              )}
            </div>
          </div>

          {/* Detail View */}
          <div className={cn(
            "flex-[2] bg-white border border-iron/10 rounded-lg shadow-lg flex flex-col transition-all",
            !selected && "hidden lg:flex items-center justify-center"
          )}>
            {selected ? (
              <>
                <div className="p-6 border-b border-iron/10 flex items-center justify-between sticky top-0 bg-white">
                  <div className="flex items-center gap-4">
                    <button onClick={() => setSelected(null)} className="md:hidden text-ash hover:text-obsidian">Back</button>
                    <h2 className="text-xl font-display font-bold text-obsidian">{selected.name}</h2>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => toggleRead(selected.id, selected.is_read)}
                      className="p-2 text-ash hover:text-royal-red transition-colors"
                      title={selected.is_read ? "Mark as unread" : "Mark as read"}
                    >
                      {selected.is_read ? <Mail size={20} /> : <MailOpen size={20} />}
                    </button>
                    <button 
                      onClick={() => handleDelete(selected.id)}
                      className="p-2 text-ash hover:text-error transition-colors"
                      title="Delete Inquiry"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
                
                <div className="flex-1 overflow-y-auto p-8 space-y-8">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div className="bg-pearl/30 p-4 rounded-lg border border-iron/5">
                      <p className="text-[10px] font-bold text-ash uppercase tracking-widest mb-1 flex items-center gap-1.5"><Phone size={12} /> Phone</p>
                      <p className="text-obsidian font-bold">{selected.phone}</p>
                    </div>
                    <div className="bg-pearl/30 p-4 rounded-lg border border-iron/5">
                      <p className="text-[10px] font-bold text-ash uppercase tracking-widest mb-1 flex items-center gap-1.5"><Calendar size={12} /> Event Date</p>
                      <p className="text-obsidian font-bold">{selected.event_date ? new Date(selected.event_date).toLocaleDateString() : 'TBD'}</p>
                    </div>
                    <div className="bg-pearl/30 p-4 rounded-lg border border-iron/5">
                      <p className="text-[10px] font-bold text-ash uppercase tracking-widest mb-1 flex items-center gap-1.5"><Users size={12} /> Guests</p>
                      <p className="text-obsidian font-bold">{selected.guest_count || 'Unspecified'}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-xs font-bold text-ash uppercase tracking-widest border-b border-iron/10 pb-2">Inquiry Message</h4>
                    <p className="text-obsidian leading-relaxed whitespace-pre-wrap text-lg">
                      {selected.message}
                    </p>
                  </div>

                  <div className="pt-8 flex gap-4">
                    <a href={`tel:${selected.phone}`} className="flex-1">
                      <Button className="w-full bg-success hover:bg-green-600">Call Client</Button>
                    </a>
                    <a href={`https://wa.me/${selected.phone.replace(/[^0-9]/g, '')}`} target="_blank" className="flex-1">
                      <Button className="w-full bg-[#25D366] hover:bg-[#128C7E]">WhatsApp Client</Button>
                    </a>
                  </div>
                </div>
              </>
            ) : (
              <div className="text-center p-12">
                <MessageSquare className="mx-auto text-iron/10 mb-4" size={64} />
                <p className="text-ash font-display italic">Select a message to read the full inquiry.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
