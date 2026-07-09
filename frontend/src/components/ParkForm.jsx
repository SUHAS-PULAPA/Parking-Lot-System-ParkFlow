import React, { useState } from 'react';
import { useParking } from '../context/ParkingContext';
import { FaHashtag, FaCarRear } from 'react-icons/fa6';

const ParkForm = () => {
  const { parkVehicle, loading } = useParking();
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [vehicleType, setVehicleType] = useState('car');
  const [formError, setFormError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    // Local validation
    const cleanNumber = vehicleNumber.trim().toUpperCase().replace(/\s+/g, '');
    if (!cleanNumber) {
      setFormError('Vehicle number is required');
      return;
    }
    if (cleanNumber.length < 4 || cleanNumber.length > 15) {
      setFormError('Vehicle number must be between 4 and 15 characters');
      return;
    }
    const alphanumericRegex = /^[A-Z0-9-]+$/;
    if (!alphanumericRegex.test(cleanNumber)) {
      setFormError('Vehicle number must be alphanumeric (hyphens allowed)');
      return;
    }

    const success = await parkVehicle(cleanNumber, vehicleType);
    if (success) {
      setVehicleNumber('');
      setVehicleType('car');
    }
  };

  return (
    <div className="workspace-card glass-panel" style={{ flex: 1 }}>
      <h2 className="workspace-title">Park a Vehicle</h2>
      <p className="workspace-desc">Generates a live barcode ticket and reserves a parking slot.</p>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div className="form-group">
          <label className="form-label" htmlFor="vehicleNumber">Vehicle Number</label>
          <div className="input-container">
            <span className="input-icon">
              <FaHashtag />
            </span>
            <input
              type="text"
              id="vehicleNumber"
              className="form-input"
              placeholder="e.g. KA01AB1234"
              value={vehicleNumber}
              onChange={(e) => setVehicleNumber(e.target.value)}
              disabled={loading}
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="vehicleType">Vehicle Type</label>
          <div className="select-wrapper">
            <span className="input-icon">
              <FaCarRear />
            </span>
            <select
              id="vehicleType"
              className="form-select"
              value={vehicleType}
              onChange={(e) => setVehicleType(e.target.value)}
              disabled={loading}
            >
              <option value="bike">Bike (Max 5)</option>
              <option value="car">Car (Max 5)</option>
              <option value="truck">Truck (Max 2)</option>
            </select>
          </div>
        </div>

        {formError && (
          <div style={{ color: 'var(--danger)', fontSize: '13px', fontWeight: '600' }}>
            {formError}
          </div>
        )}

        <button 
          type="submit" 
          className="btn btn-primary"
          disabled={loading}
        >
          {loading ? 'Processing...' : 'Generate Ticket'}
        </button>
      </form>
    </div>
  );
};

export default ParkForm;
