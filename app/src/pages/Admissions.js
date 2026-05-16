import React, { useState } from 'react';
import Button from '../components/Button';
import axios from 'axios';

const Admissions = () => {
  const [formData, setFormData] = useState({
    studentName: '', gender: '', classApplyingFor: '', dateOfBirth: '',
    fatherName: '', motherName: '', email: '', phoneNumber: '', address: ''
  });
  const [status, setStatus] = useState({ loading: false, error: null, success: false });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.submitter?.preventDefault?.(); // Prevent default if event exists
    e.preventDefault();
    setStatus({ loading: true, error: null, success: false });
    try {
      await axios.post('http://localhost:5001/api/admissions', formData);
      console.log('Submitting', formData);
      setTimeout(() => {
        setStatus({ loading: false, error: null, success: true });
        setFormData({ studentName: '', gender: '', classApplyingFor: '', dateOfBirth: '', fatherName: '', motherName: '', email: '', phoneNumber: '', address: '' });
      }, 1000);
    } catch (err) {
      setStatus({ loading: false, error: 'Submission failed. Please try again.', success: false });
    }
  };

  return (
    <div className="container" style={{ padding: '40px 0', maxWidth: '800px' }}>
      <h1 className="text-center mb-4 text-primary">Online Admission Form</h1>

      {status.success && <div style={{ padding: '16px', backgroundColor: '#d1fae5', color: '#065f46', marginBottom: '24px', borderRadius: '8px' }}>Application submitted successfully!</div>}
      {status.error && <div style={{ padding: '16px', backgroundColor: '#fee2e2', color: '#991b1b', marginBottom: '24px', borderRadius: '8px' }}>{status.error}</div>}

      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div><label>Student Name *</label><input type="text" name="studentName" required value={formData.studentName} onChange={handleChange} style={inputStyle} /></div>
          <div><label>Gender *</label>
            <select name="gender" required value={formData.gender} onChange={handleChange} style={inputStyle}>
              <option value="">Select</option><option value="Male">Male</option><option value="Female">Female</option>
            </select>
          </div>
          <div><label>Class Applying For *</label>
            <select name="classApplyingFor" required value={formData.classApplyingFor} onChange={handleChange} style={inputStyle}>
              <option value="">Select Class</option>
              {[...Array(10)].map((_, i) => (
                <option key={i} value={`Class ${i + 1}`}>Class {i + 1}</option>
              ))}
            </select>
          </div>
          <div><label>Date of Birth *</label><input type="date" name="dateOfBirth" required value={formData.dateOfBirth} onChange={handleChange} style={inputStyle} /></div>
        </div>

        <h3 className="mt-4 mb-2">Parent Information</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div><label>Father's Name *</label><input type="text" name="fatherName" required value={formData.fatherName} onChange={handleChange} style={inputStyle} /></div>
          <div><label>Mother's Name *</label><input type="text" name="motherName" required value={formData.motherName} onChange={handleChange} style={inputStyle} /></div>
          <div><label>Email *</label><input type="email" name="email" required value={formData.email} onChange={handleChange} style={inputStyle} /></div>
          <div><label>Phone Number *</label><input type="tel" name="phoneNumber" required value={formData.phoneNumber} onChange={handleChange} style={inputStyle} /></div>
        </div>
        <div><label>Address *</label><textarea name="address" required value={formData.address} onChange={handleChange} style={{ ...inputStyle, height: '100px' }}></textarea></div>

        <Button type="submit" variant="primary" size="large" disabled={status.loading}>
          {status.loading ? 'Submitting...' : 'Submit Application'}
        </Button>
      </form>
    </div>
  );
};

const inputStyle = { width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc', marginTop: '4px' };

export default Admissions;
