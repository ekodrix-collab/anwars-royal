'use client'
import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { LayoutGrid, Play } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { SectionLabel } from '@/components/ui/SectionLabel'

const reels = [
  { id: 'DWblFu2Eicp' },
  { id: 'DWTiScokpmT' },
  { id: 'DT70OGoElPT' },
]

function ReelPlayer({ reel, activeId, setActiveId }: { reel: typeof reels[0], activeId: string | null, setActiveId: (id: string) => void }) {
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [resetKey, setResetKey] = useState(0)
  const isActive = activeId === reel.id
  const wasActive = useRef(false)
  
  // Exclusive Playback: When this reel loses active status, force a reload to pause the video natively.
  useEffect(() => {
    if (isActive) {
      wasActive.current = true
    } else {
      if (wasActive.current) {
        setResetKey(prev => prev + 1)
        wasActive.current = false
      }
    }
  }, [isActive])

  // Explicitly track activation to safely stop other iframes
  const handleActivate = () => {
    setActiveId(reel.id)
  }

  return (
    <div className="relative aspect-[9/16] w-full max-w-[340px] rounded-[38px] overflow-hidden bg-white border-[8px] border-[#E5E7EB] shadow-[0_15px_35px_rgba(0,0,0,0.1)] transition-all duration-500 hover:border-[#E31E24]/20 hover:shadow-[0_25px_50px_rgba(227,30,36,0.15)] hover:-translate-y-2 group">
      
      {/* Decorative Modern Device Notch */}
      <div className="absolute top-0 inset-x-0 h-5 bg-[#E5E7EB] z-10 flex justify-center rounded-b-[14px] transition-colors duration-500 group-hover:bg-[#E31E24]/20 w-32 mx-auto" />
      
      <iframe
        ref={iframeRef}
        key={resetKey}
        src={`https://www.instagram.com/reel/${reel.id}/embed/`}
        className="absolute inset-0 w-full h-full border-none pt-2 z-0"
        scrolling="no"
        allow="encrypted-media"
      />

      {/* Premium Exclusive Interaction Overlay */}
      {!isActive && (
        <div 
          className="absolute inset-0 z-30 flex flex-col items-center justify-center cursor-pointer bg-black/20 backdrop-blur-[1px] transition-all duration-300 hover:bg-black/10"
          onClick={handleActivate}
        >
          <div className="w-16 h-16 rounded-full bg-[#E31E24] shadow-2xl flex items-center justify-center text-white transform group-hover:scale-110 transition-transform duration-300">
             <Play size={26} fill="currentColor" className="ml-1" />
          </div>
          <span className="mt-5 text-white font-heading font-600 tracking-wider text-[13px] uppercase drop-shadow-lg">
            Tap to View
          </span>
        </div>
      )}
    </div>
  )
}

export function SocialFeedTeaser() {
  const [activeId, setActiveId] = useState<string | null>(null)

  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-[#FFF8F3] to-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <SectionLabel className="mb-4">PREMIUM REELS showcase</SectionLabel>
          <h2 className="text-[32px] md:text-[40px] font-heading font-700 text-[#0A0A0A] mb-4">
            Exclusive Glimpses of Royal Events
          </h2>
          <Link 
            href="https://www.instagram.com/royal_catering.events/" 
            target="_blank"
            className="inline-flex items-center gap-2 text-[#E31E24] font-heading font-600 text-[18px] hover:underline transition-colors"
          >
            <LayoutGrid size={20} />
            @royal_catering.events
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center mb-16 max-w-5xl mx-auto">
          {reels.map((reel) => (
            <ReelPlayer 
              key={reel.id} 
              reel={reel} 
              activeId={activeId}
              setActiveId={setActiveId}
            />
          ))}
        </div>

        <div className="text-center">
          <Link href="https://www.instagram.com/royal_catering.events/" target="_blank">
            <Button size="lg" className="px-12 bg-[#E31E24] hover:bg-[#B91419] shadow-lg hover:shadow-[0_10px_25px_rgba(227,30,36,0.3)] transition-all">Follow on Instagram</Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
