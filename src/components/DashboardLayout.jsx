import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { FaSignOutAlt } from 'react-icons/fa'; 
import { useAuth } from '../context/AuthContext'; 

// (โค้ด styles ... ) ...
const styles = {
  layout: { display: 'flex', height: '100vh' },
  sidebar: { width: '200px', background: '#f0f0f0', padding: '1rem', borderRight: '1px solid #ccc' },
  sidebarNav: { listStyle: 'none', padding: 0, margin: 0 },
  sidebarLink: { display: 'block', padding: '0.5rem 0', textDecoration: 'none', color: '#333' },
  mainContainer: { flex: 1, display: 'flex', flexDirection: 'column', height: '100vh' },
  topBar: { padding: '1rem', display: 'flex', justifyContent: 'flex-end', borderBottom: '1px solid #ddd', background: '#fff' },
  logoutButton: { background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', display: 'flex', alignItems: 'center', color: '#555' },
  contentArea: { flex: 1, padding: '1rem', overflowY: 'auto', background: '#f9f9f9' },
};

function DashboardLayout() {
  const { logout, user } = useAuth(); 

  return (
    <div style={styles.layout}>
      <aside style={styles.sidebar}>
        {/* ... (Sidebar Menu ... เหมือนเดิม) ... */}
        <h3>Assets Mgt.</h3>
        <nav>
          <ul style={styles.sidebarNav}>
            <li><Link style={styles.sidebarLink} to="/dashboard"><b>Dashboard (ภาพรวม)</b></Link></li>
            <hr /> 

            {user && user.role === 'admin' && (
              <>
                <li>
                  <Link style={styles.sidebarLink} to="/dashboard/add"><b>+ Add New Asset</b></Link>
                </li>
                <li>
                  <Link style={styles.sidebarLink} to="/dashboard/users"><b>User Management</b></Link>
                </li>
              </>
            )}
            <hr /> 
            <li><Link style={styles.sidebarLink} to="/dashboard/monitor">Monitor</Link></li>
            <li><Link style={styles.sidebarLink} to="/dashboard/computer">Computer</Link></li>
            <li><Link style={styles.sidebarLink} to="/dashboard/ups">UPS</Link></li>
            <li><Link style={styles.sidebarLink} to="/dashboard/printer">Printer</Link></li>
          </ul>
        </nav>
      </aside>

      <main style={styles.mainContainer}>
        <div style={styles.topBar}>

          {/* ▼▼▼ [แก้ไข] ปุ่ม Logout ▼▼▼ */}
          <button onClick={logout} style={styles.logoutButton}>
            <FaSignOutAlt style={{ marginRight: '8px' }} /> 

            {/* [สำคัญ] ตรวจสอบว่า user (จาก Token) มี firstname ไหม
              ถ้ามี: แสดง "ชื่อ นามสกุล"
              ถ้าไม่มี (เช่น user เก่าๆ): แสดง "username"
            */}
            Logout ( {user ? (user.firstname ? `${user.firstname} ${user.lastname}` : user.username) : ''} )

          </button>
        </div>
        <div style={styles.contentArea}>
          <Outlet /> 
        </div>
      </main>
    </div>
  );
}

export default DashboardLayout;