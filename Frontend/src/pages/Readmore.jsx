import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axiosImplemetation from "@/axiosImplement";
import parse from "html-react-parser"
import InputField from "@/components/Input";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

function Readmore() {
  const { id } = useParams();
  const [readmore, setReadmore] = useState(null);
  const [likes,setLikes]=useState()
  const [comment,setComments]=useState([])
  const {register,handleSubmit,formState:{errors}}=useForm()
  useEffect(() => {
    (async () => {
      try {
        const response = await  axiosImplemetation.get(`/post/readmore/${id}`);
        setReadmore(response.data.data);
      } catch (error) {
        console.log(
          "readmore::error",
          error.response?.data?.message || error.message,
        );
      }
    })();
  },[id]);
  
  const like=async()=>{
    try {
      const response = await axiosImplemetation.post(`like/liked/${id}`)
      setLikes(response.data.data)
      
    } catch (error) {
      console.log("like::error::",error.response?.data?.message || error.message)
    }
  }
  const postComment=async(data)=>{
  try {
    const response = await axiosImplemetation.post(`/comments/create-comment/${id}`,data)
    toast.success("commented sucessfully")
    setComments((prev)=>{
   return  [...prev,response.data.data]

    })
    
  } catch (error) {
    console.log("comments::error::",error.response?.data?.message || error.mesage)
    console.log("failed to comment")
  }
  }
  return (
  readmore && (
  <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
  <div className="overflow-hidden rounded-3xl border border-border/60 shadow-sm">
    <img
      src={`https://devblog-snai.onrender.com/${readmore.coverImage}`}
      alt={readmore.title}
      className="aspect-[16/9] w-full object-cover"
    />
  </div>

  <header className="mt-8 border-b border-border/60 pb-6">
    <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
      {readmore.title}
    </h1>
    <span>views {readmore.views}</span>
  </header>

  <div className="mt-7 text-[17px] leading-8 text-foreground/85">
   {parse(readmore.content)}
  </div>

  <section className="mt-12 border-t border-border/60 pt-8">
    <div className="flex items-center justify-between">
      <button
        type="button"
        className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition hover:bg-muted"
        onClick={like}
      >
        <span>Like</span>
        <span className="text-muted-foreground">{likes}</span>
      </button>

      <span className="text-sm text-muted-foreground">Comments</span>
    </div>

    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end">
     <form onSubmit={handleSubmit(postComment)}>
      <InputField
      label="comment"
      type="textarea"
      placeholder="Enter comments"
      {...register("content",{
        required:"comment is required"
      })}
     />
     {
      errors && (
      <p>{errors.content?.message}</p>
      )
     }
      <button
        type="submit"
        className="h-11 shrink-0 rounded-full bg-foreground px-5 text-sm font-medium text-background transition hover:opacity-90"
      >
        Post
      </button>
     </form>
    </div>

    <div className="mt-6 space-y-3">
      <div className="rounded-2xl bg-muted/30 px-4 py-3.5">
        <p className="text-sm text-muted-foreground">{comment?comment.map((comment,index)=><small key={index}>{comment.comment} <br/> </small> ):"No comments yet."}</p>
      </div>
    </div>
  </section>
</article>
  )
  );
}

export default Readmore;
