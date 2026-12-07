
import axios from "axios";
import store from "../redux/store";
import { setCredentials, logout } from "../redux/authSlice";

const API_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api/";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Separate instance for refreshing tokens
const refreshApi = axios.create({
  baseURL: API_URL,
});

// Attach access token to every API request
api.interceptors.request.use((config) => {
  const access = store.getState().auth.access;

  if (access) {
    config.headers.Authorization = `Bearer ${access}`;
  }

  return config;
});

// Automatically refresh expired access tokens
api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !originalRequest.url?.includes("accounts/login/") &&
      !originalRequest.url?.includes("accounts/signup/") &&
      !originalRequest.url?.includes("accounts/logout/") &&
      !originalRequest.url?.includes("token/refresh/")
    ) {
      originalRequest._retry = true;

      const refresh = store.getState().auth.refresh;

      if (!refresh) {
        store.dispatch(logout());
        return Promise.reject(error);
      }

      try {
        const response = await refreshApi.post(
          "token/refresh/",
          { refresh }
        );

        const newAccess = response.data.access;

        store.dispatch(
          setCredentials({
            ...store.getState().auth,
            access: newAccess,
            token: newAccess,
            refresh: response.data.refresh || refresh,
          })
        );

        originalRequest.headers.Authorization =
          `Bearer ${newAccess}`;

        return api(originalRequest);
      } catch (refreshError) {
        store.dispatch(logout());
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
