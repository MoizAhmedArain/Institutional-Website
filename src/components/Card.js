import React from 'react';
import './Card.css';

const Card = ({ children, className = '', hoverEffect = true, onClick }) => {
  return (
    <div 
      className={`custom-card ${hoverEffect ? 'card-hover' : ''} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default Card;
