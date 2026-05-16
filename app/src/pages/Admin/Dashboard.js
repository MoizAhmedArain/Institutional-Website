import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/Card';
import Button from '../../components/Button';
import axios from 'axios';

const inputStyle = { padding: '8px', border: '1px solid #ccc', borderRadius: '4px' };
const tdStyle = { padding: '10px', borderBottom: '1px solid #ddd' };
const actionBtnStyle = (color) => ({ color, background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' });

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
      
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <Button variant={activeTab === 'courses' ? 'primary' : 'outline'} onClick={() => setActiveTab('courses')}>Course Management</Button>
        <Button variant={activeTab === 'students' ? 'primary' : 'outline'} onClick={() => setActiveTab('students')}>Student Management</Button>
        <Button variant={activeTab === 'attendance' ? 'primary' : 'outline'} onClick={() => setActiveTab('attendance')}>Attendance Management</Button>
        <Button variant={activeTab === 'ebooks' ? 'primary' : 'outline'} onClick={() => setActiveTab('ebooks')}>E-Book Management</Button>
      </div>

      <Card hoverEffect={false}>
        {activeTab === 'courses' && <CourseManagement />}
        {activeTab === 'students' && <StudentManagement />}
        {activeTab === 'attendance' && <AttendanceManagement />}
        {activeTab === 'ebooks' && <EBookManagement />}
      </Card>
    </div>
  );
};

// --- Subcomponents ---

const CourseManagement = () => {
  const [courses, setCourses] = useState([]);
  const [showAdd, setShowAdd] = useState(false);
  const [newClass, setNewClass] = useState('');
  const [newSubject, setNewSubject] = useState('');
  const [newBooks, setNewBooks] = useState('');

  const fetchCourses = async () => {
    try {
      const res = await axios.get('http://localhost:5001/api/courses');
      setCourses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    const booksArray = newBooks.split(',').map(b => b.trim()).filter(b => b);
    const existingCourse = courses.find(c => c.className === newClass);

    try {
      if (existingCourse) {
        const updatedCourse = {
          ...existingCourse,
          subjects: [...existingCourse.subjects, { name: newSubject, books: booksArray }]
        };
        await axios.put(`http://localhost:5001/api/courses/${existingCourse._id}`, updatedCourse);
      } else {
        const newCourseData = {
          className: newClass,
          subjects: [{ name: newSubject, books: booksArray }]
        };
        await axios.post('http://localhost:5001/api/courses', newCourseData);
      }
      setShowAdd(false);
      setNewClass('');
      setNewSubject('');
      setNewBooks('');
      fetchCourses();
    } catch (err) {
      alert('Error saving course');
    }
  };

  const handleDelete = async (courseId) => {
    if (window.confirm('Delete entire class and all its subjects?')) {
      await axios.delete(`http://localhost:5001/api/courses/${courseId}`);
      fetchCourses();
    }
  };

  const handleDeleteSubject = async (courseId, subjectIdx) => {
    if (window.confirm('Delete this subject?')) {
      const course = courses.find(c => c._id === courseId);
      const updatedSubjects = course.subjects.filter((_, idx) => idx !== subjectIdx);
      
      try {
        if (updatedSubjects.length === 0) {
          await axios.delete(`http://localhost:5001/api/courses/${courseId}`);
        } else {
          await axios.put(`http://localhost:5001/api/courses/${courseId}`, { ...course, subjects: updatedSubjects });
        }
        fetchCourses();
      } catch (err) {
        alert('Error deleting subject');
      }
    }
  };

  // Inline editing state
  const [editCourseId, setEditCourseId] = useState(null);
  const [editSubjectIndex, setEditSubjectIndex] = useState(null);
  const [editSubjectName, setEditSubjectName] = useState('');
  const [editBooks, setEditBooks] = useState('');

  const startEdit = (courseId, subjectIdx, subName, booksArray) => {
    setEditCourseId(courseId);
    setEditSubjectIndex(subjectIdx);
    setEditSubjectName(subName);
    setEditBooks(booksArray.join(', '));
  };

  const saveEdit = async (courseId) => {
    const course = courses.find(c => c._id === courseId);
    const updatedSubjects = [...course.subjects];
    updatedSubjects[editSubjectIndex] = {
      ...updatedSubjects[editSubjectIndex],
      name: editSubjectName,
      books: editBooks.split(',').map(b => b.trim()).filter(b => b)
    };
    
    try {
      await axios.put(`http://localhost:5001/api/courses/${courseId}`, { ...course, subjects: updatedSubjects });
      setEditCourseId(null);
      setEditSubjectIndex(null);
      fetchCourses();
    } catch (err) {
      alert('Error updating subject');
    }
  };

  return (
    <div>
      <h3>Course Management</h3>
      <p className="mb-4">Manage subjects and books for classes.</p>
      <Button variant="primary" className="mb-3" onClick={() => setShowAdd(!showAdd)}>
        {showAdd ? 'Cancel' : 'Add New Subject'}
      </Button>
      
      {showAdd && (
        <form onSubmit={handleAdd} style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: '8px' }}>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
            <select value={newClass} onChange={e => setNewClass(e.target.value)} required style={inputStyle}>
              <option value="">Select Class</option>
              {[...Array(10)].map((_, i) => (
                <option key={i} value={`Class ${i + 1}`}>Class {i + 1}</option>
              ))}
            </select>
            <input placeholder="Subject Name" value={newSubject} onChange={e => setNewSubject(e.target.value)} required style={inputStyle} />
            <input placeholder="Books (comma separated)" value={newBooks} onChange={e => setNewBooks(e.target.value)} required style={inputStyle} />
          </div>
          <Button type="submit" variant="primary">Save Subject</Button>
        </form>
      )}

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
          {courses.map(course => (
            course.subjects.map((sub, idx) => {
              const isEditing = editCourseId === course._id && editSubjectIndex === idx;
              return (
                <tr key={`${course._id}-${idx}`}>
                  <td style={tdStyle}>{idx === 0 ? course.className : ''}</td>
                  <td style={tdStyle}>
                    {isEditing ? <input value={editSubjectName} onChange={e => setEditSubjectName(e.target.value)} style={inputStyle} /> : sub.name}
                  </td>
                  <td style={tdStyle}>
                    {isEditing ? <input value={editBooks} onChange={e => setEditBooks(e.target.value)} style={inputStyle} /> : sub.books.join(', ')}
                  </td>
                  <td style={tdStyle}>
                    {isEditing ? (
                      <button onClick={() => saveEdit(course._id)} style={actionBtnStyle('green')}>Update</button>
                    ) : (
                      <>
                        <button onClick={() => startEdit(course._id, idx, sub.name, sub.books)} style={actionBtnStyle('blue')}>Edit</button>
                        {' | '}
                        <button onClick={() => handleDeleteSubject(course._id, idx)} style={actionBtnStyle('red')}>Delete</button>
                      </>
                    )}
                    {idx === 0 && (
                      <>
                        <br /><br />
                        <button onClick={() => handleDelete(course._id)} style={actionBtnStyle('red')}>Delete Entire Class</button>
                      </>
                    )}
                  </td>
                </tr>
              );
            })
          ))}
        </tbody>
      </table>
    </div>
  );
};

const AttendanceManagement = () => {
  const [className, setClassName] = useState('Class 1');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [reportData, setReportData] = useState([]);

  const loadStudents = async () => {
    try {
      const res = await axios.get(`http://localhost:5001/api/attendance/students?className=${className}`);
      setStudents(res.data);
      
      const initialAtt = {};
      
      try {
        const existingRes = await axios.get(`http://localhost:5001/api/attendance/by-date?date=${date}&className=${className}`);
        const existingRecords = existingRes.data;
        existingRecords.forEach(record => {
          initialAtt[record.student] = record.status;
        });
      } catch (err) {
        console.error('Could not fetch existing attendance', err);
      }

      res.data.forEach(s => {
        if (!initialAtt[s._id]) {
          initialAtt[s._id] = 'Present';
        }
      });

      setAttendance(initialAtt);
      setReportData([]); // clear report when loading students
    } catch (err) {
      alert('Failed to load students');
    }
  };

  const handleToggle = (studentId) => {
    setAttendance(prev => ({
      ...prev,
      [studentId]: prev[studentId] === 'Present' ? 'Absent' : 'Present'
    }));
  };

  const saveAttendance = async () => {
    if (students.length === 0) return alert('Load students first');
    const records = students.map(s => ({
      studentId: s._id,
      status: attendance[s._id]
    }));
    try {
      await axios.post('http://localhost:5001/api/attendance', { date, records });
      alert('Attendance saved successfully');
    } catch (err) {
      alert('Failed to save attendance');
    }
  };

  const generateReport = async () => {
    const d = new Date(date);
    const month = d.getMonth() + 1;
    const year = d.getFullYear();
    try {
      const res = await axios.get(`http://localhost:5001/api/attendance/report?month=${month}&year=${year}&className=${className}`);
      setReportData(res.data);
    } catch (err) {
      alert('Failed to generate report');
    }
  };

  const reportSummary = React.useMemo(() => {
    if (!reportData || reportData.length === 0) return [];
    
    const studentMap = {};
    
    reportData.forEach(record => {
      if (!record.student) return;
      const sId = record.student._id;
      if (!studentMap[sId]) {
        studentMap[sId] = {
          rollNumber: record.student.rollNumber || 'N/A',
          name: record.student.name || record.student.studentName || 'Unknown',
          present: 0,
          absent: 0
        };
      }
      if (record.status === 'Present') {
        studentMap[sId].present += 1;
      } else {
        studentMap[sId].absent += 1;
      }
    });
    
    return Object.values(studentMap).sort((a, b) => {
      const numA = parseInt(a.rollNumber);
      const numB = parseInt(b.rollNumber);
      if (isNaN(numA)) return 1;
      if (isNaN(numB)) return -1;
      return numA - numB;
    });
  }, [reportData]);

  return (
    <div>
      <h3>Attendance Management</h3>
      <p className="mb-4">Mark and generate attendance reports.</p>
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <select value={className} onChange={e => setClassName(e.target.value)} style={inputStyle}>
          {[...Array(10)].map((_, i) => (
            <option key={i} value={`Class ${i + 1}`}>Class {i + 1}</option>
          ))}
        </select>
        <input type="date" value={date} onChange={e => setDate(e.target.value)} style={inputStyle} />
        <Button variant="primary" onClick={loadStudents}>Load Students</Button>
      </div>

      {students.length > 0 && (
        <>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '20px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f3f4f6', textAlign: 'left' }}>
                <th style={{ padding: '10px' }}>Roll No.</th>
                <th style={{ padding: '10px' }}>Student Name</th>
                <th style={{ padding: '10px' }}>Status (Tick for Present)</th>
              </tr>
            </thead>
            <tbody>
              {students.map(student => (
                <tr key={student._id}>
                  <td style={tdStyle}>{student.rollNumber || 'N/A'}</td>
                  <td style={tdStyle}>{student.name || student.studentName}</td>
                  <td style={tdStyle}>
                    <input 
                      type="checkbox" 
                      checked={attendance[student._id] === 'Present'} 
                      onChange={() => handleToggle(student._id)}
                      style={{ width: '20px', height: '20px' }}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Button variant="primary" onClick={saveAttendance}>Save Attendance</Button>
          <Button variant="outline" style={{ marginLeft: '10px' }} onClick={generateReport}>Generate Monthly Report</Button>
        </>
      )}

      {reportSummary.length > 0 && (
        <div className="mt-4">
          <h4>Monthly Report for {className} ({date.substring(0,7)})</h4>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f3f4f6', textAlign: 'left' }}>
                <th style={{ padding: '10px' }}>Roll No.</th>
                <th style={{ padding: '10px' }}>Student Name</th>
                <th style={{ padding: '10px' }}>Total Present</th>
                <th style={{ padding: '10px' }}>Total Absent</th>
              </tr>
            </thead>
            <tbody>
              {reportSummary.map((record, i) => (
                <tr key={i}>
                  <td style={tdStyle}>{record.rollNumber}</td>
                  <td style={tdStyle}>{record.name}</td>
                  <td style={tdStyle}>{record.present}</td>
                  <td style={tdStyle}>{record.absent}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

const EBookManagement = () => {
  const [ebooks, setEbooks] = useState([]);
  const [title, setTitle] = useState('');
  const [className, setClassName] = useState('');
  const [file, setFile] = useState(null);

  const fetchEbooks = async () => {
    try {
      const res = await axios.get('http://localhost:5001/api/ebooks');
      setEbooks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchEbooks();
  }, []);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return alert('Select a PDF file');
    
    const formData = new FormData();
    formData.append('title', title);
    formData.append('className', className);
    formData.append('pdf', file);

    try {
      await axios.post('http://localhost:5001/api/ebooks', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setTitle('');
      setClassName('');
      setFile(null);
      // Reset file input
      document.getElementById('pdf-upload').value = '';
      fetchEbooks();
      alert('E-Book uploaded');
    } catch (err) {
      alert('Upload failed');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete eBook?')) {
      await axios.delete(`http://localhost:5001/api/ebooks/${id}`);
      fetchEbooks();
    }
  };

  return (
    <div>
      <h3>E-Book Management</h3>
      <p className="mb-4">Upload PDF books for students.</p>
      <form onSubmit={handleUpload} style={{ display: 'flex', gap: '15px', alignItems: 'flex-end', marginBottom: '30px', flexWrap: 'wrap' }}>
        <div>
          <label style={{ display: 'block' }}>Book Title</label>
          <input type="text" value={title} onChange={e => setTitle(e.target.value)} required style={inputStyle} />
        </div>
        <div>
          <label style={{ display: 'block' }}>Class (e.g. Class 1)</label>
          <select value={className} onChange={e => setClassName(e.target.value)} required style={inputStyle}>
            <option value="">Select Class</option>
            {[...Array(10)].map((_, i) => (
              <option key={i} value={`Class ${i + 1}`}>Class {i + 1}</option>
            ))}
          </select>
        </div>
        <div>
          <label style={{ display: 'block' }}>PDF File</label>
          <input id="pdf-upload" type="file" accept="application/pdf" onChange={e => setFile(e.target.files[0])} required />
        </div>
        <Button type="submit" variant="primary">Upload</Button>
      </form>
      <hr />
      <h4 className="mt-4 mb-2">Uploaded Books</h4>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {ebooks.map(book => (
          <li key={book._id} style={{ marginBottom: '10px', display: 'flex', justifyContent: 'space-between', maxWidth: '400px', backgroundColor: '#f9fafb', padding: '10px', borderRadius: '4px' }}>
            <span><strong>{book.title}</strong> ({book.className})</span>
            <button onClick={() => handleDelete(book._id)} style={actionBtnStyle('red')}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

const StudentManagement = () => {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState('');
  const [className, setClassName] = useState('Class 1');
  const [filterClass, setFilterClass] = useState('');

  const fetchStudents = async () => {
    try {
      const url = filterClass ? `http://localhost:5001/api/attendance/students?className=${filterClass}` : 'http://localhost:5001/api/attendance/students';
      const res = await axios.get(url);
      setStudents(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [filterClass]);

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5001/api/attendance/students', { name, className });
      setName('');
      fetchStudents();
      alert('Student added successfully');
    } catch (err) {
      alert('Failed to add student');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete student?')) {
      try {
        await axios.delete(`http://localhost:5001/api/attendance/students/${id}`);
        fetchStudents();
      } catch (err) {
        alert('Failed to delete student');
      }
    }
  };

  return (
    <div>
      <h3>Student Management</h3>
      <p className="mb-4">Add new students. Roll numbers are auto-assigned based on existing students in the class.</p>
      
      <form onSubmit={handleAdd} style={{ display: 'flex', gap: '15px', alignItems: 'flex-end', marginBottom: '30px', flexWrap: 'wrap' }}>
        <div>
          <label style={{ display: 'block' }}>Student Name</label>
          <input type="text" value={name} onChange={e => setName(e.target.value)} required style={inputStyle} />
        </div>
        <div>
          <label style={{ display: 'block' }}>Class</label>
          <select value={className} onChange={e => setClassName(e.target.value)} required style={inputStyle}>
            {[...Array(10)].map((_, i) => (
              <option key={i} value={`Class ${i + 1}`}>Class {i + 1}</option>
            ))}
          </select>
        </div>
        <Button type="submit" variant="primary">Add Student</Button>
      </form>
      <hr />
      
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', margin: '20px 0' }}>
        <h4 style={{ margin: 0 }}>Student List</h4>
        <select value={filterClass} onChange={e => setFilterClass(e.target.value)} style={{ ...inputStyle, marginLeft: 'auto' }}>
          <option value="">All Classes</option>
          {[...Array(10)].map((_, i) => (
            <option key={i} value={`Class ${i + 1}`}>Class {i + 1}</option>
          ))}
        </select>
      </div>
      
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f3f4f6', textAlign: 'left' }}>
            <th style={{ padding: '10px' }}>Roll No.</th>
            <th style={{ padding: '10px' }}>Name</th>
            <th style={{ padding: '10px' }}>Class</th>
            <th style={{ padding: '10px' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 && (
            <tr><td colSpan="4" style={{ textAlign: 'center', padding: '20px' }}>No students found.</td></tr>
          )}
          {students.map(student => (
            <tr key={student._id}>
              <td style={tdStyle}>{student.rollNumber || 'N/A'}</td>
              <td style={tdStyle}>{student.name || student.studentName}</td>
              <td style={tdStyle}>{student.className}</td>
              <td style={tdStyle}>
                <button onClick={() => handleDelete(student._id)} style={actionBtnStyle('red')}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Dashboard;
