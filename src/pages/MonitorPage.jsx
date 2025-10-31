import React from 'react';
import AssetTable from '../components/AssetTable'; // 1. Import แม่แบบ

function MonitorPage() {
  // 2. เรียกใช้แม่แบบ และ "ส่ง" type "monitor" เข้าไป
  return <AssetTable type="monitor" />;
}

export default MonitorPage;