'use client'

import { useState, useRef } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Upload, X, Loader2, Image as ImageIcon } from 'lucide-react'
import { Button } from '@/components/ui/Button'

interface ImageUploaderProps {
  onUploadComplete: (url: string) => void
  bucket: string
  folder?: string
}

export function ImageUploader({ onUploadComplete, bucket, folder = '' }: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const supabase = createClient()

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      setUploading(true)
      const file = e.target.files?.[0]
      if (!file) return

      // Create preview
      const reader = new FileReader()
      reader.onloadend = () => setPreview(reader.result as string)
      reader.readAsDataURL(file)

      // Upload to Supabase
      const fileExt = file.name.split('.').pop()
      const fileName = `${Math.random()}.${fileExt}`
      const filePath = folder ? `${folder}/${fileName}` : fileName

      const { data, error } = await supabase.storage
        .from(bucket)
        .upload(filePath, file)

      if (error) throw error

      const { data: { publicUrl } } = supabase.storage
        .from(bucket)
        .getPublicUrl(filePath)

      onUploadComplete(publicUrl)
    } catch (error: any) {
      alert('Error uploading image: ' + error.message)
      setPreview(null)
    } finally {
      setUploading(false)
    }
  }

  const clearPreview = () => {
    setPreview(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  return (
    <div className="space-y-4">
      <div 
        className="relative border-2 border-dashed border-iron/20 rounded-lg p-8 flex flex-col items-center justify-center bg-pearl/30 hover:bg-pearl/50 transition-colors cursor-pointer"
        onClick={() => !uploading && fileInputRef.current?.click()}
      >
        {preview ? (
          <div className="relative w-full aspect-video rounded-md overflow-hidden bg-white">
            <img src={preview} alt="Upload preview" className="w-full h-full object-contain" />
            {uploading && (
              <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
                <Loader2 className="animate-spin text-royal-red" size={32} />
              </div>
            )}
            <button 
              onClick={(e) => { e.stopPropagation(); clearPreview(); }}
              className="absolute top-2 right-2 p-1 bg-obsidian/50 text-white rounded-full hover:bg-obsidian"
            >
              <X size={16} />
            </button>
          </div>
        ) : (
          <>
            <div className="bg-iron/5 p-4 rounded-full mb-4">
              <Upload className="text-ash" size={32} />
            </div>
            <p className="text-sm font-bold text-obsidian">Click to upload or drag and drop</p>
            <p className="text-xs text-ash mt-1">PNG, JPG or WebP (max. 5MB)</p>
          </>
        )}
        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          accept="image/*" 
          onChange={handleFileChange}
          disabled={uploading}
        />
      </div>
    </div>
  )
}
