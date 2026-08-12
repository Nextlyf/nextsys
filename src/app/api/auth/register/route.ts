import { NextRequest, NextResponse } from 'next/server'
import { supabaseServer } from '@/lib/supabaseServer'

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null)

  if (!body) {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  const { email, password, businessName } = body

  if (!email || !password || !businessName) {
    return NextResponse.json({ error: 'Email, password, and business name are required.' }, { status: 400 })
  }

  const { data, error } = await supabaseServer.auth.admin.createUser({
    email,
    password,
    user_metadata: { business_name: businessName },
  })

  if (error || !data.user) {
    return NextResponse.json({ error: error?.message || 'Unable to create user.' }, { status: 500 })
  }

  const businessSlug = businessName.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
  const uniqueSlug = `${businessSlug}-${Math.random().toString(36).slice(2, 7)}`

  const insertResponse = await supabaseServer.from('businesses').insert([
    {
      name: businessName,
      slug: uniqueSlug,
      owner_id: data.user.id,
    },
  ])

  if (insertResponse.error) {
    return NextResponse.json({ error: insertResponse.error.message }, { status: 500 })
  }

  return NextResponse.json({ ok: true, businessSlug: uniqueSlug })
}
