import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const AdminLayout = ({ children }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin/login');
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f3f4f6' }}>
      {/* Sidebar */}
      <aside style={{ width: '250px', backgroundColor: '#1f2937', color: 'white', padding: '20px' }}>
        <h2 style={{ color: 'var(--primary-blue)', marginBottom: '30px' }}>Admin Panel</h2>
        <ul style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <li><Link to="/admin" style={{ color: 'white' }}>Dashboard / Overview</Link></li>
          <li><Link to="/" style={{ color: '#9ca3af' }}>&larr; Back to Site</Link></li>
        </ul>
        <button 
          onClick={handleLogout}
          style={{ marginTop: 'auto', position: 'absolute', bottom: '20px', color: '#fca5a5' }}
        >
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: '40px', overflowY: 'auto' }}>
        {children}
      </main>
    </div>
  );
};

export default AdminLayout;
