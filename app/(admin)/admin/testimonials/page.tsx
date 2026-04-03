'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Star, CheckCircle, XCircle, Trash2, Loader2, Quote } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

export default function TestimonialsModeration() {
  const [reviews, setReviews] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    fetchReviews()
  }, [])

  async function fetchReviews() {
    setLoading(true)
    const { data } = await supabase
      .from('testimonials')
      .select('*')
      .order('created_at', { ascending: false })
    if (data) setReviews(data)
    setLoading(false)
  }

  async function toggleStatus(id: string, field: 'is_approved' | 'is_featured', currentValue: boolean) {
    const { error } = await supabase
      .from('testimonials')
      .update({ [field]: !currentValue })
      .match({ id })
    if (!error) fetchReviews()
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this testimonial?')) return
    const { error } = await supabase.from('testimonials').delete().match({ id })
    if (!error) fetchReviews()
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold text-obsidian">Testimonials Moderation</h1>
        <p className="text-ash mt-1">Review and approve client feedback for public display.</p>
      </div>

      {loading ? (
        <div className="py-24 flex justify-center"><Loader2 className="animate-spin text-iron" size={48} /></div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {reviews.map((rev) => (
            <div key={rev.id} className={cn(
              "bg-white p-6 rounded-lg border shadow-sm flex flex-col relative overflow-hidden",
              rev.is_approved ? "border-iron/10" : "border-error/20 bg-error/5"
            )}>
              {!rev.is_approved && (
                <div className="absolute top-0 right-0 bg-error text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-bl">
                  Pending Approval
                </div>
              )}
              
              <div className="flex justify-between items-start mb-6">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className={cn(i < rev.rating ? "fill-gold text-gold" : "text-iron/20")} />
                  ))}
                </div>
                <div className="flex gap-1">
                  <button 
                    onClick={() => toggleStatus(rev.id, 'is_approved', rev.is_approved)}
                    className={cn("p-2 rounded-full transition-colors", rev.is_approved ? "text-success hover:bg-success/10" : "text-ash hover:bg-pearl")}
                    title={rev.is_approved ? "Disapprove" : "Approve"}
                  >
                    {rev.is_approved ? <CheckCircle size={20} /> : <XCircle size={20} />}
                  </button>
                  <button 
                    onClick={() => toggleStatus(rev.id, 'is_featured', rev.is_featured)}
                    className={cn("p-2 rounded-full transition-colors", rev.is_featured ? "text-gold hover:bg-gold/10" : "text-ash hover:bg-pearl")}
                    title={rev.is_featured ? "Unfeature" : "Feature on Homepage"}
                  >
                    <Star size={20} fill={rev.is_featured ? "currentColor" : "none"} />
                  </button>
                  <button onClick={() => handleDelete(rev.id)} className="p-2 text-ash hover:text-error"><Trash2 size={20} /></button>
                </div>
              </div>

              <div className="flex-1">
                <Quote size={24} className="text-iron/20 mb-2" />
                <p className="text-obsidian italic text-lg font-display leading-relaxed">"{rev.quote}"</p>
              </div>

              <div className="mt-6 pt-6 border-t border-iron/5 flex items-center justify-between">
                <div>
                  <p className="font-bold text-obsidian">{rev.client_name}</p>
                  <p className="text-ash text-[10px] uppercase tracking-widest mt-1">{rev.event_type} • {rev.event_date || 'Unknown Date'}</p>
                </div>
              </div>
            </div>
          ))}
          {reviews.length === 0 && (
            <div className="col-span-full py-24 text-center border-2 border-dashed border-iron/10 rounded-lg text-ash font-display italic">
              No testimonials have been submitted yet.
            </div>
          )}
        </div>
      )}
    </div>
  )
}
