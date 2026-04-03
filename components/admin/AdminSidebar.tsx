'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import {
  LayoutDashboard,
  Image as ImageIcon,
  Menu as MenuIcon,
  Briefcase,
  MessageSquare,
  Star,
  Settings,
  LogOut,
  UtensilsCrossed,
  X
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navigation = [
  { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { name: 'Gallery', href: '/admin/gallery', icon: ImageIcon },
  { name: 'Menu & Packages', href: '/admin/menu', icon: UtensilsCrossed },
  { name: 'Services', href: '/admin/services', icon: MenuIcon },
  { name: 'Testimonials', href: '/admin/testimonials', icon: Star },
  { name: 'Careers', href: '/admin/careers', icon: Briefcase },
  { name: 'Inquiries', href: '/admin/inquiries', icon: MessageSquare },
  { name: 'Settings', href: '/admin/settings', icon: Settings },
]

export function AdminSidebar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-obsidian/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          'fixed inset-y-0 left-0 w-64 bg-white border-r border-iron/10 z-50 transform transition-transform duration-300 lg:translate-x-0 lg:static lg:inset-auto',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="h-full flex flex-col">
          <div className="p-6 flex items-center justify-between">
            <Link href="/admin" className="text-xl font-display font-bold text-obsidian tracking-wider">
              ANWAR'S <span className="text-royal-red">ROYAL</span>
            </Link>
            <button className="lg:hidden text-ash hover:text-obsidian" onClick={onClose}>
              <X size={20} />
            </button>
          </div>

          <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors',
                    isActive
                      ? 'bg-royal-red/10 text-royal-red'
                      : 'text-ash hover:bg-pearl hover:text-obsidian'
                  )}
                >
                  <item.icon size={18} />
                  {item.name}
                </Link>
              )
            })}
          </nav>

          <div className="p-4 border-t border-iron/10">
            <button
              onClick={handleSignOut}
              className="flex items-center gap-3 w-full px-3 py-2 text-sm font-medium text-error hover:bg-error/10 rounded-md transition-colors"
            >
              <LogOut size={18} />
              Sign Out
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
