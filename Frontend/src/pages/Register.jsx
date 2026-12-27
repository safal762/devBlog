import React from 'react'
import { useForm } from 'react-hook-form'
import InputField from "../components/Input"
import {ButtonDefault} from "../components/Button"
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { login } from '@/store/authSlice'
import {  useNavigate } from 'react-router-dom'
import axiosImplemetation from '@/axiosImplement'
import { toast } from 'sonner'
function Register() {
 
  const navigate=useNavigate()
  const dispatch=useDispatch()
  const {register,handleSubmit,formState:{errors}}=useForm()
  const sumbit= async function(data){
   try {  
    // while sending the pdf photo video etc FormData is used instead of normal json request
    const fromdata= new FormData()
    fromdata.append("username",data.username)
    fromdata.append("email",data.email)
    fromdata.append("fullname",data.fullname)
    fromdata.append("avatar",data.avatar[0])
    fromdata.append("password",data.password)


    const response= await  axiosImplemetation.post("user/register",fromdata)
    console.log("data posted sucessfully")
    console.log(response.data)

    //TODO:use dispatch to change the state of the authSlice
    dispatch(login(response.data.data))

      navigate("/otp",{
        state:{
          email:data.email // can send data to another component using state in usenavigate
        }
      })

      toast.success("Registred sucessfully")

    return response.data 
   } catch (error) {
    console.log("registerUser :: axios :: error ::",error.response?.data || error.message)
    toast.error("registration failed")
    throw error
   }
  }
  return (
   <div className="flex min-h-screen items-center justify-center bg-background px-4 py-10 text-foreground">
  <form
    onSubmit={handleSubmit(sumbit)}
    className="w-full max-w-md space-y-5 rounded-xl border border-border bg-card p-6 text-card-foreground shadow-sm"
  >
    <div className="space-y-1">
      <h2 className="text-2xl font-semibold tracking-tight">Create an account</h2>
      <p className="text-sm text-muted-foreground">
        Enter your details below to register.
      </p>
    </div>

    <div className="space-y-1.5">
      <InputField
      id="username"
        label="username"
        placeholder="Enter the username"
        className="w-full"
        {...register("username", {
          required: "Username is required",
          pattern: {
            value: /^[a-z0-9_]{3,20}$/,
            message:
              "Username must be 3-20 characters and contain only letters, numbers, or underscores",
          },
        })}
      />
      {errors && errors.username?.message && (
        <p className="text-xs font-medium text-destructive">
          {errors.username?.message}
        </p>
      )}
    </div>

    <div className="space-y-1.5">
      <InputField
      id="email"
        label="email"
        type="email"
        placeholder="Enter the email"
        className="w-full"
        {...register("email", {
          required: "email is required",
          pattern: {
            value: /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/,
            message: "Please provide a valid email address",
          },
        })}
      />
      {errors && errors.email?.message && (
        <p className="text-xs font-medium text-destructive">
          {errors.email?.message}
        </p>
      )}
    </div>

    <div className="space-y-1.5">
      <InputField
      id="fullname"
        label="fullname"
        placeholder="Enter fullname"
        className="w-full"
        {...register("fullname", {
          required: "fullname is required",
        })}
      />
      {errors && errors.fullname?.message && (
        <p className="text-xs font-medium text-destructive">
          {errors.fullname?.message}
        </p>
      )}
    </div>

    <div className="space-y-1.5">
      <InputField
      id="avatar"
        label="avatar"
        type="file"
        className="w-full text-sm text-muted-foreground file:mr-4 file:rounded-md file:border-0 file:bg-secondary file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-secondary-foreground hover:file:bg-secondary/80"
        {...register("avatar", {
          required: "avatar is required",
        })}
      />
      {errors && errors.avatar?.message && (
        <p className="text-xs font-medium text-destructive">
          {errors.avatar?.message}
        </p>
      )}
    </div>

    <div className="space-y-1.5">
      <InputField
      id="password"
        label="password"
        type="password"
        placeholder="Enter your password"
        className="w-full"
        {...register("password", {
          required: "password is required",
          pattern: {
            value:
              /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
            message:
              "Min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special character",
          },
        })}
      />
      {errors && errors.password?.message && (
        <p className="text-xs font-medium text-destructive">
          {errors.password?.message}
        </p>
      )}
    </div>

    <ButtonDefault
      type="submit"
      className="w-full rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
    >
      Register
    </ButtonDefault>
  </form>
</div>
  )
}

export default Register