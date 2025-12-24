import axios from "axios";

const BASE_URL = import.meta.env.VITE_BASE_URL;

// Public Axios instance (no auth required)
export const axiosPublic = axios.create({
  baseURL: BASE_URL,
});

// Private Axios instance (authenticated requests)
export const axiosPrivate = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

export default axiosPublic;
