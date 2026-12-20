import axios from "axios";

// Normalize VITE_API_URL so requests always target /api even if /api was omitted in deployment env vars.
const rawBaseUrl = (import.meta.env.VITE_API_URL || "").trim().replace(/\/+$/, "");
const baseURL = rawBaseUrl
  ? rawBaseUrl.endsWith("/api")
    ? rawBaseUrl
    : `${rawBaseUrl}/api`
  : "/api";

const axiosInstance=axios.create({
    baseURL,
    headers:{
        "Content-Type":"application/json",
},
    withCredentials:true,
});


export default axiosInstance;