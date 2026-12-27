import React from 'react'
import { useForm } from 'react-hook-form'
import InputField from '../components/Input'
import { ButtonDefault } from '../components/Button.jsx'
import axiosImplemetation from '@/axiosImplement'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { login as authLogin, logout as authLogout} from '../store/authSlice'
import { toast } from 'sonner'
function Login() {
  const {register,handleSubmit,formState:{errors}}=useForm()
  const navigate=useNavigate()
  const dispatch=useDispatch()
  const login=async(data)=>{  
   try {
     const response = await axiosImplemetation.post("/user/login",data)
     dispatch(authLogin(response.data.data.user))
     navigate("/") 
    toast.success("logged in sucessfully")
   } catch (error) {
    console.log("login :: error",error.response?.data.message || error.message)
      navigate("/login")
      toast.error("logged in failed")
      dispatch(authLogout())
   }

  }
  return (
  <div className="mx-auto my-12 w-full max-w-md rounded-2xl border bg-muted/30 p-6 shadow-xs sm:my-16 sm:p-8">
  <div className="mb-6 space-y-1.5 border-b pb-5 text-center">
    <h1 className="text-2xl font-bold tracking-tight">Welcome back</h1>
    <p className="text-sm text-muted-foreground">
      Sign in to your account to continue
    </p>
  </div>

  <form onSubmit={handleSubmit(login)} className="space-y-5">
    <div className="space-y-1.5">
      <InputField
        id="username"
        label="username"
        type="text"
        placeholder="Enter the username"
        {...register("username", {
          required: "username is required",
          pattern: {
            value: /^[a-z0-9_]{3,20}$/,
            message:
              "Username must be 3-20 characters and contain only letters, numbers, or underscores",
          },
        })}
      />

      {errors && (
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
        placeholder="Enter your email"
        {...register("email", {
          required: "email is required",
          pattern: {
            value: /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/,
            message: "Please provide a valid email address",
          },
        })}
      />
      {errors && (
        <p className="text-xs font-medium text-destructive">
          {errors.email?.message}
        </p>
      )}
    </div>

    <div className="space-y-1.5">
      <InputField
        id="password"
        label="password"
        type="password"
        placeholder="enter your password"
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
      {errors && (
        <p className="text-xs font-medium text-destructive">
          {errors.password?.message}
        </p>
      )}
    </div>

    <ButtonDefault type="submit" className="w-full">
      login
    </ButtonDefault>
  </form>
</div>
  )
}

export default Login