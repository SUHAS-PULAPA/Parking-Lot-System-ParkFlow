import React from 'react';
import { useParking } from '../context/ParkingContext';
import { FaPrint, FaXmark } from 'react-icons/fa6';

const TicketCard = () => {
  const { activeTicket, setActiveTicket } = useParking();

  if (!activeTicket) return null;

  const formatDateTime = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: 'short',
      hour12: true
    });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="ticket-wrapper">
      <div className="ticket-container">
        <button 
          className="modal-close-btn" 
          onClick={() => setActiveTicket(null)}
          style={{ top: '8px', right: '8px' }}
        >
          <FaXmark />
        </button>

        <div className="ticket-header">
          <span className="ticket-brand">PARKFLOW TICKET</span>
          <span className="ticket-id-tag">{activeTicket.ticketId}</span>
        </div>

        <div className="ticket-details-grid">
          <div className="ticket-detail-item">
            <span className="ticket-detail-label">Vehicle No</span>
            <span className="ticket-detail-value">{activeTicket.vehicleNumber}</span>
          </div>

          <div className="ticket-detail-item">
            <span className="ticket-detail-label">Slot Assigned</span>
            <span className="badge-slot" style={{ display: 'inline-block', width: 'fit-content' }}>
              {activeTicket.slotNumber}
            </span>
          </div>

          <div className="ticket-detail-item">
            <span className="ticket-detail-label">Type</span>
            <span className="ticket-detail-value" style={{ textTransform: 'capitalize' }}>
              {activeTicket.vehicleType}
            </span>
          </div>

          <div className="ticket-detail-item">
            <span className="ticket-detail-label">Entry Time</span>
            <span className="ticket-detail-value" style={{ fontSize: '13px' }}>
              {formatDateTime(activeTicket.entryTime)}
            </span>
          </div>
        </div>

        <div className="barcode-section">
          <div className="barcode"></div>
          <span className="barcode-text">{activeTicket.ticketId}</span>
        </div>

        <button 
          onClick={handlePrint}
          className="btn btn-primary"
          style={{ padding: '8px 12px', fontSize: '13px', marginTop: '16px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.1)', color: '#fff', boxShadow: 'none' }}
        >
          <FaPrint /> Print Ticket
        </button>
      </div>
    </div>
  );
};

export default TicketCard;
