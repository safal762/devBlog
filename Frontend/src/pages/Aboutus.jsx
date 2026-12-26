import { Link } from "react-router-dom"

export default function AboutUs() {
  return (
    <main className="mx-auto max-w-7xl space-y-16 px-4 pt-10 pb-20 sm:px-6 lg:px-8">
      {/* 1. Hero Section */}
      <section className="rounded-3xl border border-slate-200 bg-slate-50/80 px-6 py-14 text-center shadow-sm sm:px-12 sm:py-20">
        <span className="inline-block rounded-full bg-slate-900 px-3.5 py-1 text-xs font-semibold tracking-widest text-white uppercase">
          About Us
        </span>
        <h1 className="mx-auto mt-5 max-w-3xl text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.15]">
          Stories worth reading, built for curious minds.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          We are an independent publishing platform dedicated to thoughtful
          articles, fresh perspectives, and clean reading experiences across
          technology, lifestyle, travel, and news.
        </p>
      </section>

      {/* 2. Mission & Stats */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        <div className="space-y-4 lg:col-span-7">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Our Mission
          </h2>
          <p className="text-base leading-relaxed text-slate-600">
            In a noisy digital world, we focus on clarity. Every post published
            here is written to inform, inspire, or start a meaningful
            conversation—without clutter or distractions.
          </p>
          <p className="text-base leading-relaxed text-slate-600">
            Whether you are exploring a new topic, catching up on the latest
            updates, or sharing your own voice through our dashboard, our goal
            is to make reading and publishing effortless.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-3xl font-bold tracking-tight text-slate-900">
              100+
            </p>
            <p className="mt-1 text-sm text-slate-600">Published Articles</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-3xl font-bold tracking-tight text-slate-900">
              50k+
            </p>
            <p className="mt-1 text-sm text-slate-600">Monthly Readers</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-3xl font-bold tracking-tight text-slate-900">
              5+
            </p>
            <p className="mt-1 text-sm text-slate-600">Core Categories</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-3xl font-bold tracking-tight text-slate-900">
              24/7
            </p>
            <p className="mt-1 text-sm text-slate-600">Open Access</p>
          </div>
        </div>
      </section>

      {/* 3. What We Value */}
      <section className="space-y-6">
        <div className="border-b border-slate-200 pb-4">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            What We Value
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <span className="text-xs font-bold tracking-widest text-slate-400">
              01
            </span>
            <h3 className="mt-2 text-lg font-semibold text-slate-900">
              Quality First
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Every article prioritizes accuracy, clear structure, and genuine
              value for the reader over clickbait.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <span className="text-xs font-bold tracking-widest text-slate-400">
              02
            </span>
            <h3 className="mt-2 text-lg font-semibold text-slate-900">
              Clean Design
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              A minimal, distraction-free reading environment lets the words and
              images take center stage.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <span className="text-xs font-bold tracking-widest text-slate-400">
              03
            </span>
            <h3 className="mt-2 text-lg font-semibold text-slate-900">
              Open Voices
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Anyone with a perspective can write, edit, and manage their own
              stories right from the dashboard.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Call to Action */}
      <section className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-slate-200 bg-slate-900 px-6 py-12 text-center text-white sm:flex-row sm:px-12 sm:text-left">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Ready to explore?
          </h2>
          <p className="max-w-xl text-sm text-slate-300 sm:text-base">
            Dive into our latest stories or start writing your own post today.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/"
            className="rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-slate-900"
          >
            Browse Articles
          </Link>
        </div>
      </section>
    </main>
  )
}