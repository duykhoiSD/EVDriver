import axios from 'axios';

const axiosClient = axios.create({
    baseURL: 'http://localhost:9090/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Interceptor: Tự động gắn Token vào header trước khi gửi request
axiosClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`; // [cite: 590] BE yêu cầu prefix "Bearer "
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Interceptor: Xử lý lỗi trả về (VD: Token hết hạn thì tự logout)
axiosClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            // Token không hợp lệ hoặc hết hạn
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            // Có thể redirect về login nếu cần: window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default axiosClient;