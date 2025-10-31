import React, { useState, useEffect } from 'react';
import api from '../api.js'; // ◀◀◀ [แก้ไข] เพิ่ม .js ให้ชัดเจน
import { useNavigate, useParams } from 'react-router-dom'; 

function EditAssetPage() {
  const { id } = useParams(); 
  const navigate = useNavigate();

  // (State ... เหมือนเดิม)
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
  const [loading, setLoading] = useState(true);

  // ▼▼▼ [แก้ไข] useEffect (จัดการค่า NULL) ▼▼▼
  useEffect(() => {
    const fetchAsset = async () => {
      try {
        const response = await api.get(`/assets/${id}`);
        const asset = response.data;
        
        // [สำคัญ] เราจะใช้ "|| ''"
        // เพื่อบอกว่า "ถ้าค่าที่ได้มาเป็น NULL ใหใช้ค่า '' (สตริงว่าง) แทน"
        // นี่จะป้องกันไม่ให้ Input ของเรามีค่าเป็น NULL ครับ
        setAssetCode(asset.asset_code || '');
        setType(asset.type);
        setBrand(asset.brand || '');
        setModel(asset.model || '');
        setLocation(asset.location || '');
        setHolderName(asset.holder_name || '');
        setDepartment(asset.department || ''); // ◀◀◀ แก้ไขตรงนี้
        setStatus(asset.status || 'available');
        
        setLoading(false);
      } catch (err) {
        setError('ไม่พบข้อมูล หรือเกิดข้อผิดพลาดในการโหลด');
        setLoading(false);
      }
    };
    fetchAsset();
  }, [id]); 

  // (handleSubmit ... เหมือนเดิม)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      const response = await api.put(`/assets/${id}`, {
        asset_code: assetCode,
        type: type,
        brand: brand,
        model: model,
        location: location,
        holder_name: holderName,
        department: department, 
        status: status,
      });

      setMessage(`อัปเดต ${response.data.asset_code} สำเร็จ!`);
      setTimeout(() => {
        navigate('/dashboard'); 
      }, 2000);
    } catch (err) {
      setError(err.response.data.message || 'เกิดข้อผิดพลาด');
    }
  };

  // (return / JSX ... เหมือนเดิม)
  if (loading) {
    return <div>กำลังโหลดข้อมูลเดิม...</div>;
  }
  return (
    <div>
      <h2>Edit Asset (แก้ไขทรัพย์สิน ID: {id})</h2>
      <form onSubmit={handleSubmit}>
        <div><label>รหัสทรัพย์สิน (Asset Code):*</label><input type="text" value={assetCode} onChange={(e) => setAssetCode(e.target.value)} required /></div>
        <div><label>ประเภท (Type):*</label><select value={type} onChange={(e) => setType(e.target.value)}><option value="computer">Computer</option><option value="monitor">Monitor</option><option value="ups">UPS</option><option value="printer">Printer</option></select></div>
        <div><label>ยี่ห้อ (Brand):</label><input type="text" value={brand} onChange={(e) => setBrand(e.target.value)} /></div>
        <div><label>รุ่น (Model):</label><input type="text" value={model} onChange={(e) => setModel(e.target.value)} /></div>
        <div><label>ตำแหน่งที่ตั้ง (Location):</label><input type="text" value={location} onChange={(e) => setLocation(e.target.value)} /></div>
        <div><label>ชื่อผู้ครอบครอง (Holder):</label><input type="text" value={holderName} onChange={(e) => setHolderName(e.target.value)} /></div>
        <div>
          <label>แผนก (Department):</label>
          <input type="text" value={department} onChange={(e) => setDepartment(e.target.value)} />
        </div>
        <div>
          <label>Status (สถานะ):</label>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="available">Available</option>
            <option value="in_use">In Use</option>
            <option value="repair">Repair</option>
          </select>
        </div>
        <button type="submit" style={{ marginTop: '1rem' }}>บันทึกการแก้ไข</button>
      </form>
      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}
export default EditAssetPage;