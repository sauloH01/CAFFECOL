import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1',
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    // LEER LA LLAVE CORRECTA: 'kafe_token'
    const token = localStorage.getItem('kafe_token');

    if (token && token !== "undefined" && token !== "null") {
      config.headers.Authorization = `Bearer ${token}`;
      // console.log("🔐 Token inyectado correctamente");
    } else {
      delete config.headers.Authorization;
      // console.log("🌍 Petición pública");
    }
  }
  return config;
});

export default api;