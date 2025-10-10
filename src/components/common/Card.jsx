import React from 'react';

const Card = ({ 
  title, 
  children, 
  className = "", 
  headerAction = null,
  padding = "p-4" 
}) => {
  return (
    <div className={`card ${padding} ${className}`}>
      {title && (
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-semibold text-gray-900">{title}</h3>
          {headerAction}
        </div>
      )}
      {children}
    </div>
  );
};

export default Card;