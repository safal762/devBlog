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
    <div>
    {
      categoryPost.map((item)=>{
        return(
            <CardImage
            key={item.name}
          image={`http://localhost:5000/${item.coverImage}`}
          alt={item.title}
          badge="NEWS"
          title={item.title}
          description={parse(truncate(item.content,20))}
          children="Read more"
          to={`/readmore/${item._id}`}
      />

        )
      })
    }
    </div>
  )
}

export default CatogeryBlogs