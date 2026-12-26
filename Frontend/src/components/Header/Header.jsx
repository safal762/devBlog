
import { useDispatch, useSelector } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { ButtonDefault } from "../Button";
import axiosImplemetation from "@/axiosImplement";
import { login, logout } from "@/store/authSlice";
import { useEffect, useState } from "react";
// TODO:
// use useSeletor to get the current state 
// change the state of register according to auth of authSlice
// invert the value of dashboard and login opposite of register  

export default function Header() {

  const authStatus=useSelector((state)=> state.auth.auth)
  const dispatch=useDispatch()
  const navigate=useNavigate()
  const [nav,setNav]=useState([])
  const options = [
    { name: "Home", slug: "/", active: true },
    { name: "Blogs", slug: "/blogs", active: true },
    { name: "Dashboard", slug: "/dashboard", active: authStatus },
    { name: "Login", slug: "/login", active: !authStatus },
    { name: "Register", slug: "/register", active: !authStatus },
    {name:"createPost",slug:"/create-post",active:authStatus}
  ];
  
 

  useEffect(()=>{
    ;(async()=>{
      try {
          const catResponse = await axiosImplemetation.get("/catogery/get-all-catogries")
    setNav(catResponse.data.data)
      } catch (error) {
           console.log("logout :: error :: ",error.response?.data?.message || error?.message)
      }
    })()
  },[])

const logoutAuth=async()=>{
  try {
    const response = await axiosImplemetation.post("/user/logout")

    dispatch(logout())
    navigate("/login")

    return response
  } catch (error) {
    console.log("logout :: error :: ",error.response?.data?.message || error?.message)
      navigate("/")
  }

}

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 text-foreground">
      {/* Top Bar: Logo + Main Navigation */}
      
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-lg font-bold tracking-tight transition-opacity hover:opacity-80"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            {/* Replace with your <img src={logo} alt="logo" /> if using an image file */}
            <span className="text-sm font-extrabold">D</span>
          </div>
          <span>Devblog</span>
        </Link>

        {/* Main Nav Options (Filtered by active: true) */}
        <nav className="flex items-center gap-6 text-sm font-medium">
          {options
          .filter((item)=>item.active)
            .map((item) => (
              <NavLink
                key={item.slug}
                to={item.slug}
                end={item.slug === "/"}
                className={({ isActive }) =>
                  `capitalize transition-colors hover:text-foreground ${
                    isActive
                      ? "font-semibold text-foreground underline underline-offset-4"
                      : "text-muted-foreground"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
           {authStatus && (
            <ButtonDefault type="button" onClick={logoutAuth}>logout</ButtonDefault>
           )}
        </nav>
      </div>

      {/* Sub-bar: Categories */}
      <div className="border-t border-border bg-muted/40">
        <nav className="container mx-auto flex items-center gap-6 overflow-x-auto px-4 py-2 text-xs font-medium md:px-6">
          {nav.map((item) => (
              <NavLink
                key={item.slug}
                to={`/catogery/${item._id}`}
                className={({ isActive }) =>
                  `whitespace-nowrap capitalize transition-colors hover:text-foreground ${
                    isActive
                      ? "font-semibold text-primary"
                      : "text-muted-foreground"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
        </nav>
      </div>
    </header>
  );
}