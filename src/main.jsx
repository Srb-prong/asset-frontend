import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // 1. Import (เหมือนเดิม)
import App from './App.jsx';
import './index.css';
import { AuthProvider } from './context/AuthContext'; // 2. Import (เหมือนเดิม)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/*
      ▼▼▼ [แก้ไข] สลับลำดับตรงนี้ครับ ▼▼▼
    */}
    <BrowserRouter> {/* 1. BrowserRouter ต้องอยู่ "นอกสุด" */}
      <AuthProvider> {/* 2. AuthProvider ต้องอยู่ "ข้างใน" */}
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);