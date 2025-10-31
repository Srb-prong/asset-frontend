import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api'; // (Path ที่ถูกต้อง ไม่มี .js)
import { useAuth } from '../context/AuthContext'; // (Path ที่ถูกต้อง ไม่มี .jsx)

function AssetTable({ type }) { 
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuth(); 

  // 1. [ใหม่] สร้าง State สำหรับช่องค้นหา
  // searchText = สิ่งที่ผู้ใช้ "กำลังพิมพ์"
  // searchQuery = สิ่งที่ผู้ใช้ "กดค้นหา" (เราจะใช้ค่านี้ยิง API)
  const [searchText, setSearchText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // 2. [แก้ไข] useEffect
  // ให้มันทำงานใหม่ "ทุกครั้งที่" type หรือ "searchQuery" เปลี่ยน
  useEffect(() => {
    const fetchAssets = async () => {
      setLoading(true); 
      setError(null);
      try {
        // 3. [แก้ไข] สร้าง URL แบบไดนามิก
        let url = `/assets?type=${type}`;
        
        // ถ้ามีการ "ค้นหา" (searchQuery ไม่ว่าง)
        if (searchQuery) {
          url += `&search=${searchQuery}`;
        }
        
        // 4. "ยิง" API (ที่ฉลาดขึ้นแล้ว)
        const response = await api.get(url);
        
        setAssets(response.data); 
        setLoading(false);
      } catch (err) {
        // (จัดการ Error 401/403 ที่นี่ ถ้าต้องการ)
        setError(err.message);
        setLoading(false);
      }
    };
    fetchAssets(); 
  }, [type, searchQuery]); // ◀◀◀ 5. [แก้ไข] เพิ่ม searchQuery ที่นี่

  // (handleDelete ... เหมือนเดิม)
  const handleDelete = async (idToDelete) => {
    if (!window.confirm(`คุณแน่ใจหรือไม่ว่าต้องการลบ Asset ID: ${idToDelete}?`)) { return; }
    try {
      await api.delete(`/assets/${idToDelete}`);
      setAssets(assets.filter(asset => asset.id !== idToDelete));
    } catch (err) {
      setError(err.message || 'เกิดข้อผิดพลาดในการลบ');
    }
  };
  
  // 6. [ใหม่] ฟังก์ชันสำหรับ "กดค้นหา"
  const handleSearch = () => {
    setSearchQuery(searchText); // สั่งให้ useEffect ทำงานใหม่ (ด้วยคำที่พิมพ์)
  };

  // 7. [ใหม่] ฟังก์ชันสำหรับ "ล้างการค้นหา"
  const clearSearch = () => {
    setSearchText(''); // ล้างช่องพิมพ์
    setSearchQuery(''); // สั่งให้ useEffect ทำงานใหม่ (แบบไม่ค้นหา)
  };
  
  // (Title, Loading, Error ... เหมือนเดิม)
  const title = type.charAt(0).toUpperCase() + type.slice(1);
  if (loading) return <div>กำลังโหลดข้อมูล...</div>;
  if (error) return <div>เกิดข้อผิดพลาด: {error}</div>;

  return (
    <div>
      <h2>Property-{title}</h2>
      <p>รายการทรัพย์สินประเภท {title}</p>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {/* 8. [ใหม่] เพิ่มฟอร์มค้นหา */}
      <div style={{ margin: '1rem 0' }}>
        <input 
          type="text"
          placeholder="ค้นหา (รหัส, ยี่ห้อ, รุ่น, แผนก...)"
          style={{ width: '300px', padding: '0.5rem' }}
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          // (เผื่อกด Enter ในช่องค้นหา)
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
        />
        <button onClick={handleSearch} style={{ padding: '0.5rem' }}>
          ค้นหา
        </button>
        <button onClick={clearSearch} style={{ padding: '0.5rem', marginLeft: '5px' }}>
          ล้าง (X)
        </button>
      </div>

      <table border="1" style={{ width: '100%', borderCollapse: 'collapse' }}>
        {/* (<thead> ... เหมือนเดิม) */}
        <thead>
          <tr>
            <th>ID</th>
            <th>รหัสทรัพย์สิน</th>
            <th>ยี่ห้อ</th>
            <th>รุ่น</th>
            <th>ตำแหน่ง</th>
            <th>ผู้ครอบครอง</th>
            <th>แผนก</th> 
            <th>Status</th>
            {user && user.role === 'admin' && (
              <th>Actions</th>
            )}
          </tr>
        </thead>
        <tbody>
          {/* (<tbody> ... เหมือนเดิม) */}
          {assets.map((asset) => (
            <tr key={asset.id}>
              <td>{asset.id}</td>
              <td>{asset.asset_code}</td>
              <td>{asset.brand}</td>
              <td>{asset.model}</td>
              <td>{asset.location}</td>
              <td>{asset.holder_name}</td>
              <td>{asset.department}</td> 
              <td>{asset.status}</td>
              
              {user && user.role === 'admin' && (
                <td>
                  <Link to={`/dashboard/edit/${asset.id}`} style={{ marginRight: '10px' }}>
                    แก้ไข (✏️)
                  </Link>
                  <button onClick={() => handleDelete(asset.id)} style={{ color: 'red', cursor: 'pointer' }}>
                    ลบ (X)
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AssetTable;