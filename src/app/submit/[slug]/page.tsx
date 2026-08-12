import { supabaseServer } from '@/lib/supabaseServer'
import TestimonialForm from '@/components/TestimonialForm'

interface Props {
  params: {
    slug: string
  }
}

export default async function BusinessSubmitPage({ params }: Props) {
  const { data: business, error } = await supabaseServer
    .from('businesses')
    .select('name,description')
    .eq('slug', params.slug)
    .maybeSingle()

  if (error || !business) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-12 text-slate-900">
        <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm text-center">
          <h1 className="text-3xl font-semibold">Business not found</h1>
          <p className="mt-3 text-slate-600">We could not find a business matching that submission link.</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12 text-slate-900">
      <div className="mx-auto max-w-5xl space-y-6">
        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-semibold">Submit a testimonial for {business.name}</h1>
          <p className="mt-3 text-slate-600">{business.description || 'Share your experience with this business.'}</p>
        </section>

        <TestimonialForm businessSlug={params.slug} />
      </div>
    </main>
  )
}
