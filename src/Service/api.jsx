import axios from "axios";
 const api=
    axios
    .create({
        baseURL:"http://127.0.0.1:8000/api",
        withCredentials: true, 
        headers:{"Content-Type":"application/json"}

    });

// Automatically attach JWT token
api.interceptors.request.use(
    (config) => {
        const token = sessionStorage.getItem("access");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// Handle unauthorized responses
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            window.location.href = "/login";
        }

        return Promise.reject(error);
    }
)
export default api;
