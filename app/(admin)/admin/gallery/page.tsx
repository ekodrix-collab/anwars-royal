'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Plus, Trash2, LayoutGrid, Loader2 } from 'lucide-react'
import { ImageUploader } from '@/components/admin/ImageUploader'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

const categories = ['wedding', 'corporate', 'birthday', 'celebrity', 'sadya', 'other']

export default function GalleryManagement() {
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [isAdding, setIsAdding] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const supabase = createClient()

  // New item form state
  const [newItem, setNewItem] = useState({
    title: '',
    category: 'wedding',
    image_url: ''
  })

  useEffect(() => {
    fetchGallery()
  }, [])

  async function fetchGallery() {
    setLoading(true)
    const { data, error } = await supabase
      .from('gallery_items')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (data) setItems(data)
    setLoading(false)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!newItem.image_url) return alert('Please upload an image first')

    setSubmitting(true)
    const { error } = await supabase
      .from('gallery_items')
      .insert([newItem])

    if (error) {
      alert(error.message)
    } else {
      setNewItem({ title: '', category: 'wedding', image_url: '' })
      setIsAdding(false)
      fetchGallery()
    }
    setSubmitting(false)
  }

  async function handleDelete(id: string) {
    if (!confirm('Are you sure you want to delete this item?')) return

    const { error } = await supabase
      .from('gallery_items')
      .delete()
      .match({ id })

    if (error) alert(error.message)
    else fetchGallery()
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-obsidian">Gallery Management</h1>
          <p className="text-ash mt-1">Manage the visual showcase of your royal events.</p>
        </div>
        <Button 
          onClick={() => setIsAdding(!isAdding)}
          className={cn(isAdding ? 'bg-ash hover:bg-obsidian' : 'bg-royal-red hover:bg-royal-red-deep')}
        >
          {isAdding ? 'Cancel' : (
            <span className="flex items-center gap-2">
              <Plus size={18} /> Add New Item
            </span>
          )}
        </Button>
      </div>

      {isAdding && (
        <div className="bg-white p-8 rounded-lg border border-iron/10 shadow-lg animate-in fade-in slide-in-from-top-4 duration-300">
          <h2 className="text-xl font-display font-bold text-obsidian mb-6">Add New Gallery Item</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-charcoal uppercase tracking-wider">Item Title / Event Name</label>
                <input
                  type="text"
                  required
                  value={newItem.title}
                  onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                  className="w-full px-4 py-3 rounded border border-iron/20 focus:outline-none focus:border-royal-red text-obsidian bg-pearl/30"
                  placeholder="e.g. Royal Wedding at Taj"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-charcoal uppercase tracking-wider">Category</label>
                <select
                  value={newItem.category}
                  onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                  className="w-full px-4 py-3 rounded border border-iron/20 focus:outline-none focus:border-royal-red text-obsidian bg-pearl/30 appearance-none"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
                  ))}
                </select>
              </div>

              <Button 
                type="submit" 
                disabled={submitting || !newItem.image_url}
                className="w-full h-12"
              >
                {submitting ? 'Saving...' : 'Add to Gallery'}
              </Button>
            </div>

            <div>
              <label className="text-xs font-semibold text-charcoal uppercase tracking-wider block mb-2">Event Image</label>
              <ImageUploader 
                bucket="gallery"
                onUploadComplete={(url) => setNewItem({ ...newItem, image_url: url })}
              />
              {newItem.image_url && (
                <p className="mt-2 text-xs text-success flex items-center gap-1 font-semibold">
                  ✓ Image uploaded successfully
                </p>
              )}
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="flex flex-col items-center justify-center py-24 text-ash">
          <Loader2 className="animate-spin mb-4" size={48} />
          <p className="font-display italic">Summoning your visual legacy...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map((item) => (
            <div key={item.id} className="group bg-white rounded-lg border border-iron/10 overflow-hidden shadow-sm hover:shadow-md transition-all">
              <div className="relative aspect-video overflow-hidden">
                <img 
                  src={item.image_url} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                />
                <div className="absolute top-2 right-2 bg-charcoal/80 text-white text-[10px] uppercase font-bold tracking-widest px-2 py-1 rounded">
                  {item.category}
                </div>
              </div>
              <div className="p-4 flex items-center justify-between">
                <div className="min-w-0">
                  <h3 className="font-bold text-obsidian truncate">{item.title}</h3>
                  <p className="text-ash text-xs mt-1">
                    Added on {new Date(item.created_at).toLocaleDateString()}
                  </p>
                </div>
                <button 
                  onClick={() => handleDelete(item.id)}
                  className="text-ash hover:text-error transition-colors p-2"
                  title="Delete Item"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}

          {items.length === 0 && !isAdding && (
            <div className="col-span-full py-24 text-center border-2 border-dashed border-iron/10 rounded-lg">
              <LayoutGrid className="mx-auto text-iron/20 mb-4" size={48} />
              <p className="text-ash font-display italic">Your gallery is currently empty.</p>
              <Button 
                variant="outline" 
                className="mt-6 border-iron text-ash hover:text-obsidian"
                onClick={() => setIsAdding(true)}
              >
                Add Your First Item
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
