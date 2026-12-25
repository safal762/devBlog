import { Link, NavLink } from "react-router";
import { CardImage } from "../components/Cards";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import axiosImplemetation from "@/axiosImplement";
import parse from "html-react-parser";
import truncate from "truncate-html";
export default function Blogs() {
  const [post, setPost] = useState([]);
  useEffect(() => {
    (async () => {
      try {
        const response = await axiosImplemetation.get("/post/get-all-posts");

        setPost(response.data.data);

      } catch (error) {
        console.log(
          "allBlogs:: error::",
          error.response?.data?.message || error.message,
        );
        throw error;
      }
    })();
  }, []);
  return (
    <main className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
      {/* Header & Breadcrumb */}
      <header className="space-y-4 border-b pb-8">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs text-muted-foreground"
        >
          <Link to="/" className="hover:text-foreground hover:underline">
            Home
          </Link>
          <span>/</span>
          <span className="font-medium text-foreground">Blogs</span>
        </nav>

        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-2">
            <Badge variant="secondary">ARCHIVE</Badge>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              All Articles
            </h1>
            <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
              Browse every published story and guide from the editorial feed.
            </p>
          </div>

          <span className="text-xs font-medium text-muted-foreground">
            {post.length} {post.length === 1 ? "article" : "articles"}
          </span>
        </div>
      </header>

      {/* Category Filter Bar */}
      <nav aria-label="Blog categories" className="flex flex-wrap gap-2">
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
          to="/blogs?category=news"
          className="inline-flex h-8 items-center justify-center rounded-full border border-input bg-background px-3.5 text-xs font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          News
        </NavLink>
        <NavLink
          to="/blogs?category=tech"
          className="inline-flex h-8 items-center justify-center rounded-full border border-input bg-background px-3.5 text-xs font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          Tech
        </NavLink>
        <NavLink
          to="/blogs?category=lifestyle"
          className="inline-flex h-8 items-center justify-center rounded-full border border-input bg-background px-3.5 text-xs font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          Lifestyle
        </NavLink>
      </nav>

      {/* Posts Grid */}
      <section className="rounded-2xl border bg-muted/30 p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {post.map((posts) => (
            <CardImage
              image={`http://localhost:5000/${posts.coverImage}`}
              alt={posts.title}
              badge="NEWS"
              title={posts.title}
              description={parse(truncate(posts.content, 20))} // parse convert html elements to the normal text and truncate creates limitation in content
              to={posts.slug}
              key={posts._id}
            >
              Read Article
            </CardImage>
          ))}
        </div>
      </section>
    </main>
  );
}
