import { useState } from 'react';
import { useAuth } from '../context/AuthContext'; // 1. Import "ตะขอ"

function LoginPage() {
  const [username, setUsername] = useState('admin'); // (ใส่ค่าเริ่มต้นไว้ก็ได้)
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');

  const { login } = useAuth(); // 2. "ดึง" ฟังก์ชัน login มาจาก "สมอง"

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(''); // ล้าง Error เก่า

    // 3. เรียกใช้ฟังก์ชัน Login จาก "สมอง"
    const loginError = await login(username, password);

    if (loginError) {
      setError(loginError); // ถ้า "สมอง" ส่ง Error กลับมา
    }
    // (ถ้าสำเร็จ "สมอง" จะจัดการ "วาร์ป" ให้เอง)
  };

  // (โค้ด <div style={pageStyles}>... และฟอร์ม ... เหมือนเดิมเป๊ะ)
  const pageStyles = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
  };

  return (
    <div style={pageStyles}> 
      <div className="login-container"> 
        <h2>Login</h2>
        <p>(ระบบทะเบียนทรัพย์สิน)</p>

        <form onSubmit={handleLogin}>
          <div>
            <label>Username:</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div>
            <label>Password:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit">Login</button>
        </form>

        {error && <p style={{ color: 'red', marginTop: '1rem' }}>{error}</p>}
      </div>
    </div>
  );
}

export default LoginPage;