'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect } from 'react'

interface LightboxProps {
  isOpen: boolean
  onClose: () => void
  images: { url: string; alt?: string; title?: string }[]
  currentIndex: number
  onNavigate: (index: number) => void
}

export function Lightbox({ isOpen, onClose, images, currentIndex, onNavigate }: LightboxProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onNavigate((currentIndex - 1 + images.length) % images.length)
      if (e.key === 'ArrowRight') onNavigate((currentIndex + 1) % images.length)
    }

    if (isOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    }

    return () => {
      document.body.style.overflow = 'unset'
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, currentIndex, images.length, onClose, onNavigate])

  if (!isOpen) return null

  const currentImage = images[currentIndex]

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-obsidian/95 backdrop-blur-sm"
      >
        <button
          onClick={onClose}
          className="absolute right-6 top-6 z-10 text-ash hover:text-white transition-colors"
          aria-label="Close lightbox"
        >
          <X size={32} />
        </button>

        {images.length > 1 && (
          <>
            <button
              onClick={() => onNavigate((currentIndex - 1 + images.length) % images.length)}
              className="absolute left-6 top-1/2 -translate-y-1/2 text-ash hover:text-white transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft size={48} />
            </button>
            <button
              onClick={() => onNavigate((currentIndex + 1) % images.length)}
              className="absolute right-6 top-1/2 -translate-y-1/2 text-ash hover:text-white transition-colors"
              aria-label="Next image"
            >
              <ChevronRight size={48} />
            </button>
          </>
        )}

        <div className="relative h-[80vh] w-[90vw] max-w-5xl">
          {currentImage && (
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="relative h-full w-full flex items-center justify-center"
            >
              <img
                src={currentImage.url}
                alt={currentImage.alt || 'Gallery image'}
                className="max-h-full max-w-full object-contain"
              />
              {currentImage.title && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-charcoal/80 px-6 py-2 rounded-full backdrop-blur-md">
                  <p className="text-white font-accent tracking-widest text-sm uppercase">{currentImage.title}</p>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
