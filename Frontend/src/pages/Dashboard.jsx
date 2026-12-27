import axiosImplemetation from '@/axiosImplement'
import React, { useEffect, useState } from 'react'
 import { Link } from "react-router-dom"
import { toast } from 'sonner'
function Dashboard() {
  const[post,setPost]=useState([])
  const[user,setUser]=useState()
  useEffect(()=>{
    ;(async()=>{
      try {
        const response = await axiosImplemetation.get("/post/user-post")
        const response2= await axiosImplemetation.get("/user/get-current-user")
        setPost(response.data.data)
        setUser(response2.data.data)
        console.log(post)
      } catch (error) {
          console.log("dashboard::error::",error.response?.data?.message || error.message)
      }
    })()
  },[])

  const deletePost=async(id)=>{
    try {
      const response= await axiosImplemetation.delete(`/post/delete-post/${id}`)
      toast.success("post deleted sucessfully")
    } catch (error) {
      console.log("deletePost::error::",error.response?.data?.message || error.message)
      toast.warning("failed to delete post")
    }
  }
  return (
 

<div className="mx-auto max-w-7xl space-y-8 px-4 pt-8 pb-16 sm:px-6 sm:pt-10 sm:pb-20 lg:px-8">
  {/* Top User Header */}
  <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5 shadow-sm sm:p-6">
    {user && (
      <div className="flex items-center gap-4">
        <img
          src={`https://devblog-snai.onrender.com/${user.avatar}`}
          alt={user.fullname}
          className="h-14 w-14 rounded-full border border-slate-200 object-cover shadow-sm"
        />
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {user.username}
        </h1>
      </div>
    )}
  </div>

  {/* My Blogs Table */}
  <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
    <div className="border-b border-slate-200 bg-slate-50/70 px-6 py-4">
      <h2 className="text-lg font-semibold tracking-tight text-slate-900">
        My Blogs
      </h2>
    </div>

    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold tracking-wider text-slate-600 uppercase">
          <tr>
            <th className="px-6 py-3.5">Title</th>
            <th className="px-6 py-3.5 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {post &&
            post.map((item) => {
              return (
                <tr key={item._id ?? item.title} className="bg-white">
                  <td className="px-6 py-4 font-medium text-slate-900">
                    <h1>{item.title}</h1>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        to={`/edit/${item._id}`}
                        className="rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700"
                      >
                        Edit
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          deletePost(item._id)
                        }}
                        className="rounded-lg bg-red-600 px-3.5 py-1.5 text-xs font-medium text-white"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
        </tbody>
      </table>
    </div>
  </div>
</div>
  )
}

export default Dashboard