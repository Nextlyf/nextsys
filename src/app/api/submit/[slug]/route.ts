import { NextRequest, NextResponse } from 'next/server'
import { supabaseServer } from '@/lib/supabaseServer'

export async function POST(request: NextRequest, context: { params: { slug: string } }) {
  const { slug } = context.params
  const body = await request.json().catch(() => null)

  if (!body) {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  const {
    customerName,
    testimonialText,
    starRating,
    socialPlatform,
    socialProfile,
    showName,
    showSocial,
    consent,
  } = body

  if (!testimonialText || typeof testimonialText !== 'string') {
    return NextResponse.json({ error: 'Testimonial text is required.' }, { status: 400 })
  }

  if (typeof starRating !== 'number' || starRating < 1 || starRating > 5) {
    return NextResponse.json({ error: 'Rating must be between 1 and 5.' }, { status: 400 })
  }

  if (consent !== true) {
    return NextResponse.json({ error: 'Consent is required to submit a testimonial.' }, { status: 400 })
  }

  const businessResponse = await supabaseServer
    .from('businesses')
    .select('id')
    .eq('slug', slug)
    .maybeSingle()

  if (businessResponse.error || !businessResponse.data) {
    return NextResponse.json({ error: 'Business not found.' }, { status: 404 })
  }

  const insertResponse = await supabaseServer.from('testimonials').insert([
    {
      business_id: businessResponse.data.id,
      customer_name: customerName || null,
      testimonial_text: testimonialText,
      star_rating: starRating,
      social_profile: socialProfile || null,
      social_platform: socialPlatform || null,
      show_name: Boolean(showName),
      show_social_profile: Boolean(showSocial),
      consent: true,
      status: 'submitted',
    },
  ])

  if (insertResponse.error) {
    return NextResponse.json({ error: insertResponse.error.message }, { status: 500 })
  }

  return NextResponse.json({ ok: true }, { status: 201 })
}

