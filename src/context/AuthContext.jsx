import React, { createContext, useState, useContext, useEffect, useCallback, useMemo } from 'react';
import { jwtDecode } from 'jwt-decode';
import { useNavigate } from 'react-router-dom';
import api from '../api'; // Path นี้ถูกต้องแล้ว (src/context/ -> src/api.js)

// 3. สร้าง "กล่อง" Context (เหมือนเดิม)
const AuthContext = createContext(null);

// 4. สร้าง "ผู้ให้บริการ" (Provider)
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); 
  const [token, setToken] = useState(localStorage.getItem('token')); 
  
  // ▼▼▼ [แก้ไขจุดที่ 1] ▼▼▼
  // เปลี่ยน "loading" state ตัวเดียว ให้เป็น 2 ตัวนี้
  const [isTokenChecked, setIsTokenChecked] = useState(false);
  const [isInterceptorAttached, setIsInterceptorAttached] = useState(false);
  // ▲▲▲ [สิ้นสุดการแก้ไขจุดที่ 1] ▲▲▲
  
  const navigate = useNavigate();

  // 5. ฟังก์ชัน Logout (เหมือนเดิม)
  const logout = useCallback(() => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    navigate('/'); 
  }, [navigate]); 

  // 6. useEffect (ตัวที่ 1: ติดตั้ง Interceptor)
  useEffect(() => {
    
    // 6.1 Interceptor "ขาไป" (Request)
    const requestInterceptor = api.interceptors.request.use(
      (config) => {
        const currentToken = localStorage.getItem('token'); 
        if (currentToken) {
          config.headers['Authorization'] = `Bearer ${currentToken}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // 6.2 Interceptor "ขากลับ" (Response)
    const responseInterceptor = api.interceptors.response.use(
      (response) => response, 
      (error) => {
        if (error.response && (error.response.status === 401 || error.response.status === 400)) {
          console.error("Authentication Error - Logging out:", error.response?.data?.message);
          logout(); 
        }
        return Promise.reject(error);
      }
    );

    // ▼▼▼ [แก้ไขจุดที่ 2] ▼▼▼
    // เมื่อติดตั้งเสร็จ ให้ "ยกธง" บอกว่าพร้อมแล้ว
    setIsInterceptorAttached(true); 
    // ▲▲▲ [สิ้นสุดการแก้ไขจุดที่ 2] ▲▲▲

    // 6.3 Cleanup
    return () => {
      api.interceptors.request.eject(requestInterceptor);
      api.interceptors.response.eject(responseInterceptor);
      setIsInterceptorAttached(false); // เอาธงลง
    };
    
  }, [logout]); 

  // 7. useEffect (ตัวที่ 2: ตรวจสอบ Token)
  useEffect(() => {
    if (token) {
      try {
        const decodedUser = jwtDecode(token); 
        const isExpired = decodedUser.exp * 1000 < Date.now();

        if (isExpired) {
          console.warn("Token expired, logging out.");
          logout(); 
        } else {
          setUser(decodedUser.user); 
        }
      } catch (e) {
        console.error("Malformed token, logging out.");
        logout(); 
      }
    }
    // ▼▼▼ [แก้ไขจุดที่ 3] ▼▼▼
    // เมื่อเช็ค Token เสร็จ (ไม่ว่าจะเจอหรือไม่) ให้ "ยกธง" บอกว่าพร้อมแล้ว
    setIsTokenChecked(true); 
    // ▲▲▲ [สิ้นสุดการแก้ไขจุดที่ 3] ▲▲▲
  }, [token, logout]); 

  // 8. ฟังก์ชัน Login (เหมือนเดิม)
  const login = useCallback(async (username, password) => {
    try {
      const response = await api.post('/login', { username, password });
      const newToken = response.data.token;
      localStorage.setItem('token', newToken);
      setToken(newToken);
      const decodedUser = jwtDecode(newToken);
      setUser(decodedUser.user);
      navigate('/dashboard'); 
      return null; 
    } catch (error) {
      return error.response?.data?.message || 'Login failed'; 
    }
  }, [navigate]); 

  // ▼▼▼ [แก้ไขจุดที่ 4] ▼▼▼
  // สร้างตัวแปร "loading" โดยเช็ค "ธง" ทั้งสอง
  // loading = true ถ้า "ยังเช็ค Token ไม่เสร็จ" หรือ "ยังติดตั้ง Interceptor ไม่เสร็จ"
  const loading = !isTokenChecked || !isInterceptorAttached;
  // ▲▲▲ [สิ้นสุดการแก้ไขจุดที่ 4] ▲▲▲

  // 9. [แก้ไข] ส่ง "ค่า" (รวม loading ที่คำนวณใหม่)
  const value = useMemo(() => ({
    user, token, login, logout, loading
  }), [user, token, login, logout, loading]); // (เพิ่ม loading ที่นี่)

  return (
    <AuthContext.Provider value={value}>
      {/* บรรทัดนี้จะรอจนกว่า "loading" เป็น false
        (ซึ่ง "loading" จะเป็น false ก็ต่อเมื่อ "ทั้งสองอย่าง" ทำงานเสร็จ)
      */}
      {!loading && children}
    </AuthContext.Provider>
  );
}

// 10. "ตะขอ" (Custom Hook)
export const useAuth = () => {
  return useContext(AuthContext);
};