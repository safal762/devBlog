import { Link, NavLink } from "react-router"
import { CardImage } from "../components/Cards"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import axiosImplemetation from "@/axiosImplement"
import parse from "html-react-parser"
import truncate from "truncate-html"

export default function Home() {
  const [post,setPost]=useState([])
  useEffect(()=>{
    ;(async()=>{
      try {
        const response = await axiosImplemetation.get("/post/latest-post")
        
        setPost(response.data.data)
        console.log(post[0].coverImage)
      } catch (error) {
        console.log("home::error::",error.response?.data?.message || error.message )
      }
    })()
  },[])
  return (
   <div className="mx-auto max-w-7xl px-4 pt-8 pb-16 sm:px-6 sm:pt-10 sm:pb-20 lg:px-8">
  {/* Hero / Spotlight section */}
  <div className="mb-10 rounded-2xl border border-slate-200 bg-slate-50/80 p-6 shadow-sm sm:p-8 lg:grid lg:grid-cols-12 lg:items-center lg:gap-8">
    <div className="space-y-4 lg:col-span-7">
      {post[0] && (
        <>
          <span className="inline-block rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold tracking-wider text-white uppercase">
            Spotlight
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            {post[0].title}
          </h1>
          <div className="text-base leading-relaxed text-slate-600 sm:text-lg">
            {parse(truncate(post[0].content, 20))}
          </div>
          <div className="pt-2">
            <a
              href={`readmore/${post[0]._id}`}
              className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
            >
              Read More
            </a>
          </div>
        </>
      )}
    </div>

    <div className="mt-6 lg:col-span-5 lg:mt-0">
      {post[0] && (
        <img
          src={`https://devblog-snai.onrender.com/${post[0].coverImage}`}
          alt={post[0].title}
          className="h-64 w-full rounded-xl object-cover shadow-sm sm:h-80"
        />
      )}
    </div>
  </div>

  {/* Cards below (your exact splice logic) */}
  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {post.splice(1).map((item) => {
      return (
        <CardImage
          key={item.title}
          image={`https://devblog-snai.onrender.com/${item.coverImage}`}
          alt={item.title}
          title={item.title}
          description={parse(truncate(item.content, 20))}
          children="Read More"
          to={`readmore/${item._id}`}
        />
      )
    })}
  </div>
</div>
  )
}