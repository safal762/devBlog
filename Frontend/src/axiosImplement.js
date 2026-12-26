import axios from "axios";

const axiosImplemetation=
    axios.create({
        baseURL:import.meta.env.VITE_API_URL,
        withCredentials:true
    })

export default axiosImplemetation