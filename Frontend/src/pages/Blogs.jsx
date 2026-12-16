import { Link, NavLink } from "react-router"
import { CardImage } from "../components/Cards"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function Blogs() {
  return (
    <main className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
      {/* 1. Page Header & Breadcrumb */}
      <header className="space-y-4 border-b pb-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-foreground hover:underline">
            Home
          </Link>
          <span>/</span>
          <span className="font-medium text-foreground">All Blogs</span>
        </nav>

        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-2">
            <Badge variant="secondary">ARCHIVE</Badge>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              All Articles & Deep Dives
            </h1>
            <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
              Explore every story, analysis, and field guide across technology, lifestyle, travel, marketing, and global news.
            </p>
          </div>

          <div className="text-xs font-medium text-muted-foreground">
            Showing 1–9 of 24 articles
          </div>
        </div>
      </header>

      {/* 2. Category NavLinks + Search & Sort Toolbar */}
      <section className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        {/* Category Filter Tabs */}
        <nav aria-label="Blog Categories" className="flex flex-wrap gap-2">
          <NavLink
            to="/blogs"
            end
            className={({ isActive }) =>
              `inline-flex h-8 items-center justify-center rounded-full border px-3.5 text-xs font-medium transition-colors ${
                isActive
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-input bg-background hover:bg-accent hover:text-accent-foreground"
              }`
            }
          >
            All
          </NavLink>

          <NavLink
            to="/blogs?category=tech"
            className={({ isActive }) =>
              `inline-flex h-8 items-center justify-center rounded-full border px-3.5 text-xs font-medium transition-colors ${
                isActive
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-input bg-background hover:bg-accent hover:text-accent-foreground"
              }`
            }
          >
            Tech
          </NavLink>

          <NavLink
            to="/blogs?category=lifestyle"
            className={({ isActive }) =>
              `inline-flex h-8 items-center justify-center rounded-full border px-3.5 text-xs font-medium transition-colors ${
                isActive
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-input bg-background hover:bg-accent hover:text-accent-foreground"
              }`
            }
          >
            Lifestyle
          </NavLink>

          <NavLink
            to="/blogs?category=travel"
            className={({ isActive }) =>
              `inline-flex h-8 items-center justify-center rounded-full border px-3.5 text-xs font-medium transition-colors ${
                isActive
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-input bg-background hover:bg-accent hover:text-accent-foreground"
              }`
            }
          >
            Travel
          </NavLink>

          <NavLink
            to="/blogs?category=marketing"
            className={({ isActive }) =>
              `inline-flex h-8 items-center justify-center rounded-full border px-3.5 text-xs font-medium transition-colors ${
                isActive
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-input bg-background hover:bg-accent hover:text-accent-foreground"
              }`
            }
          >
            Marketing
          </NavLink>

          <NavLink
            to="/blogs?category=news"
            className={({ isActive }) =>
              `inline-flex h-8 items-center justify-center rounded-full border px-3.5 text-xs font-medium transition-colors ${
                isActive
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-input bg-background hover:bg-accent hover:text-accent-foreground"
              }`
            }
          >
            News
          </NavLink>
        </nav>

      </section>

      {/* 3. Main Blog Grid (3 Columns) */}
      <section aria-label="All Blog Posts">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <CardImage
            image=""
            alt=""
            badge="TECH • 5 MIN"
            title="Article Title 1"
            description="Article description goes here."
            to="/blog/article-1"
          >
            Read Article
          </CardImage>

          <CardImage
            image=""
            alt=""
            badge="LIFESTYLE • 4 MIN"
            title="Article Title 2"
            description="Article description goes here."
            to="/blog/article-2"
          >
            Read Article
          </CardImage>

          <CardImage
            image=""
            alt=""
            badge="TRAVEL • 6 MIN"
            title="Article Title 3"
            description="Article description goes here."
            to="/blog/article-3"
          >
            Read Article
          </CardImage>

          <CardImage
            image=""
            alt=""
            badge="MARKETING • 5 MIN"
            title="Article Title 4"
            description="Article description goes here."
            to="/blog/article-4"
          >
            Read Article
          </CardImage>

          <CardImage
            image=""
            alt=""
            badge="NEWS • 3 MIN"
            title="Article Title 5"
            description="Article description goes here."
            to="/blog/article-5"
          >
            Read Article
          </CardImage>

          <CardImage
            image=""
            alt=""
            badge="TECH • 7 MIN"
            title="Article Title 6"
            description="Article description goes here."
            to="/blog/article-6"
          >
            Read Article
          </CardImage>
        </div>
      </section>

      {/* 4. Pagination Controls */}
      <nav
        aria-label="Pagination"
        className="flex items-center justify-center gap-1.5 border-t pt-8"
      >
        <Button variant="outline" size="sm" asChild>
          <Link to="/blogs?page=1">Previous</Link>
        </Button>

        <Button variant="default" size="sm" asChild>
          <Link to="/blogs?page=1" aria-current="page">
            1
          </Link>
        </Button>

        <Button variant="outline" size="sm" asChild>
          <Link to="/blogs?page=2">2</Link>
        </Button>

        <Button variant="outline" size="sm" asChild>
          <Link to="/blogs?page=3">3</Link>
        </Button>

        <span className="px-2 text-sm text-muted-foreground">...</span>

        <Button variant="outline" size="sm" asChild>
          <Link to="/blogs?page=2">Next</Link>
        </Button>
      </nav>
    </main>
  )
}