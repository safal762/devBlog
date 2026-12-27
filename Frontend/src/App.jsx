
import './App.css'
import Header from './components/Header/Header.jsx'
import Footer from './components/Footer/Footer.jsx'
import { Outlet } from 'react-router-dom'
import { useEffect } from 'react'
import axiosImplemetation from './axiosImplement'
import { useDispatch,useSelector } from 'react-redux'
import { login, logout } from './store/authSlice'
import { Toaster } from "@/components/ui/sonner";

function App() {
  const dispatch=useDispatch()

  useEffect(()=>{
    (async()=>{
      try {
        const response = await axiosImplemetation.post("/user/refresh-tokens")
        dispatch(login(response.data.data.user))

      } catch (error) {
        console.log("app :: error",error.response?.data?.message || error.message)
        
        dispatch(logout())
      }

    })()
  },[dispatch]) // dispatch is stable so it doesnot does any unecessary   re-rendering 

  return (
    <div>
     <Toaster position="top-right" richColors />
    <Header/>
     <Outlet/>
      <Footer/>
    </div>
  )
}

export default App
