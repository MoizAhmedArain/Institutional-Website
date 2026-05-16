import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Card from '../components/Card';
import Button from '../components/Button';

const EBooks = () => {
  const [ebooks, setEbooks] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5001/api/ebooks')
      .then(res => setEbooks(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container" style={{ padding: '40px 0' }}>
      <h1 className="text-center mb-4 text-primary">Digital Library & E-Books</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
        {ebooks.map(book => (
          <Card key={book._id} className="text-center">
            <div style={{ height: '150px', backgroundColor: '#e2e8f0', marginBottom: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              PDF
            </div>
            <h3 className="mb-1">{book.title}</h3>
            <p className="mb-3" style={{ color: 'var(--text-color)' }}>{book.className}</p>
            <a href={book.pdfUrl ? `http://localhost:5001${book.pdfUrl}` : '#'} target="_blank" rel="noopener noreferrer">
              <Button variant="primary" style={{ width: '100%' }}>Open Book</Button>
            </a>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default EBooks;
