import React from 'react';
import { useParking } from '../context/ParkingContext';
import { FaMotorcycle, FaCar, FaTruck } from 'react-icons/fa6';

const AvailabilityCard = () => {
  const { slots } = useParking();

  const getIcon = (type) => {
    switch (type) {
      case 'bike': return <FaMotorcycle />;
      case 'car': return <FaCar />;
      case 'truck': return <FaTruck />;
      default: return <FaCar />;
    }
  };

  return (
    <div className="availability-grid">
      {Object.entries(slots).map(([type, data]) => {
        const occupied = data.total - data.available;
        const percentOccupied = ((occupied / data.total) * 100);
        const isFull = data.available === 0;

        return (
          <div key={type} className="availability-card glass-panel">
            <div className="availability-header">
              <span className="vehicle-type-label">
                <span className={`vehicle-dot ${type}`}></span>
                {getIcon(type)}
                {type}
              </span>
              <span className={`status-badge ${isFull ? 'full' : 'available'}`}>
                {isFull ? 'Full' : 'Available'}
              </span>
            </div>
            
            <div className="availability-numbers">
              <span className="availability-big">{data.available}</span>
              <span className="availability-total">/ {data.total} free</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-secondary)' }}>
              <span>{occupied} occupied</span>
              <span>{data.available} empty</span>
            </div>

            <div className="progress-bar-container">
              <div 
                className={`progress-fill ${type}`} 
                style={{ width: `${percentOccupied}%` }}
              ></div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AvailabilityCard;
