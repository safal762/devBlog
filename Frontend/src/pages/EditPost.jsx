import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useParams } from 'react-router-dom'
import { ButtonDefault } from '@/components/Button'
import InputField from '@/components/Input'
import { Controller } from 'react-hook-form'
import { Editor } from '@tinymce/tinymce-react'
import { SwitchDemo } from '@/components/Toggle'
import axiosImplemetation from '@/axiosImplement'
import { toast } from 'sonner'
function EditPost() {
    const {id}=useParams()
    const {register,handleSubmit,formState:{errors},control,reset}=useForm({ // here reset is used to fill the values that already exists in database
        defaultValues:{
            content:"",
            status:true,
        }
    })
    console.log(id)
    useEffect(()=>{
        ;(async()=>{
            try {
                const response = await axiosImplemetation.get(`/post/current-post/${id}`)
            reset(response.data.data)
            } catch (error) {
                 console.log("editpost :: error::",error.response?.data?.message || error.message)
      throw error
            }
        })()
    },[id,reset])
    const editPost=async(data)=>{
        try {
            const formdata= new FormData()
            formdata.append("title",data.title)
            formdata.append("content",data.content)
            formdata.append("coverImage",data.coverImage[0])
           const response = await axiosImplemetation.patch(`/post/edit-post/${id}`,formdata)
           toast.success("post editied sucessfully")
            return response
        } catch (error) {
             console.log("editpost1 :: error::",error.response?.data?.message || error.message)
             toast.warning("faild to edit post")
      throw error
        }
    }
  return (
   <div className="mx-auto my-10 w-full max-w-5xl">
  <form
    onSubmit={handleSubmit(editPost)}
    className="rounded-3xl border bg-background shadow-sm"
  >
    {/* Top Bar */}
    <div className="flex flex-wrap items-center justify-between gap-4 border-b px-6 py-4 sm:px-8">
      <div className="flex items-center gap-3">
        <span className="h-2.5 w-2.5 rounded-full bg-primary" />
        <h2 className="text-base font-semibold tracking-tight">New Post</h2>
      </div>
      <ButtonDefault type="submit">edit Post</ButtonDefault>
    </div>

    {/* Body */}
    <div className="grid grid-cols-1 divide-y lg:grid-cols-12 lg:divide-x lg:divide-y-0">
      {/* Left: Editor */}
      <div className="space-y-4 p-6 sm:p-8 lg:col-span-8">
        <div className="space-y-1.5">
          <InputField
            id="title"
            label="title"
            placeholder="Enter the title"
            className="w-full text-lg font-medium"
            {...register("title", {
              required: "title is required",
            })}
          />
          {errors.title && (
            <p className="text-xs font-medium text-red-600">
              {errors.title.message}
            </p>
          )}
        </div>

        <Controller
          name="content"
          control={control}
          rules={{ required: "content is required" }}
          render={({ field }) => {
            return (
              <div className="space-y-1.5">
                <div
                  className={`overflow-hidden rounded-xl border bg-card ${
                    errors.content ? "border-red-500" : "border-input"
                  }`}
                >
                  <Editor
                    apiKey="mnal402a7x6zjp6ieryzd3jeaihvt52xmnumxhd1y2fakl3b"
                    value={field.value}
                    onEditorChange={field.onChange}
                    init={{
                      height: 400,
                      menubar: true,
                      plugins: ["lists", "link", "image", "table", "code"],
                      toolbar:
                        "undo redo | blocks | bold italic | alignleft aligncenter | bullist numlist | link",
                    }}
                  />
                </div>
                {errors.content && (
                  <p className="text-xs font-medium text-red-600">
                    {errors.content.message}
                  </p>
                )}
              </div>
            );
          }}
        />
      </div>

      {/* Right: Meta & Status */}
      <aside className="space-y-5 bg-muted/20 p-6 sm:p-7 lg:col-span-4">
        <div className="space-y-1.5">
          <InputField
            id="coverimage"
            label="coverImage"
            type="file"
            {...register("coverImage", {
              required: "cover image is required",
            })}
          />
          {errors.coverImage && (
            <p className="text-xs font-medium text-red-600">
              {errors.coverImage.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between rounded-xl border bg-background px-4 py-3">
            <Controller
              name="status"
              control={control}
              render={({ field }) => {
                return (
                  <SwitchDemo
                    id="status"
                    label="active"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                );
              }}
            />
          </div>
          {errors.status && (
            <p className="text-xs font-medium text-red-600">
              {errors.status.message}
            </p>
          )}
        </div>
      </aside>
    </div>
  </form>
</div>
  )
}

export default EditPost