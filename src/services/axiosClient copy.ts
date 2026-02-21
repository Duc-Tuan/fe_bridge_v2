import axios from 'axios';

const axiosClientSymbol = axios.create({
  baseURL: import.meta.env.VITE_URL_API_SYMBOL,
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
  },
});

axiosClientSymbol.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosClientSymbol;
