import React, { useState } from 'react';
import api from '../api'; // (Path ที่ถูกต้อง)
import { useNavigate } from 'react-router-dom'; 

function AddAssetPage() {
  // (States ... เหมือนเดิม)
  const [assetCode, setAssetCode] = useState('');
  const [type, setType] = useState('computer'); 
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [location, setLocation] = useState('');
  const [holderName, setHolderName] = useState('');
  const [department, setDepartment] = useState('');
  const [status, setStatus] = useState('available'); 
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  
  const navigate = useNavigate(); 

  // (handleSubmit ... เหมือนเดิม)
  const handleSubmit = async (e) => {
    e.preventDefault(); 
    setError('');
    setMessage('');
    try {
      const response = await api.post('/assets', {
        asset_code: assetCode, type: type, brand: brand, model: model,
        location: location, holder_name: holderName, department: department, 
        status: status,
      });
      setMessage(`เพิ่มข้อมูล ${response.data.asset_code} สำเร็จ!`);
      setAssetCode(''); setBrand(''); setModel(''); setLocation(''); setHolderName(''); setDepartment(''); 
      setTimeout(() => {
        navigate('/dashboard'); // (ไปหน้า Dashboard)
      }, 1500);
    } catch (err) {
      setError(err.response.data.message || 'เกิดข้อผิดพลาด');
    }
  };

  // 3. [แก้ไข] ฟังก์ชัน "ยกเลิก"
  const handleCancel = (e) => {
    e.preventDefault();
    navigate('/dashboard'); // ◀◀◀ แก้ไข: ให้กลับไปหน้า Dashboard
  };

  return (
    <div>
      <h2>Add New Asset (เพิ่มทรัพย์สินใหม่)</h2>
      <form onSubmit={handleSubmit}>
        {/* ... (ช่องกรอกข้อมูลทั้งหมด ... ) ... */}
        <div><label>รหัสทรัพย์สิน (Asset Code):*</label><input type="text" value={assetCode} onChange={(e) => setAssetCode(e.target.value)} required /></div>
        <div><label>ประเภท (Type):*</label><select value={type} onChange={(e) => setType(e.target.value)}><option value="computer">Computer</option><option value="monitor">Monitor</option><option value="ups">UPS</option><option value="printer">Printer</option></select></div>
        <div><label>ยี่ห้อ (Brand):</label><input type="text" value={brand} onChange={(e) => setBrand(e.target.value)} /></div>
        <div><label>รุ่น (Model):</label><input type="text" value={model} onChange={(e) => setModel(e.target.value)} /></div>
        <div><label>ตำแหน่งที่ตั้ง (Location):</label><input type="text" value={location} onChange={(e) => setLocation(e.target.value)} /></div>
        <div><label>ชื่อผู้ครอบครอง (Holder):</label><input type="text" value={holderName} onChange={(e) => setHolderName(e.target.value)} /></div>
        <div><label>แผนก (Department):</label><input type="text" value={department} onChange={(e) => setDepartment(e.target.value)} /></div>
        <div><label>Status (สถานะ):</label><select value={status} onChange={(e) => setStatus(e.target.value)}><option value="available">Available</option><option value="in_use">In Use</option><option value="repair">Repair</option></select></div>
        
        {/* ... (กลุ่มปุ่ม) ... */}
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
export default AddAssetPage;