import { Link, NavLink } from "react-router"
import { CardImage } from "../components/Cards"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <main className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
      {/* 1. Asymmetric Editorial Hero: Cover Story + Spotlight CardImage */}
      <section className="grid grid-cols-1 items-center gap-8 rounded-2xl border bg-muted/30 p-6 sm:p-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div className="flex items-center gap-2.5">
            <Badge>COVER STORY</Badge>
            <span className="text-xs font-medium text-muted-foreground">
              Date • Read time
            </span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl lg:leading-[1.15]">
            <Link to="/blog/cover-story" className="hover:underline">
              Cover Story Headline Goes Here
            </Link>
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Cover story summary or excerpt goes here.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button size="lg" asChild>
              <Link to="/blog/cover-story">Start Reading</Link>
            </Button>
         
          </div>
        </div>

        <div className="lg:col-span-5">
          <CardImage
            image=""
            alt=""
            badge="SPOTLIGHT"
            title="Spotlight Article Title"
            description="Spotlight article description goes here."
            to="/blog/spotlight"
          >
            Read Spotlight
          </CardImage>
        </div>
      </section>

      {/* 2. Numbered Trending Strip */}
      <section className="border-y py-6">
        <div className="mb-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">
          Trending This Week
        </div>

        <div className="grid grid-cols-1 gap-6 divide-y md:grid-cols-3 md:divide-x md:divide-y-0">
          <Link
            to="/blog/trending-1"
            className="group flex items-start gap-4"
          >
            <span className="text-3xl font-extrabold tracking-tighter text-muted-foreground/40 transition-colors group-hover:text-primary">
              01
            </span>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-[11px] font-semibold tracking-wider text-muted-foreground">
                <span>CATEGORY</span>
                <span>•</span>
                <span>Read time</span>
              </div>
              <h3 className="text-sm font-semibold leading-snug group-hover:underline">
                Trending Article Title 1
              </h3>
            </div>
          </Link>

          <Link
            to="/blog/trending-2"
            className="group flex items-start gap-4 pt-4 md:pt-0 md:pl-6"
          >
            <span className="text-3xl font-extrabold tracking-tighter text-muted-foreground/40 transition-colors group-hover:text-primary">
              02
            </span>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-[11px] font-semibold tracking-wider text-muted-foreground">
                <span>CATEGORY</span>
                <span>•</span>
                <span>Read time</span>
              </div>
              <h3 className="text-sm font-semibold leading-snug group-hover:underline">
                Trending Article Title 2
              </h3>
            </div>
          </Link>

          <Link
            to="/blog/trending-3"
            className="group flex items-start gap-4 pt-4 md:pt-0 md:pl-6"
          >
            <span className="text-3xl font-extrabold tracking-tighter text-muted-foreground/40 transition-colors group-hover:text-primary">
              03
            </span>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-[11px] font-semibold tracking-wider text-muted-foreground">
                <span>CATEGORY</span>
                <span>•</span>
                <span>Read time</span>
              </div>
              <h3 className="text-sm font-semibold leading-snug group-hover:underline">
                Trending Article Title 3
              </h3>
            </div>
          </Link>
        </div>
      </section>

      {/* 3. Category Filter NavLinks + Blog Grid */}
      <section className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Latest Articles</h2>
            <p className="text-sm text-muted-foreground">
              Browse stories by topic or dive into our newest publications.
            </p>
          </div>

          <nav aria-label="Blog Categories" className="flex flex-wrap gap-2">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `inline-flex h-8 items-center justify-center rounded-full border px-3 text-xs font-medium transition-colors ${
                  isActive
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-input bg-background hover:bg-accent hover:text-accent-foreground"
                }`
              }
            >
              All
            </NavLink>

            <NavLink
              to="/category/tech"
              className={({ isActive }) =>
                `inline-flex h-8 items-center justify-center rounded-full border px-3 text-xs font-medium transition-colors ${
                  isActive
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-input bg-background hover:bg-accent hover:text-accent-foreground"
                }`
              }
            >
              Tech
            </NavLink>

            <NavLink
              to="/category/lifestyle"
              className={({ isActive }) =>
                `inline-flex h-8 items-center justify-center rounded-full border px-3 text-xs font-medium transition-colors ${
                  isActive
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-input bg-background hover:bg-accent hover:text-accent-foreground"
                }`
              }
            >
              Lifestyle
            </NavLink>

            <NavLink
              to="/category/travel"
              className={({ isActive }) =>
                `inline-flex h-8 items-center justify-center rounded-full border px-3 text-xs font-medium transition-colors ${
                  isActive
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-input bg-background hover:bg-accent hover:text-accent-foreground"
                }`
              }
            >
              Travel
            </NavLink>

            <NavLink
              to="/category/marketing"
              className={({ isActive }) =>
                `inline-flex h-8 items-center justify-center rounded-full border px-3 text-xs font-medium transition-colors ${
                  isActive
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-input bg-background hover:bg-accent hover:text-accent-foreground"
                }`
              }
            >
              Marketing
            </NavLink>

            <NavLink
              to="/category/news"
              className={({ isActive }) =>
                `inline-flex h-8 items-center justify-center rounded-full border px-3 text-xs font-medium transition-colors ${
                  isActive
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-input bg-background hover:bg-accent hover:text-accent-foreground"
                }`
              }
            >
              News
            </NavLink>
          </nav>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <CardImage
            image=""
            alt=""
            badge="CATEGORY"
            title="Article Title 1"
            description="Article description goes here."
            to="/blog/article-1"
          >
            Read Article
          </CardImage>

          <CardImage
            image=""
            alt=""
            badge="CATEGORY"
            title="Article Title 2"
            description="Article description goes here."
            to="/blog/article-2"
          >
            Read Article
          </CardImage>

          <CardImage
            image=""
            alt=""
            badge="CATEGORY"
            title="Article Title 3"
            description="Article description goes here."
            to="/blog/article-3"
          >
            Read Article
          </CardImage>
        </div>
      </section>
    </main>
  )
}