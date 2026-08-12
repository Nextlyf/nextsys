import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col items-start justify-center gap-8 px-6 py-12">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Nextlyf MVP</p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Build testimonial walls for businesses.
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-slate-700">
            Collect customer testimonials, approve the best ones, and publish a public wall that drives trust and conversions.
          </p>
        </div>

        <div className="grid w-full gap-4 sm:grid-cols-2">
          <Link href="/register" className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
            <h2 className="text-xl font-semibold">Register</h2>
            <p className="mt-2 text-sm text-slate-600">Create a business account to manage testimonials and publish your wall.</p>
          </Link>
          <Link href="/login" className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
            <h2 className="text-xl font-semibold">Login</h2>
            <p className="mt-2 text-sm text-slate-600">Sign in to access the dashboard and review incoming testimonials.</p>
          </Link>
        </div>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold">MVP Status</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            <li>✅ Project scaffold initialized</li>
            <li>⚙️ Tailwind + TypeScript configured</li>
            <li>🧠 Supabase integration scaffolding pending</li>
            <li>📋 Core MVP task list created</li>
          </ul>
        </section>
      </div>
    </main>
  )
}
