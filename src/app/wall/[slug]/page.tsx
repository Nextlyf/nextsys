import { supabaseServer } from '@/lib/supabaseServer'
import { TestimonialCard } from '@/components/TestimonialCard'

interface Props {
  params: {
    slug: string
  }
}

export default async function WallPage({ params }: Props) {
  const { data: business, error: businessError } = await supabaseServer
    .from('businesses')
    .select('id, name, description, logo_url, website, social_links')
    .eq('slug', params.slug)
    .maybeSingle()

  if (businessError || !business) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-12 text-slate-900">
        <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm text-center">
          <h1 className="text-3xl font-semibold">Wall not found</h1>
          <p className="mt-3 text-slate-600">We could not find a public wall for this business.</p>
        </div>
      </main>
    )
  }

  const { data: testimonials } = await supabaseServer
    .from('testimonials')
    .select('*')
    .eq('business_id', business.id)
    .eq('status', 'approved')
    .order('featured', { ascending: false })
    .order('created_at', { ascending: false })

  const testimonialsList = testimonials ?? []

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12 text-slate-900">
      <div className="mx-auto max-w-6xl space-y-10">
        <section className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{business.name}</p>
              <h1 className="mt-3 text-4xl font-semibold text-slate-900">Customer testimonials</h1>
              <p className="mt-4 max-w-2xl text-slate-600">{business.description || 'Read the latest customer feedback for this business.'}</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-6 text-sm text-slate-600">
              <p className="font-semibold text-slate-900">Share this wall</p>
              <p className="mt-2">Send customers a link to submit feedback or share the wall with prospects.</p>
              <p className="mt-4 break-all text-slate-500">{process.env.NEXT_PUBLIC_APP_URL}/wall/{params.slug}</p>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          {testimonialsList.length > 0 ? (
            testimonialsList.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial as any} />
            ))
          ) : (
            <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm lg:col-span-3">
              <h2 className="text-2xl font-semibold text-slate-900">No approved testimonials yet</h2>
              <p className="mt-3 text-slate-600">Visitors can submit feedback using the business submission link, and approved testimonials will appear here.</p>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
