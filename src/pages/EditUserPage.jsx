import React, { useState, useEffect } from 'react';
import api from '../api'; 
import { useNavigate, useParams } from 'react-router-dom'; 

function EditUserPage() {
  const { id } = useParams(); // 1. อ่าน ID จาก URL
  const navigate = useNavigate();

  // 2. State สำหรับฟอร์ม
  const [username, setUsername] = useState('');
  const [firstname, setFirstname] = useState('');
  const [lastname, setLastname] = useState('');
  const [company, setCompany] = useState('แอ็กโฟรีแพ็กซ์ อินดัสตรีส์ จํากัด');
  const [role, setRole] = useState('viewer');
  const [password, setPassword] = useState(''); // ◀◀◀ เริ่มด้วยค่าว่าง

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  // 3. [Read] ดึงข้อมูล User เก่ามาใส่ฟอร์ม
  useEffect(() => {
    const fetchUser = async () => {
      try {
        // 3.1 ยิง API (GET /api/users/:id)
        const response = await api.get(`/users/${id}`);
        const user = response.data;

        // 3.2 เอาข้อมูลเก่า มาใส่ใน State
        setUsername(user.username);
        setFirstname(user.firstname);
        setLastname(user.lastname);
        setCompany(user.company);
        setRole(user.role);
        // (เราไม่ดึง Password เก่ามา)

        setLoading(false);
      } catch (err) {
        setError('ไม่พบข้อมูลผู้ใช้');
        setLoading(false);
      }
    };
    fetchUser();
  }, [id]); 

  // 4. [Update] ฟังก์ชันสำหรับบันทึก
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      // 4.1 ยิง API (PUT /api/users/:id)
      const response = await api.put(`/users/${id}`, {
        username,
        firstname,
        lastname,
        company,
        role,
        password: password, // ◀◀◀ ส่งรหัสผ่าน (ที่อาจจะว่าง) ไปด้วย
      });

      setMessage(`อัปเดต ${response.data.username} สำเร็จ!`);

      setTimeout(() => {
        navigate('/dashboard/users'); 
      }, 2000);

    } catch (err) {
      setError(err.response?.data?.message || 'เกิดข้อผิดพลาด');
    }
  };

  if (loading) {
    return <div>กำลังโหลดข้อมูลเดิม...</div>;
  }

  // 5. หน้าตา (HTML/JSX) ของฟอร์ม
  return (
    <div>
      <h2>Edit User (แก้ไขผู้ใช้ ID: {id})</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label>Username:</label>
          <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required />
        </div>
        <div>
          <label>ชื่อ (First Name):</label>
          <input type="text" value={firstname || ''} onChange={(e) => setFirstname(e.target.value)} required />
        </div>
        <div>
          <label>นามสกุล (Last Name):</label>
          <input type="text" value={lastname || ''} onChange={(e) => setLastname(e.target.value)} required />
        </div>

        <div>
          <label>บริษัท (Company):</label>
          <select value={company} onChange={(e) => setCompany(e.target.value)}>
            <option value="แอ็กโฟรีแพ็กซ์ อินดัสตรีส์ จํากัด">แอ็กโฟรีแพ็กซ์ อินดัสตรีส์ จํากัด</option>
            <option value="อินเตอร์คร็อพ">อินเตอร์คร็อพ</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label>Role (สิทธิ์):</label>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <hr style={{ margin: '1rem 0' }} />

        <div>
          <label>New Password (รีเซ็ตรหัสผ่าน):</label>
          <input 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)} 
          />
          <small>(เว้นว่างไว้ ถ้าไม่ต้องการเปลี่ยนรหัสผ่าน)</small>
        </div>

        <button type="submit" style={{ marginTop: '1rem' }}>บันทึกการแก้ไข</button>
      </form>

      {message && <p style={{ color: 'green' }}>{message}</p>}
    </div>
  );
}

export default EditUserPage;