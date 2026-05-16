import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
// Import Pages (To be created)
import Home from './pages/Home';
import Courses from './pages/Courses';
import EBooks from './pages/EBooks';
import Admissions from './pages/Admissions';
import Fees from './pages/Fees';
import AdminLayout from './layouts/AdminLayout';
import Login from './pages/Admin/Login';
import Dashboard from './pages/Admin/Dashboard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout><Home /></MainLayout>} />
        <Route path="/courses" element={<MainLayout><Courses /></MainLayout>} />
        <Route path="/ebooks" element={<MainLayout><EBooks /></MainLayout>} />
        <Route path="/apply" element={<MainLayout><Admissions /></MainLayout>} />
        <Route path="/fees" element={<MainLayout><Fees /></MainLayout>} />
        
        {/* Admin routes */}
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin" element={<AdminLayout><Dashboard /></AdminLayout>} />
      </Routes>
    </Router>
  );
}

export default App;
