import React from 'react';
// 1. เปลี่ยนจาก { Bar } เป็น { Doughnut }
import { Doughnut } from 'react-chartjs-2'; 
import {
  Chart as ChartJS,
  CategoryScale, // CategoryScale ไม่จำเป็นสำหรับ Doughnut แต่ใส่ไว้ก็ไม่เสียหาย
  LinearScale,   // LinearScale ไม่จำเป็นสำหรับ Doughnut
  ArcElement,    // 2. [สำคัญ] ต้อง Import ArcElement สำหรับกราฟวงกลม
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// 3. "ลงทะเบียน" ส่วนประกอบที่จำเป็นสำหรับ Doughnut Chart
ChartJS.register(
  ArcElement, // [สำคัญ]
  Tooltip,
  Legend,
  Title // ใส่ Title ด้วยก็ได้
);

function AssetChart({ chartData }) {

  const data = {
    labels: chartData.map(item => item.type), // ชื่อประเภท
    datasets: [
      {
        label: 'จำนวนทรัพย์สิน',
        data: chartData.map(item => parseInt(item.count, 10)), // จำนวน (แปลงเป็นตัวเลข)
        backgroundColor: [ // สีสำหรับแต่ละส่วนของโดนัท
          'rgba(255, 99, 132, 0.7)', // Computer (หรือ Type แรก)
          'rgba(54, 162, 235, 0.7)', // Monitor
          'rgba(255, 206, 86, 0.7)', // UPS
          'rgba(75, 192, 192, 0.7)', // Printer
          'rgba(153, 102, 255, 0.7)', // เพิ่มสีเผื่อมี Type อื่นๆ
          'rgba(255, 159, 64, 0.7)',
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 206, 86, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(153, 102, 255, 1)',
          'rgba(255, 159, 64, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top', // ตำแหน่ง Legend
      },
      title: {
        display: true,
        text: 'สรุปสัดส่วนทรัพย์สินตามประเภท', // เปลี่ยนชื่อกราฟ
        font: {
            size: 18 // ขนาดตัวอักษร Title
        }
      },
    },
    // 4. [สำคัญ] ปรับขนาดกราฟ (กราฟวงกลมจะใช้ aspect ratio)
    // เพื่อให้กราฟใหญ่ขึ้น เราสามารถกำหนด aspect ratio 1:1 หรือ 0.8:1 ได้
    // แต่ถ้าต้องการควบคุมขนาดใน div ที่ครอบ ต้องใช้ใน div
  };

  // 5. เปลี่ยนจาก <Bar> เป็น <Doughnut>
  return <Doughnut options={options} data={data} />;
}

export default AssetChart;