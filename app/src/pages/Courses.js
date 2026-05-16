import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Card from '../components/Card';

const Courses = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5001/api/courses')
      .then(res => setCourses(res.data))
      .catch(err => console.error(err));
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
