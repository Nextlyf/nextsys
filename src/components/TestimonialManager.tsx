'use client'

import { useCallback, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

interface Testimonial {
  id: string
  customer_name: string | null
  testimonial_text: string
  star_rating: number
  social_profile: string | null
  social_platform: string | null
  show_name: boolean
  show_social_profile: boolean
  status: string
  featured: boolean
  created_at: string
}

interface Props {
  businessId: string
}

export default function TestimonialManager({ businessId }: Props) {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [loading, setLoading] = useState(true)
  const [activeUpdate, setActiveUpdate] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const loadTestimonials = useCallback(async () => {
    setLoading(true)
    setError(null)

    const { data, error: fetchError } = await supabase
      .from('testimonials')
      .select('*')
      .eq('business_id', businessId)
      .order('created_at', { ascending: false })

    if (fetchError) {
      setError(fetchError.message)
      setLoading(false)
      return
    }

    setTestimonials(data ?? [])
    setLoading(false)
  }, [businessId])

  useEffect(() => {
    loadTestimonials()
  }, [businessId, loadTestimonials])

  const updateStatus = async (id: string, update: Partial<Testimonial>) => {
    setActiveUpdate(id)
    setError(null)

    const { error: updateError } = await supabase
      .from('testimonials')
      .update(update)
      .eq('id', id)

    setActiveUpdate(null)

    if (updateError) {
      setError(updateError.message)
      return
    }

    await loadTestimonials()
  }

  const deleteTestimonial = async (id: string) => {
    setActiveUpdate(id)
    setError(null)

    const { error: deleteError } = await supabase
      .from('testimonials')
      .delete()
      .eq('id', id)

    setActiveUpdate(null)

    if (deleteError) {
      setError(deleteError.message)
      return
    }

    await loadTestimonials()
  }

  return (
    <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Testimonial moderation</h2>
          <p className="mt-2 text-sm text-slate-600">Review new submissions and manage approved testimonials.</p>
        </div>
        <button
          type="button"
          onClick={loadTestimonials}
          className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
        >
          Refresh
        </button>
      </div>

      {error ? <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div> : null}
      {loading ? (
        <p className="text-sm text-slate-600">Loading testimonials…</p>
      ) : testimonials.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-600">No testimonials yet.</div>
      ) : (
        <div className="space-y-4">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="space-y-2">
                  <p className="text-base font-semibold text-slate-900">{testimonial.show_name && testimonial.customer_name ? testimonial.customer_name : 'Anonymous'}</p>
                  <p className="text-sm text-slate-600">{testimonial.show_social_profile && testimonial.social_profile ? `${testimonial.social_platform}: ${testimonial.social_profile}` : 'No public social profile'}</p>
                  <p className="text-sm text-slate-500">Submitted {new Date(testimonial.created_at).toLocaleString()}</p>
                </div>
                <div className="flex flex-wrap gap-2 text-sm">
                  <span className="rounded-full bg-slate-900 px-3 py-1 text-white">{testimonial.status}</span>
                  {testimonial.featured ? <span className="rounded-full bg-amber-500 px-3 py-1 text-slate-900">Featured</span> : null}
                </div>
              </div>

              <p className="mt-4 text-slate-700">{testimonial.testimonial_text}</p>
              <p className="mt-3 text-sm text-slate-600">Rating: {testimonial.star_rating} ★</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {testimonial.status === 'submitted' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => updateStatus(testimonial.id, { status: 'approved' })}
                      disabled={activeUpdate === testimonial.id}
                      className="rounded-2xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500 disabled:opacity-60"
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => updateStatus(testimonial.id, { status: 'rejected' })}
                      disabled={activeUpdate === testimonial.id}
                      className="rounded-2xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-500 disabled:opacity-60"
                    >
                      Reject
                    </button>
                  </>
                ) : null}
                {testimonial.status !== 'archived' ? (
                  <button
                    type="button"
                    onClick={() => updateStatus(testimonial.id, { status: 'archived' })}
                    disabled={activeUpdate === testimonial.id}
                    className="rounded-2xl bg-slate-500 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-400 disabled:opacity-60"
                  >
                    Archive
                  </button>
                ) : null}
                {testimonial.status === 'approved' ? (
                  <button
                    type="button"
                    onClick={() => updateStatus(testimonial.id, { featured: !testimonial.featured })}
                    disabled={activeUpdate === testimonial.id}
                    className="rounded-2xl bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-amber-400 disabled:opacity-60"
                  >
                    {testimonial.featured ? 'Unfeature' : 'Feature'}
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={() => deleteTestimonial(testimonial.id)}
                  disabled={activeUpdate === testimonial.id}
                  className="rounded-2xl bg-rose-700 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-600 disabled:opacity-60"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
