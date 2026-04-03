'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { FadeUp } from '@/components/ui/FadeUp'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()
  const supabase = createClient()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      router.push('/admin')
      router.refresh()
    }
  }

  return (
    <div className="min-h-screen bg-pearl flex items-center justify-center p-6">
      <FadeUp className="w-full max-w-md">
        <div className="bg-white p-8 rounded-lg shadow-xl border border-iron/10">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-display font-bold text-obsidian tracking-wider">
              ANWAR'S <span className="text-royal-red">ROYAL</span>
            </h1>
            <p className="text-ash text-sm mt-2 font-accent uppercase tracking-widest">Admin Portal</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {error && (
              <div className="bg-error/10 border border-error/20 text-error text-xs p-3 rounded text-center">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <label className="text-xs font-semibold text-charcoal uppercase tracking-wider">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded border border-iron/20 focus:outline-none focus:border-royal-red text-obsidian bg-pearl/30 transition-colors"
                placeholder="admin@anwarsroyal.com"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-charcoal uppercase tracking-wider">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded border border-iron/20 focus:outline-none focus:border-royal-red text-obsidian bg-pearl/30 transition-colors"
                placeholder="••••••••"
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-royal-red text-white hover:bg-royal-red-deep py-4 rounded font-bold shadow-lg shadow-royal-red/20"
            >
              {loading ? 'Authenticating...' : 'Sign In to Dashboard'}
            </Button>
          </form>

          <div className="mt-8 pt-6 border-t border-iron/10 text-center">
            <p className="text-ash text-xs">
              Protected access for authorized personnel only.
            </p>
          </div>
        </div>
      </FadeUp>
    </div>
  )
}
