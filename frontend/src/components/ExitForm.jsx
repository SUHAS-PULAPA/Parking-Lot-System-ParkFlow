import React, { useState } from 'react';
import { useParking } from '../context/ParkingContext';
import { FaTicket } from 'react-icons/fa6';

const ExitForm = () => {
  const { exitVehicle, loading } = useParking();
  const [identifier, setIdentifier] = useState('');
  const [formError, setFormError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    const cleanInput = identifier.trim();
    if (!cleanInput) {
      setFormError('Please enter a Ticket ID or Vehicle Number');
      return;
    }

    const payload = {};
    if (cleanInput.toUpperCase().startsWith('TKT-')) {
      payload.ticketId = cleanInput.toUpperCase();
    } else {
      payload.vehicleNumber = cleanInput.toUpperCase().replace(/\s+/g, '');
    }

    const success = await exitVehicle(payload);
    if (success) {
      setIdentifier('');
    }
  };

  return (
    <div className="workspace-card glass-panel" style={{ flex: 1 }}>
      <h2 className="workspace-title">Exit a Vehicle</h2>
      <p className="workspace-desc">Release parking slot and compute stays and bill charges.</p>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px', justifyContent: 'space-between', height: '100%' }}>
        <div className="form-group" style={{ marginBottom: 'auto' }}>
          <label className="form-label" htmlFor="exitIdentifier">Ticket ID or Vehicle Number</label>
          <div className="input-container">
            <span className="input-icon">
              <FaTicket />
            </span>
            <input
              type="text"
              id="exitIdentifier"
              className="form-input"
              placeholder="e.g. TKT-1001 or KA01AB1234"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              disabled={loading}
            />
          </div>
        </div>

        {formError && (
          <div style={{ color: 'var(--danger)', fontSize: '13px', fontWeight: '600', margin: '8px 0' }}>
            {formError}
          </div>
        )}

        <button 
          type="submit" 
          className="btn btn-warning"
          disabled={loading}
          style={{ marginTop: '24px' }}
        >
          {loading ? 'Processing...' : 'Exit & Calculate Fare'}
        </button>
      </form>
    </div>
  );
};

export default ExitForm;
