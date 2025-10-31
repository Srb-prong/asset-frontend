import React, { useState, useEffect } from 'react';
import api from '../api'; 
import { useAuth } from '../context/AuthContext'; 
import { Link } from 'react-router-dom'; // 1. [สำคัญ] ต้องมี Link

function UserManagementPage() {
  const [users, setUsers] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user: currentUser } = useAuth(); 

  // (useEffect (fetchUsers) ... เหมือนเดิมครับ)
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await api.get('/users');
        setUsers(response.data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    fetchUsers();
  }, [users.length]); // ◀◀◀ [Tip] ให้มัน Reload เมื่อ User ถูกลบ (ถ้าต้องการ)

  // (เรา "ลบ" handleRoleChange ทิ้งไปครับ เพราะย้ายไปหน้า Edit แล้ว)

  // (handleDelete ... เหมือนเดิมครับ)
  const handleDelete = async (userIdToDelete) => {
    if (window.confirm(`คุณแน่ใจหรือไม่ว่าต้องการลบ User ID: ${userIdToDelete}?`)) {
      try {
        await api.delete(`/users/${userIdToDelete}`);
        setUsers(users.filter(u => u.id !== userIdToDelete));
      } catch (err) {
        setError(err.response?.data?.message || 'เกิดข้อผิดพลาดในการลบ');
      }
    }
  };

  if (loading) return <div>กำลังโหลดข้อมูลผู้ใช้...</div>;
  if (error) return <div style={{ color: 'red' }}>เกิดข้อผิดพลาด: {error}</div>;

  return (
    <div>
      <h2>User Management (จัดการผู้ใช้งาน)</h2>
      <div style={{ marginBottom: '1rem' }}>
        <Link to="/dashboard/users/add">
          <button>+ Add New User</button>
        </Link>
      </div>

      <table border="1" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>ชื่อ</th>
            <th>นามสกุล</th>
            <th>บริษัท</th>
            <th>Role (สิทธิ์)</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.username}</td>
              <td>{user.firstname}</td> 
              <td>{user.lastname}</td>  
              <td>{user.company}</td>   

              {/* ▼▼▼ [แก้ไข] แสดง Role เป็น "ข้อความ" (ไม่ใช่ Dropdown) ▼▼▼ */}
              <td>{user.role}</td> 

              <td>
                {/* ▼▼▼ [ใหม่] เพิ่มปุ่ม Edit ▼▼▼ */}
                <Link 
                  to={`/dashboard/users/edit/${user.id}`}
                  style={{ marginRight: '10px' }}
                >
                  แก้ไข (✏️)
                </Link>

                {/* (ปุ่มลบ (เหมือนเดิม) แต่เราจะซ่อน/แสดง ทั้ง 2 ปุ่ม ถ้าเป็น Admin) */}
                {user.id !== currentUser.id && ( // (ห้ามลบตัวเอง)
                  <button onClick={() => handleDelete(user.id)} style={{ color: 'red' }}>
                    ลบ (X)
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserManagementPage;