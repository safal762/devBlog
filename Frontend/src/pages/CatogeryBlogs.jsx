import axiosImplemetation from '@/axiosImplement'
import { CardImage } from '@/components/Cards'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import parse from "html-react-parser"
import truncate from 'truncate-html'
function CatogeryBlogs() {
  const {id}=useParams()
  const [categoryPost,setCatogeryPost]=useState([])

  useEffect(()=>{
    ;(async()=>{
      try {
        const response = await axiosImplemetation.get(`/post/catogery-post/${id}`)
        setCatogeryPost(response.data.data)
      } catch (error) {
          console.log("CatogeryBlog :: error::",error.response?.data?.message || error.message)
      }
    })()
  },[id])
  return (
   <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
  <div className="mb-8 flex flex-col gap-2 border-b border-slate-200/80 pb-5 sm:flex-row sm:items-end sm:justify-between">
    <div>
      <span className="inline-block rounded-full bg-slate-900 px-3 py-1 text-[11px] font-semibold tracking-widest text-white uppercase">
        Category Feed
      </span>
      <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        Latest Stories
      </h2>
    </div>
  </div>

  <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 [&>*]:h-full [&>*]:rounded-2xl [&>*]:border [&>*]:border-slate-200/90 [&>*]:bg-white [&>*]:shadow-sm">
    {categoryPost.map((item) => {
      return (
        <CardImage
          key={item.name}
          image={`https://devblog-snai.onrender.com/${item.coverImage}`}
          alt={item.title}
          badge="NEWS"
          title={item.title}
          description={parse(truncate(item.content, 20))}
          children="Read more"
          to={`/readmore/${item._id}`}
        />
      )
    })}
  </div>
</section>
  )
}

export default CatogeryBlogs