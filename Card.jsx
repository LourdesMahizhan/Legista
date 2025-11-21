import React from 'react';

export function Card({ children, className = '' }) {
  return (
    <div className={`bg-white rounded-xl shadow-lg p-4 hover:shadow-xl transition duration-300 ${className}`}>
      {children}
    </div>
  );
}
