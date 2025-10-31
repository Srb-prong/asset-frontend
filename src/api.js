import axios from 'axios';

// สร้าง Axios Instance สำหรับยิง API
const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// ส่งออก instance ที่สะอาด (ไม่มี Interceptor)
// Interceptor จะถูกติดตั้งใน AuthContext แทน
export default api;