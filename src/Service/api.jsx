import axios from "axios";
 const api=
    axios
    .create({
        baseURL:"http://localhost:5000",
        headers:{"Content-Type":"application/json"}

    });

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const fetchUsers = () => api.get('/users');
export const fetchProducts = () => api.get('/product');
export const fetchOrders = () => api.get('/orders');

export default api;
