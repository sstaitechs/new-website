import axios from 'axios';

const axiosClient = axios.create({
        baseURL: 'http://192.168.1.36:8000/api',
        timeout: 15000,
        headers: {
                'Content-Type': 'application/json',
        },
});

// 🔐 Request interceptor
axiosClient.interceptors.request.use(
        (config) => {
                // cookie automatically sent
                return config;
        },
        (error) => Promise.reject(error)
);

// ❌ Response interceptor
axiosClient.interceptors.response.use(
        (response) => response.data,
        (error) => {
                const message =
                        error?.response?.data?.message || 'Something went wrong';
                return Promise.reject(new Error(message));
        }
);

export default axiosClient;
