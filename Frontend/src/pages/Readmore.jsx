import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@base-ui/react/button";
import axiosImplemetation from "@/axiosImplement";
function Readmore() {
  const { id } = useParams();
  const [readmore, setReadmore] = useState();
  console.log(id);

  useEffect(() => {
    (async () => {
      try {
        const response = axiosImplemetation.get(`/readmore/${id}`);

        setReadmore((await response).data.data);
      } catch (error) {
        console.log(
          "readmore::error",
          error.response?.data?.message || error.message,
        );
      }
    })();
  });
  return (
    <main className="mx-auto max-w-4xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
      {/* Top Cover Image */}
      <div className="overflow-hidden rounded-2xl border bg-muted/30">
        <img
          src={`http://localhost:5000/${readmore.coverImage}`}
          alt={readmore.title}
          className="h-64 w-full object-cover sm:h-96"
        />
      </div>

      {/* Article Header & Description */}
      <article className="space-y-6">
        <header className="space-y-3 border-b pb-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs text-muted-foreground">{readmore.createdAt}</span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
           {readmore.title}
          </h1>

       
        </header>

        <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
          <p>{readmore.content}</p>
        </div>
      </article>

      {/* Like & Comment Section */}
      <section className="space-y-6 rounded-2xl border bg-muted/30 p-6 sm:p-8">
        {/* Like Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-5">
          <div className="flex items-center gap-3">
            <Button type="button" variant="outline" size="sm">
              Like
            </Button>
            <span className="text-sm text-muted-foreground">0 Likes</span>
          </div>

          <span className="text-sm text-muted-foreground">0 Comments</span>
        </div>

        {/* Add Comment Form */}
        <form className="space-y-3">
          <label
            htmlFor="comment"
            className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
          >
            Leave a Comment
          </label>
          <textarea
            id="comment"
            rows={3}
            placeholder="Write your comment..."
            className="w-full rounded-lg border border-input bg-background p-3 text-sm"
          />
          <Button type="submit" size="sm">
            Post Comment
          </Button>
        </form>

        {/* Comments List */}
        <div className="space-y-3 border-t pt-5">
          <div className="space-y-1.5 rounded-xl border bg-background p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold">Username</span>
              <span className="text-xs text-muted-foreground">Just now</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Sample comment text goes here.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Readmore;
