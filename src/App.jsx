import { Routes, Route } from 'react-router-dom'; // <--- ถูกต้อง
import LoginPage from './pages/LoginPage';
import DashboardLayout from './components/DashboardLayout';
import DashboardSummaryPage from './pages/DashboardSummaryPage'; // หน้ากราฟ
import MonitorPage from './pages/MonitorPage';
import ComputerPage from './pages/ComputerPage';
import UPSPage from './pages/UPSPage'; 
import PrinterPage from './pages/PrinterPage';
import AddAssetPage from './pages/AddAssetPage'; 
import EditAssetPage from './pages/EditAssetPage'; 
import UserManagementPage from './pages/UserManagementPage'; // หน้าจัดการ User
import AddUserPage from './pages/AddUserPage';
import EditUserPage from './pages/EditUserPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />

      <Route path="/dashboard" element={<DashboardLayout />}>
        {/* ▼▼▼ Route เดิมๆ ที่ต้องมี ▼▼▼ */}
        <Route index element={<DashboardSummaryPage />} /> {/* หน้าแรกเป็นกราฟ */}
        <Route path="monitor" element={<MonitorPage />} />
        <Route path="computer" element={<ComputerPage />} />
        <Route path="ups" element={<UPSPage />} /> 
        <Route path="printer" element={<PrinterPage />} />
        {/* ▲▲▲ Route เดิมๆ ที่ต้องมี ▲▲▲ */}

        {/* ▼▼▼ Route ใหม่ๆ ▼▼▼ */}
        <Route path="add" element={<AddAssetPage />} /> {/* มีอันเดียว */}
        <Route path="edit/:id" element={<EditAssetPage />} />
        <Route path="users" element={<UserManagementPage />} />
        <Route path="users/add" element={<AddUserPage />} />
        <Route path="users/edit/:id" element={<EditUserPage />} />
        {/* ▲▲▲ Route ใหม่ๆ ▲▲▲ */}
      </Route>
    </Routes>
  );
}

export default App;