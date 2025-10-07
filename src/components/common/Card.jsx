import React from 'react';

const Card = ({ 
  title, 
  children, 
  className = "", 
  headerAction = null,
  padding = "p-6" 
}) => {
  return (
    <div className={`card ${padding} ${className}`}>
      {title && (
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          {headerAction}
        </div>
      )}
      {children}
    </div>
  );
};

export default Card;