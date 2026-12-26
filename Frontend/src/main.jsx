import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import Home from "./pages/Home.jsx";
import Blogs from "./pages/Blogs.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import { Provider } from "react-redux";
import { store } from "./store/store";
import Otp from "./pages/Otp";
import Createpost from "./pages/Createpost";
import CatogeryBlogs from "./pages/CatogeryBlogs";
import Readmore from "./pages/Readmore";
import EditPost from "./pages/EditPost";
import AboutUs from "./pages/Aboutus";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route index element={<Home />} />
      <Route path="blogs" element={<Blogs />} />
      <Route path="dashboard" element={<Dashboard />} />
      <Route path="login" element={<Login />} />
      <Route path="register" element={<Register />} /> 
       <Route path = "otp" element={<Otp/>} />
       <Route path="create-post" element={<Createpost/>}/>
       <Route path="catogery/:id" element={<CatogeryBlogs/>}/>
       <Route path="readmore/:id" element={<Readmore/>}/>
       <Route path="edit/:id" element={<EditPost/> }/>
       <Route path="about" element={<AboutUs/>}/>

    </Route>
  ),
);
createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <RouterProvider router={router} />
  </Provider>
);
