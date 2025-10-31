import React, { useState, useEffect } from 'react';
// ▼▼▼ 1. แก้ไข Path นี้ ▼▼▼
import api from '../api'; 
import AssetChart from '../components/AssetChart'; 

function DashboardSummaryPage() {
  const [summaryData, setSummaryData] = useState(null); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        // ▼▼▼ 2. แก้ไข URL นี้ (ลบ http... ทิ้ง) ▼▼▼
        const response = await api.get('/assets/summary'); 
        
        setSummaryData(response.data); 
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    fetchSummary();
  }, []);

  if (loading) {
    return <div>กำลังโหลดข้อมูล Dashboard...</div>;
  }
  if (error) {
    return <div>เกิดข้อผิดพลาด: {error}</div>;
  }

  return (
    <div>
      <h2>Dashboard Summary</h2>
      <p>ภาพรวมทรัพย์สินทั้งหมด</p>
      
      {/* (โค้ด div หุ้มกราฟถูกต้องครับ) */}
      <div style={{ width: '600px', height: '600px', margin: 'auto' }}> 
        {summaryData && <AssetChart chartData={summaryData} />}
      </div>
    </div>
  );
}

export default DashboardSummaryPage;