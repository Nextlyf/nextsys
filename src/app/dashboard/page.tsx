'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabaseClient'
import type { Session } from '@supabase/supabase-js'
import TestimonialManager from '@/components/TestimonialManager'

interface Business {
  id: string
  name: string
  slug: string
  description: string | null
}

interface Totals {
  pending: number
  approved: number
  rejected: number
}

export default function DashboardPage() {
  const [session, setSession] = useState<Session | null>(null)
  const [business, setBusiness] = useState<Business | null>(null)
  const [totals, setTotals] = useState<Totals>({ pending: 0, approved: 0, rejected: 0 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const router = useRouter()

  useEffect(() => {
    const init = async () => {
      const { data } = await supabase.auth.getSession()
      setSession(data.session)

      if (!data.session?.user) {
        setLoading(false)
        return
      }

      const userId = data.session.user.id

      const { data: businessData, error: businessError } = await supabase
        .from('businesses')
        .select('id, name, slug, description')
        .eq('owner_id', userId)
        .single()

      if (businessError || !businessData) {
        setError('Unable to load your business profile. Please make sure you are logged in with the correct account.')
        setLoading(false)
        return
      }

      setBusiness(businessData)

      const { data: counts } = await supabase
        .from('testimonials')
        .select('status', { count: 'exact' })
        .eq('business_id', businessData.id)

      const tally = { pending: 0, approved: 0, rejected: 0 }
      counts?.forEach((row: any) => {
        if (row.status === 'submitted') tally.pending += 1
        if (row.status === 'approved') tally.approved += 1
        if (row.status === 'rejected') tally.rejected += 1
      })

      setTotals(tally)
      setLoading(false)
    }

    init()
  }, [])

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-12 text-slate-900">
        <div className="mx-auto max-w-5xl px-6 py-12 text-center">
          <p className="text-lg text-slate-600">Loading your dashboard…</p>
        </div>
      </main>
    )
  }

  if (!session) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-12 text-slate-900">
        <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-10 shadow-sm text-center">
          <h1 className="text-3xl font-semibold">Please sign in</h1>
          <p className="mt-3 text-slate-600">You must be logged in to access the business dashboard.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/login" className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-700">Login</Link>
            <Link href="/register" className="rounded-2xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50">Register</Link>
          </div>
        </div>
      </main>
    )
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  if (error) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-12 text-slate-900">
        <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-10 shadow-sm text-center">
          <h1 className="text-3xl font-semibold">Dashboard error</h1>
          <p className="mt-3 text-slate-600">{error}</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12 text-slate-900">
      <div className="mx-auto max-w-5xl space-y-8">
        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{business?.name}</p>
              <h1 className="mt-3 text-4xl font-semibold text-slate-900">Business dashboard</h1>
              <p className="mt-4 text-slate-600">Manage testimonials, update your profile, and publish your public wall.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/dashboard/profile" className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-100">Edit profile</Link>
              <Link href={`/wall/${business?.slug}`} className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-700">View public wall</Link>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50"
              >
                Logout
              </button>
            </div>
          </div>
        </section>

        <section className="grid gap-6 sm:grid-cols-3">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm text-slate-500">Pending testimonials</p>
            <p className="mt-4 text-4xl font-semibold text-slate-900">{totals.pending}</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm text-slate-500">Approved testimonials</p>
            <p className="mt-4 text-4xl font-semibold text-slate-900">{totals.approved}</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm text-slate-500">Rejected testimonials</p>
            <p className="mt-4 text-4xl font-semibold text-slate-900">{totals.rejected}</p>
          </div>
        </section>

        {business ? <TestimonialManager businessId={business.id} /> : null}
      </div>
    </main>
  )
}
