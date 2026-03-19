import React from 'react';
import './Card.css';

const Card = ({ title, value, status, icon }) => {
  // Map status to specific CSS classes
  const getStatusClass = () => {
    switch (status?.toLowerCase()) {
      case 'pending': return 'card-pending';
      case 'in progress': return 'card-progress';
      case 'completed': return 'card-completed';
      case 'critical': return 'card-critical';
      default: return 'card-default';
    }
  };

  return (
    <div className={`card ${getStatusClass()}`}>
      <div className="card-header">
        <h3 className="card-title">{title}</h3>
        {icon && <span className="card-icon">{icon}</span>}
      </div>
      <div className="card-body">
        <div className="card-value">{value}</div>
        {status && <span className={`badge ${status.toLowerCase().replace(' ', '-')}`}>{status}</span>}
      </div>
    </div>
  );
};

export default Card;
