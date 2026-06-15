import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080/api/v1",

});

API.interceptors.request.use((config) => {
  // 🔥 SAFE CHECK
  if (config.url && config.url.includes("/auth")) {
    return config;
  }

  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default API;
