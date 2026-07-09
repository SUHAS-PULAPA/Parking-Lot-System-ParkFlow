import React from 'react';
import { useParking } from '../context/ParkingContext';
import { FaCar, FaCircleCheck, FaChartPie } from 'react-icons/fa6';

const DashboardStats = () => {
  const { parkedVehicles, slots } = useParking();

  const totalSlots = Object.values(slots).reduce((sum, item) => sum + item.total, 0);
  const occupiedSlots = parkedVehicles.length;
  const freeSlots = totalSlots - occupiedSlots;
  const occupancyRate = totalSlots > 0 ? ((occupiedSlots / totalSlots) * 100).toFixed(0) : 0;

  return (
    <div className="stats-grid">
      <div className="stat-card glass-panel">
        <div className="stat-icon primary">
          <FaCar />
        </div>
        <div className="stat-info">
          <span className="stat-label">Occupied Slots</span>
          <span className="stat-value">{occupiedSlots} <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>/ {totalSlots}</span></span>
        </div>
      </div>

      <div className="stat-card glass-panel">
        <div className="stat-icon success">
          <FaCircleCheck />
        </div>
        <div className="stat-info">
          <span className="stat-label">Available Slots</span>
          <span className="stat-value">{freeSlots} <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>/ {totalSlots}</span></span>
        </div>
      </div>

      <div className="stat-card glass-panel">
        <div className="stat-icon warning">
          <FaChartPie />
        </div>
        <div className="stat-info">
          <span className="stat-label">Occupancy Rate</span>
          <span className="stat-value">{occupancyRate}%</span>
        </div>
      </div>
    </div>
  );
};

export default DashboardStats;
