import { createClient } from '@/lib/supabase/server'
import { 
  MessageSquare, 
  Image as ImageIcon, 
  Briefcase, 
  Plus, 
  Eye, 
  ChevronRight
} from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'

export default async function AdminDashboard() {
  const supabase = await createClient()

  // Fetch summary counts (using placeholders if data doesn't exist)
  const { count: inquiryCount } = await supabase
    .from('inquiries')
    .select('*', { count: 'exact', head: true })

  const { count: galleryCount } = await supabase
    .from('gallery_items')
    .select('*', { count: 'exact', head: true })

  const { count: jobCount } = await supabase
    .from('job_listings')
    .select('*', { count: 'exact', head: true })
    .eq('is_active', true)

  const { data: recentInquiries } = await supabase
    .from('inquiries')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(5)

  const stats = [
    { label: 'Total Inquiries', value: inquiryCount || 0, icon: MessageSquare, color: 'bg-blue-500', href: '/admin/inquiries' },
    { label: 'Gallery Items', value: galleryCount || 0, icon: ImageIcon, color: 'bg-purple-500', href: '/admin/gallery' },
    { label: 'Active Jobs', value: jobCount || 0, icon: Briefcase, color: 'bg-green-500', href: '/admin/careers' },
  ]

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-display font-bold text-obsidian">Control Center</h1>
        <p className="text-ash mt-2">Overview of your royal catering digital presence.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <Link 
            key={stat.label} 
            href={stat.href} 
            className="group bg-white p-6 rounded-lg border border-iron/10 shadow-sm hover:shadow-md transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.color} p-3 rounded-lg text-white`}>
                <stat.icon size={24} />
              </div>
              <ChevronRight className="text-iron group-hover:text-obsidian group-hover:translate-x-1 transition-all" size={20} />
            </div>
            <p className="text-3xl font-bold text-obsidian">{stat.value}</p>
            <p className="text-ash text-sm uppercase tracking-widest font-semibold mt-1">{stat.label}</p>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Actions */}
        <div className="lg:col-span-1 space-y-6">
          <h2 className="text-xl font-display font-bold text-obsidian flex items-center gap-2">
            Quick Actions
          </h2>
          <div className="flex flex-col gap-3">
            <Link href="/admin/gallery">
              <Button className="w-full justify-start gap-2 bg-obsidian hover:bg-black">
                <Plus size={18} /> Add New Photo
              </Button>
            </Link>
            <Link href="/admin/menu">
              <Button className="w-full justify-start gap-2 bg-obsidian hover:bg-black">
                <Plus size={18} /> Add Menu Item
              </Button>
            </Link>
            <Link href="/admin/careers">
              <Button className="w-full justify-start gap-2 bg-obsidian hover:bg-black">
                <Plus size={18} /> Post Job Vacancy
              </Button>
            </Link>
            <Link href="/" target="_blank">
              <Button variant="outline" className="w-full justify-start gap-2 border-iron text-ash hover:text-obsidian">
                <Eye size={18} /> View Live Website
              </Button>
            </Link>
          </div>
        </div>

        {/* Recent Inquiries */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-display font-bold text-obsidian">Recent Inquiries</h2>
            <Link href="/admin/inquiries" className="text-sm font-semibold text-royal-red hover:underline decoration-2 underline-offset-4">
              View all
            </Link>
          </div>
          
          <div className="bg-white border border-iron/10 rounded-lg overflow-hidden shadow-sm">
            {recentInquiries && recentInquiries.length > 0 ? (
              <div className="divide-y divide-iron/5">
                {recentInquiries.map((inquiry) => (
                  <div key={inquiry.id} className="p-4 flex items-center justify-between hover:bg-pearl/30 transition-colors">
                    <div>
                      <p className="font-bold text-obsidian">{inquiry.name}</p>
                      <p className="text-ash text-xs uppercase tracking-wide mt-0.5">
                        {inquiry.event_type} • {new Date(inquiry.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <Link href={`/admin/inquiries`}>
                      <Button variant="outline" className="h-8 px-3 text-xs border-iron/20 text-ash hover:bg-obsidian hover:text-white">
                        Review
                      </Button>
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-12 text-center">
                <MessageSquare className="mx-auto text-iron/20 mb-4" size={48} />
                <p className="text-ash font-display italic">No recent inquiries to display.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
