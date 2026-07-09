import React, { useState } from 'react';
import { useParking } from '../context/ParkingContext';
import { FaSearch, FaFilter, FaMotorcycle, FaCar, FaTruck, FaClock, FaCheck } from 'react-icons/fa';

const ParkedTable = () => {
  const { parkedVehicles, exitVehicle, loading } = useParking();
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState('desc'); // 'desc' = newest first, 'asc' = oldest first

  const getVehicleIcon = (type) => {
    switch (type) {
      case 'bike': return <FaMotorcycle />;
      case 'car': return <FaCar />;
      case 'truck': return <FaTruck />;
      default: return <FaCar />;
    }
  };

  const handleCheckout = async (ticketId) => {
    if (window.confirm(`Are you sure you want to checkout vehicle ticket ${ticketId}?`)) {
      await exitVehicle({ ticketId });
    }
  };

  const formatDateTime = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }) + ' - ' + d.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short'
    });
  };

  // Filter and sort the vehicles
  const filteredVehicles = parkedVehicles
    .filter((vehicle) => {
      const matchesSearch =
        vehicle.vehicleNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vehicle.ticketId.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = typeFilter === 'all' || vehicle.vehicleType === typeFilter;
      return matchesSearch && matchesType;
    })
    .sort((a, b) => {
      const timeA = new Date(a.entryTime).getTime();
      const timeB = new Date(b.entryTime).getTime();
      return sortOrder === 'desc' ? timeB - timeA : timeA - timeB;
    });

  return (
    <div className="glass-panel" style={{ padding: '24px', marginTop: '24px' }}>
      <div className="list-section-header">
        <div className="list-title-area">
          <h2 className="list-title">Currently Parked</h2>
          <span className="list-count">{parkedVehicles.length} Vehicles</span>
        </div>

        <div className="table-controls">
          <div className="search-input-wrapper">
            <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
              <FaSearch />
            </span>
            <input
              type="text"
              className="search-input"
              placeholder="Search plate or ticket..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <span className="select-wrapper">
              <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', fontSize: '13px' }}>
                <FaFilter />
              </span>
              <select
                className="filter-select"
                style={{ paddingLeft: '32px' }}
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
              >
                <option value="all">All Types</option>
                <option value="bike">Bikes</option>
                <option value="car">Cars</option>
                <option value="truck">Trucks</option>
              </select>
            </span>

            <span className="select-wrapper">
              <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', fontSize: '13px' }}>
                <FaClock />
              </span>
              <select
                className="filter-select"
                style={{ paddingLeft: '32px' }}
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
              >
                <option value="desc">Newest First</option>
                <option value="asc">Oldest First</option>
              </select>
            </span>
          </div>
        </div>
      </div>

      <div className="table-wrapper">
        {filteredVehicles.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <FaCar style={{ opacity: 0.3 }} />
            </div>
            <h3 className="empty-title">No Parked Vehicles Found</h3>
            <p className="empty-desc">
              {parkedVehicles.length === 0
                ? 'All slots are free! Park a vehicle to start.'
                : 'No vehicles match your active filters.'}
            </p>
          </div>
        ) : (
          <table className="parked-table">
            <thead>
              <tr>
                <th>Ticket ID</th>
                <th>Vehicle No.</th>
                <th>Type</th>
                <th>Entry Time</th>
                <th>Slot</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredVehicles.map((vehicle) => (
                <tr key={vehicle.ticketId}>
                  <td style={{ fontWeight: '700', color: '#fff' }}>{vehicle.ticketId}</td>
                  <td style={{ letterSpacing: '0.5px' }}>{vehicle.vehicleNumber}</td>
                  <td>
                    <span className={`badge-type ${vehicle.vehicleType}`}>
                      {getVehicleIcon(vehicle.vehicleType)}
                      {vehicle.vehicleType}
                    </span>
                  </td>
                  <td style={{ color: 'var(--text-secondary)' }}>
                    {formatDateTime(vehicle.entryTime)}
                  </td>
                  <td>
                    <span className="badge-slot">{vehicle.slotNumber}</span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button
                      onClick={() => handleCheckout(vehicle.ticketId)}
                      disabled={loading}
                      className="btn btn-warning"
                      style={{
                        padding: '6px 12px',
                        fontSize: '12px',
                        width: 'auto',
                        display: 'inline-flex',
                        marginTop: '0'
                      }}
                    >
                      <FaCheck /> Checkout
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ParkedTable;
