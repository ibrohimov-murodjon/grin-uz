import axios from "axios"

export const axiosInstance = axios.create({
  baseURL: "https://api.grin.uz",
  headers: {
    "Content-Type": "application/json",
  },
})

axiosInstance.interceptors.request.use(
  (config) => {
    try {
      const token = localStorage.getItem("token")
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }
    } catch (error) {
      console.error("Error accessing localStorage:", error)
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      console.log("401 error received, token might be expired")

      if (typeof window !== "undefined" && window.location.pathname !== "/login") {
        localStorage.removeItem("token")
        localStorage.removeItem("user")

        window.location.href = "/login"
      }
    }
    return Promise.reject(error)
  },
)
