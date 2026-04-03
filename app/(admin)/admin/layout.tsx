'use client'

import { useState } from 'react'
import { AdminSidebar } from '@/components/admin/AdminSidebar'
import { Menu } from 'lucide-react'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-pearl text-obsidian font-body">
      {/* Sidebar Component */}
      <AdminSidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header for Mobile */}
        <header className="lg:hidden bg-white border-bottom border-iron/10 p-4 flex items-center justify-between sticky top-0 z-40">
          <span className="text-lg font-display font-bold text-obsidian tracking-wider">
            ANWAR'S <span className="text-royal-red">ROYAL</span>
          </span>
          <button 
            className="text-ash hover:text-obsidian"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu size={24} />
          </button>
        </header>

        {/* Page Content */}
        <div className="flex-1 p-4 md:p-8 lg:p-12 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  )
}
