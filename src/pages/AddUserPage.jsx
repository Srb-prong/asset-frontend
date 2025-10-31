import React, { useState } from 'react';
import api from '../api'; // 1. แก้ไข: Path ที่ถูกต้อง (เพิ่ม .js)
import { useNavigate } from 'react-router-dom';

function AddUserPage() {
  // (States ... เหมือนเดิม)
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('viewer'); 
  const [firstname, setFirstname] = useState('');
  const [lastname, setLastname] = useState('');
  const [company, setCompany] = useState('แอ็กโฟรีแพ็กซ์ อินดัสตรีส์ จํากัด'); 
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate(); 

  // (handleSubmit ... เหมือนเดิม)
  const handleSubmit = async (e) => {
    e.preventDefault(); 
    setError('');
    setMessage('');
    try {
      const response = await api.post('/users', {
        username, password, role, firstname, lastname, company,
      });
      setMessage(`เพิ่มผู้ใช้ ${response.data.username} สำเร็จ!`);
      setUsername(''); setPassword(''); setFirstname(''); setLastname('');
      setTimeout(() => {
        navigate('/dashboard/users'); // (กลับไปหน้า User List)
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'เกิดข้อผิดพลาดในการบันทึก');
    }
  };

  // 2. [ใหม่] ฟังก์ชัน "ยกเลิก"
  const handleCancel = () => {
    navigate('/dashboard/users'); // ◀◀◀ กลับไปหน้า User Management
  };

  return (
    <div>
      <h2>Add New User (เพิ่มผู้ใช้ใหม่)</h2>
      <form onSubmit={handleSubmit}>
        {/* ... (ช่องกรอกข้อมูลทั้งหมด ... ) ... */}
        <div><label>Username:</label><input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required /></div>
        <div><label>ชื่อ (First Name):</label><input type="text" value={firstname} onChange={(e) => setFirstname(e.target.value)} /></div>
        <div><label>นามสกุล (Last Name):</label><input type="text" value={lastname} onChange={(e) => setLastname(e.target.value)} /></div>
        <div><label>Password:</label><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></div>
        <div><label>บริษัท (Company):</label><select value={company} onChange={(e) => setCompany(e.target.value)}><option value="แอ็กโฟรีแพ็กซ์ อินดัสตรีส์ จํากัด">แอ็กโฟรีแพ็กซ์ อินดัสตรีส์ จํากัด</option><option value="อินเตอร์คร็อพ">อินเตอร์คร็อพ</option><option value="Other">Other</option></select></div>
        <div><label>Role (สิทธิ์):</label><select value={role} onChange={(e) => setRole(e.target.value)}><option value="viewer">Viewer (ดูได้อย่างเดียว)</option><option value="admin">Admin (แก้ไขได้)</option></select></div>
        
        {/* 3. [ใหม่] กลุ่มปุ่ม (บันทึก + ยกเลิก) */}
        <div style={{ marginTop: '1rem' }}>
          <button type="submit">บันทึก</button>
          <button 
            type="button" 
            onClick={handleCancel} // ◀◀◀ เรียกใช้ handleCancel
            style={{ marginLeft: '8px', background: '#6c757d', color: 'white', border: 'none' }}
          >
            ยกเลิก
          </button>
        </div>
      </form>
      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}
export default AddUserPage;