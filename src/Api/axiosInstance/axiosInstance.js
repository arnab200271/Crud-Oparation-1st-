import axios from "axios";
import { base_url } from "../api_url";
const axiosInstance = axios.create({
   baseURL:base_url
});

axiosInstance.interceptors.request.use(
   async(config)=>{
     const token = localStorage.getItem("Auth-access") || sessionStorage.getItem("Auth-access")
     if(token){
       config.headers.Authorization = `Bearer ${token}`
     }
     return config;
   },
   (error)=>{
      return Promise.reject(error)
   }
)
export default axiosInstance