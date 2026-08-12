interface TestimonialProps {
  testimonial: {
    customer_name: string | null
    testimonial_text: string
    star_rating: number
    social_profile: string | null
    social_platform: string | null
    show_name: boolean
    show_social_profile: boolean
    featured: boolean
    created_at: string
  }
}

export function TestimonialCard({ testimonial }: TestimonialProps) {
  const displayName = testimonial.show_name && testimonial.customer_name ? testimonial.customer_name : 'Anonymous'
  const profileLink = testimonial.show_social_profile && testimonial.social_profile ? testimonial.social_profile : null

  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-base font-semibold text-slate-900">{displayName}</p>
          {profileLink ? (
            <p className="text-sm text-slate-500">{testimonial.social_platform}: {profileLink}</p>
          ) : null}
        </div>
        {testimonial.featured ? (
          <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white">Featured</span>
        ) : null}
      </div>

      <div className="mt-4 flex items-center gap-2 text-slate-600">
        <span className="text-sm font-semibold">{testimonial.star_rating}★</span>
        <span className="text-sm">•</span>
        <span className="text-sm">{new Date(testimonial.created_at).toLocaleDateString()}</span>
      </div>

      <p className="mt-4 text-slate-700">{testimonial.testimonial_text}</p>
    </article>
  )
}
