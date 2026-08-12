'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

interface BusinessProfile {
  id: string
  name: string
  description: string | null
  website: string | null
  logo_url: string | null
  social_links: Record<string, string> | null
}

export default function ProfilePage() {
  const [business, setBusiness] = useState<BusinessProfile | null>(null)
  const [description, setDescription] = useState('')
  const [website, setWebsite] = useState('')
  const [message, setMessage] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadBusiness = async () => {
      const { data: sessionData } = await supabase.auth.getSession()
      if (!sessionData.session?.user) {
        setMessage('Please login to edit your profile.')
        setIsLoading(false)
        return
      }

      const userId = sessionData.session.user.id
      const { data: businessData, error } = await supabase
        .from('businesses')
        .select('id, name, description, website, logo_url, social_links')
        .eq('owner_id', userId)
        .single()

      if (error || !businessData) {
        setMessage('Unable to load your business profile.')
        setIsLoading(false)
        return
      }

      setBusiness(businessData)
      setDescription(businessData.description ?? '')
      setWebsite(businessData.website ?? '')
      setIsLoading(false)
    }

    loadBusiness()
  }, [])

  const handleSave = async () => {
    if (!business) return
    setMessage(null)

    const { error } = await supabase
      .from('businesses')
      .update({ description, website })
      .eq('id', business.id)

    if (error) {
      setMessage(error.message)
      return
    }

    setMessage('Profile updated successfully.')
  }

  if (isLoading) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-12 text-slate-900">
        <div className="mx-auto max-w-3xl px-6 py-12 text-center">
          <p className="text-lg text-slate-600">Loading profile…</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12 text-slate-900">
      <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-semibold">Edit business profile</h1>
        <p className="mt-3 text-slate-600">Update your description and website for the public wall.</p>

        <div className="mt-8 space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700">Description</label>
            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              rows={4}
              className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Website</label>
            <input
              type="url"
              value={website}
              onChange={(event) => setWebsite(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-400"
            />
          </div>

          <button
            type="button"
            onClick={handleSave}
            className="inline-flex w-full justify-center rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Save profile
          </button>

          {message ? <p className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">{message}</p> : null}
        </div>
      </div>
    </main>
  )
}
