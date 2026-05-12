import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/Card';
import Button from '../../components/Button';
import axios from 'axios';

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('courses');

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin/login');
    }
  }, [navigate]);

  return (
    <div>
      <h1 className="mb-4">Admin Dashboard</h1>
      
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <Button variant={activeTab === 'courses' ? 'primary' : 'outline'} onClick={() => setActiveTab('courses')}>Course Management</Button>
        <Button variant={activeTab === 'attendance' ? 'primary' : 'outline'} onClick={() => setActiveTab('attendance')}>Attendance Management</Button>
        <Button variant={activeTab === 'ebooks' ? 'primary' : 'outline'} onClick={() => setActiveTab('ebooks')}>E-Book Management</Button>
      </div>

      <Card hoverEffect={false}>
        {activeTab === 'courses' && <CourseManagement />}
        {activeTab === 'attendance' && <AttendanceManagement />}
        {activeTab === 'ebooks' && <EBookManagement />}
      </Card>
    </div>
  );
};

// --- Mocked Subcomponents for brevity ---

const CourseManagement = () => {
  return (
    <div>
      <h3>Course Management</h3>
      <p className="mb-4">Manage subjects and books for Class 1-10.</p>
      <Button variant="primary" className="mb-3">Add New Subject / Book</Button>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f3f4f6', textAlign: 'left' }}>
            <th style={{ padding: '10px' }}>Class</th>
            <th style={{ padding: '10px' }}>Subject</th>
            <th style={{ padding: '10px' }}>Books</th>
            <th style={{ padding: '10px' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Class 1</td>
            <td style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>English</td>
            <td style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Book A</td>
            <td style={{ padding: '10px', borderBottom: '1px solid #ddd' }}><button style={{ color: 'blue' }}>Edit</button> | <button style={{ color: 'red' }}>Delete</button></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

const AttendanceManagement = () => {
  return (
    <div>
      <h3>Attendance Management</h3>
      <p className="mb-4">Mark and generate attendance reports.</p>
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <select style={{ padding: '8px' }}><option>Class 1</option><option>Class 2</option></select>
        <input type="date" style={{ padding: '8px' }} />
        <Button variant="primary">Load Students</Button>
      </div>
      {/* Mock Table */}
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f3f4f6', textAlign: 'left' }}>
            <th style={{ padding: '10px' }}>Student Name</th>
            <th style={{ padding: '10px' }}>Roll Number</th>
            <th style={{ padding: '10px' }}>Status (Tick for Present)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Ali Khan</td>
            <td style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>101</td>
            <td style={{ padding: '10px', borderBottom: '1px solid #ddd' }}><input type="checkbox" /></td>
          </tr>
        </tbody>
      </table>
      <Button variant="primary" className="mt-4">Save Attendance</Button>
      <Button variant="outline" className="mt-4" style={{ marginLeft: '10px' }}>Generate Monthly Report</Button>
    </div>
  );
};

const EBookManagement = () => {
  return (
    <div>
      <h3>E-Book Management</h3>
      <p className="mb-4">Upload PDF books for students.</p>
      <form style={{ display: 'flex', gap: '15px', alignItems: 'flex-end', marginBottom: '30px' }}>
        <div>
          <label style={{ display: 'block' }}>Book Title</label>
          <input type="text" style={{ padding: '8px' }} />
        </div>
        <div>
          <label style={{ display: 'block' }}>Class</label>
          <select style={{ padding: '8px' }}><option>Class 1</option><option>Class 2</option></select>
        </div>
        <div>
          <label style={{ display: 'block' }}>PDF File</label>
          <input type="file" accept="application/pdf" />
        </div>
        <Button variant="primary">Upload</Button>
      </form>
      <hr />
      <h4 className="mt-4 mb-2">Uploaded Books</h4>
      <ul>
        <li>Mathematics Grade 1 <button style={{ color: 'red', marginLeft: '10px' }}>Delete</button></li>
      </ul>
    </div>
  );
};

export default Dashboard;
