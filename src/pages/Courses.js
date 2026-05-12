import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Card from '../components/Card';

const Courses = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    // In a real app, fetch from /api/courses
    // axios.get('http://localhost:5000/api/courses').then(res => setCourses(res.data));
    setCourses([
      { _id: '1', className: 'Class 1', subjects: [{ name: 'English', books: ['Book A'] }, { name: 'Math', books: ['Math 1'] }] },
      { _id: '2', className: 'Class 2', subjects: [{ name: 'Science', books: ['Sci 2'] }] }
    ]);
  }, []);

  return (
    <div className="container" style={{ padding: '40px 0' }}>
      <h1 className="text-center mb-4 text-primary">Course Offerings</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
        {courses.map(course => (
          <Card key={course._id}>
            <h3 style={{ borderBottom: '2px solid var(--primary-blue)', paddingBottom: '8px' }}>{course.className}</h3>
            <ul style={{ marginTop: '16px' }}>
              {course.subjects.map((sub, idx) => (
                <li key={idx} className="mb-2">
                  <strong>{sub.name}:</strong> {sub.books.join(', ')}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Courses;
