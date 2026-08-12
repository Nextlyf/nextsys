'use client'

import { FormEvent, useState } from 'react'

interface Props {
  businessSlug: string
}

export default function TestimonialForm({ businessSlug }: Props) {
  const [customerName, setCustomerName] = useState('')
  const [testimonialText, setTestimonialText] = useState('')
  const [starRating, setStarRating] = useState(5)
  const [socialPlatform, setSocialPlatform] = useState('Twitter')
  const [socialProfile, setSocialProfile] = useState('')
  const [showName, setShowName] = useState(true)
  const [showSocial, setShowSocial] = useState(false)
  const [consent, setConsent] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)
    setMessage(null)

    const response = await fetch(`/api/submit/${businessSlug}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customerName,
        testimonialText,
        starRating,
        socialPlatform,
        socialProfile,
        showName,
        showSocial,
        consent,
      }),
    })

    const result = await response.json()

    if (!response.ok) {
      setMessage(result.error || 'Unable to submit testimonial.')
      setIsSubmitting(false)
      return
    }

    setMessage('Your testimonial was submitted successfully and is pending approval.')
    setCustomerName('')
    setTestimonialText('')
    setStarRating(5)
    setSocialPlatform('Twitter')
    setSocialProfile('')
    setShowName(true)
    setShowSocial(false)
    setConsent(false)
    setIsSubmitting(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 rounded-3xl border border-slate-200 bg-slate-50 p-6">
      <label className="block text-sm font-medium text-slate-700">
        Your name
        <input
          value={customerName}
          onChange={(event) => setCustomerName(event.target.value)}
          className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-slate-400"
          placeholder="Optional"
        />
      </label>

      <label className="block text-sm font-medium text-slate-700">
        Testimonial
        <textarea
          value={testimonialText}
          onChange={(event) => setTestimonialText(event.target.value)}
          required
          rows={5}
          className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-slate-400"
          placeholder="Tell us about your experience"
        />
      </label>

      <div className="grid gap-6 md:grid-cols-2">
        <label className="block text-sm font-medium text-slate-700">
          Star rating
          <select
            value={starRating}
            onChange={(event) => setStarRating(Number(event.target.value))}
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-slate-400"
          >
            {[1, 2, 3, 4, 5].map((value) => (
              <option key={value} value={value}>
                {value} star{value > 1 ? 's' : ''}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-sm font-medium text-slate-700">
          Social platform
          <select
            value={socialPlatform}
            onChange={(event) => setSocialPlatform(event.target.value)}
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-slate-400"
          >
            {['Twitter', 'LinkedIn', 'Instagram', 'Facebook', 'Other'].map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block text-sm font-medium text-slate-700">
        Social handle or profile URL
        <input
          value={socialProfile}
          onChange={(event) => setSocialProfile(event.target.value)}
          className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-slate-400"
          placeholder="Optional"
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex items-center gap-3 text-sm font-medium text-slate-700">
          <input
            type="checkbox"
            checked={showName}
            onChange={(event) => setShowName(event.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-slate-900"
          />
          Show my name publicly
        </label>
        <label className="flex items-center gap-3 text-sm font-medium text-slate-700">
          <input
            type="checkbox"
            checked={showSocial}
            onChange={(event) => setShowSocial(event.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-slate-900"
          />
          Show my social profile publicly
        </label>
      </div>

      <label className="flex items-start gap-3 text-sm font-medium text-slate-700">
        <input
          type="checkbox"
          checked={consent}
          onChange={(event) => setConsent(event.target.checked)}
          className="mt-1 h-4 w-4 rounded border-slate-300 text-slate-900"
        />
        <span>I consent to this testimonial being reviewed and displayed by the business.</span>
      </label>

      <button
        type="submit"
        disabled={isSubmitting || !consent || testimonialText.length === 0}
        className="inline-flex w-full justify-center rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? 'Submitting…' : 'Submit testimonial'}
      </button>

      {message ? (
        <p className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700">{message}</p>
      ) : null}
    </form>
  )
}
