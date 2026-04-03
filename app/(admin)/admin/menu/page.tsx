'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Plus, Trash2, UtensilsCrossed, Package, Loader2, Edit2 } from 'lucide-react'
import { ImageUploader } from '@/components/admin/ImageUploader'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

const menuCategories = ['starter', 'main_course', 'biriyani', 'dessert', 'live_counter', 'beverage']
const tiers = ['silver', 'gold', 'platinum']
const dietaryTags = ['veg', 'non_veg', 'jain']

export default function MenuManagement() {
  const [activeTab, setActiveTab] = useState<'items' | 'packages'>('items')
  const [items, setItems] = useState<any[]>([])
  const [packages, setPackages] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [isAdding, setIsAdding] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const supabase = createClient()

  // Form states
  const [newItem, setNewItem] = useState({
    name: '',
    description: '',
    category: 'starter',
    dietary_tag: 'non_veg',
    image_url: '',
    is_available: true
  })

  useEffect(() => {
    fetchData()
  }, [activeTab])

  async function fetchData() {
    setLoading(true)
    if (activeTab === 'items') {
      const { data } = await supabase.from('menu_items').select('*').order('display_order')
      if (data) setItems(data)
    } else {
      const { data } = await supabase.from('packages').select('*').order('created_at')
      if (data) setPackages(data)
    }
    setLoading(false)
  }

  async function handleItemSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    const { error } = await supabase.from('menu_items').insert([newItem])
    if (error) alert(error.message)
    else {
      setNewItem({ name: '', description: '', category: 'starter', dietary_tag: 'non_veg', image_url: '', is_available: true })
      setIsAdding(false)
      fetchData()
    }
    setSubmitting(false)
  }

  async function handleDelete(table: string, id: string) {
    if (!confirm('Are you sure?')) return
    const { error } = await supabase.from(table).delete().match({ id })
    if (error) alert(error.message)
    else fetchData()
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-obsidian">Menu & Packages</h1>
          <p className="text-ash mt-1">Curate your royal culinary offerings.</p>
        </div>
        <div className="flex gap-2">
          <div className="bg-white p-1 rounded-lg border border-iron/10 flex">
            <button 
              onClick={() => { setActiveTab('items'); setIsAdding(false); }}
              className={cn("px-4 py-2 rounded-md text-sm font-medium transition-all", activeTab === 'items' ? 'bg-royal-red text-white' : 'text-ash hover:text-obsidian')}
            >
              Menu Items
            </button>
            <button 
              onClick={() => { setActiveTab('packages'); setIsAdding(false); }}
              className={cn("px-4 py-2 rounded-md text-sm font-medium transition-all", activeTab === 'packages' ? 'bg-royal-red text-white' : 'text-ash hover:text-obsidian')}
            >
              Packages
            </button>
          </div>
          <Button onClick={() => setIsAdding(!isAdding)} className="bg-royal-red hover:bg-royal-red-deep">
            {isAdding ? 'Cancel' : <span className="flex items-center gap-2"><Plus size={18} /> Add {activeTab === 'items' ? 'Item' : 'Package'}</span>}
          </Button>
        </div>
      </div>

      {isAdding && activeTab === 'items' && (
        <div className="bg-white p-8 rounded-lg border border-iron/10 shadow-lg animate-in slide-in-from-top-4 duration-300">
          <h2 className="text-xl font-display font-bold text-obsidian mb-6">Add New Menu Item</h2>
          <form onSubmit={handleItemSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-ash uppercase tracking-widest">Name</label>
                <input required value={newItem.name} onChange={e => setNewItem({...newItem, name: e.target.value})} className="w-full px-4 py-2 rounded border border-iron/20" placeholder="e.g. Malabari Mutton Curry" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-ash uppercase tracking-widest">Category</label>
                  <select value={newItem.category} onChange={e => setNewItem({...newItem, category: e.target.value})} className="w-full px-4 py-2 rounded border border-iron/20">
                    {menuCategories.map(c => <option key={c} value={c}>{c.replace('_', ' ')}</option>)}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-ash uppercase tracking-widest">Dietary</label>
                  <select value={newItem.dietary_tag} onChange={e => setNewItem({...newItem, dietary_tag: e.target.value})} className="w-full px-4 py-2 rounded border border-iron/20">
                    {dietaryTags.map(t => <option key={t} value={t}>{t.replace('_', ' ')}</option>)}
                  </select>
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-ash uppercase tracking-widest">Description</label>
                <textarea value={newItem.description} onChange={e => setNewItem({...newItem, description: e.target.value})} className="w-full px-4 py-2 rounded border border-iron/20 h-24" placeholder="Brief description of the dish..." />
              </div>
              <Button type="submit" disabled={submitting} className="w-full">
                {submitting ? 'Saving...' : 'Create Item'}
              </Button>
            </div>
            <div>
              <label className="text-[10px] font-bold text-ash uppercase tracking-widest mb-2 block">Dish Image</label>
              <ImageUploader bucket="menu-images" onUploadComplete={url => setNewItem({...newItem, image_url: url})} />
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="py-24 flex justify-center"><Loader2 className="animate-spin text-iron" size={48} /></div>
      ) : activeTab === 'items' ? (
        <div className="bg-white rounded-lg border border-iron/10 shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-pearl/50 border-b border-iron/10">
              <tr>
                <th className="px-6 py-4 text-[10px] font-bold text-ash uppercase tracking-widest">Item</th>
                <th className="px-6 py-4 text-[10px] font-bold text-ash uppercase tracking-widest">Category</th>
                <th className="px-6 py-4 text-[10px] font-bold text-ash uppercase tracking-widest">Dietary</th>
                <th className="px-6 py-4 text-[10px] font-bold text-ash uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-iron/5">
              {items.map(item => (
                <tr key={item.id} className="hover:bg-pearl/20 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded overflow-hidden bg-pearl flex-shrink-0">
                        {item.image_url ? <img src={item.image_url} className="w-full h-full object-cover" /> : <UtensilsCrossed size={20} className="m-2.5 text-iron/20" />}
                      </div>
                      <span className="font-bold text-obsidian">{item.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-ash">{item.category.replace('_', ' ')}</td>
                  <td className="px-6 py-4">
                    <span className={cn("px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider", item.dietary_tag === 'veg' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700')}>
                      {item.dietary_tag.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => handleDelete('menu_items', item.id)} className="text-ash hover:text-error transition-colors p-2"><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {items.length === 0 && <div className="p-12 text-center text-ash font-display italic">No menu items found.</div>}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map(pkg => (
            <div key={pkg.id} className="bg-white p-6 rounded-lg border border-iron/10 shadow-sm flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <div className="bg-royal-red/10 p-3 rounded-lg text-royal-red"><Package size={24} /></div>
                <button onClick={() => handleDelete('packages', pkg.id)} className="text-ash hover:text-error"><Trash2 size={18} /></button>
              </div>
              <h3 className="text-xl font-display font-bold text-obsidian">{pkg.name}</h3>
              <p className="text-gold font-accent text-[10px] tracking-widest uppercase mt-1 mb-4">{pkg.tier}</p>
              <p className="text-ash text-sm line-clamp-3 mb-6">{pkg.description}</p>
              <div className="mt-auto pt-4 border-t border-iron/5">
                 <button className="text-sm font-bold text-royal-red flex items-center gap-2 hover:translate-x-1 transition-all">Edit Package Details <Edit2 size={14} /></button>
              </div>
            </div>
          ))}
          {packages.length === 0 && <div className="col-span-full py-24 text-center border-2 border-dashed border-iron/10 rounded-lg text-ash font-display italic">No packages configured.</div>}
        </div>
      )}
    </div>
  )
}
