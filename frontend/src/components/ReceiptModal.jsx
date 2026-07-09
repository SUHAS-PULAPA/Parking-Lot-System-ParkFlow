import React from 'react';
import { useParking } from '../context/ParkingContext';
import { FaXmark, FaReceipt, FaPrint } from 'react-icons/fa6';

const ReceiptModal = () => {
  const { receipt, setReceipt } = useParking();

  if (!receipt) return null;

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
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="modal-close-btn" onClick={() => setReceipt(null)}>
          <FaXmark />
        </button>

        <div className="modal-header">
          <div style={{ fontSize: '32px', color: 'var(--success)', marginBottom: '8px' }}>
            <FaReceipt />
          </div>
          <h3 className="modal-title">Payment Receipt</h3>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Thank you for parking with us</p>
        </div>

        <div className="receipt-receipt-ticket">
          <div className="receipt-row">
            <span className="receipt-label">Ticket ID</span>
            <span className="receipt-val">{receipt.ticketId}</span>
          </div>
          
          <div className="receipt-row">
            <span className="receipt-label">Vehicle Number</span>
            <span className="receipt-val">{receipt.vehicleNumber}</span>
          </div>

          <div className="receipt-row">
            <span className="receipt-label">Entry Time</span>
            <span className="receipt-val">{formatDateTime(receipt.entryTime)}</span>
          </div>

          <div className="receipt-row">
            <span className="receipt-label">Exit Time</span>
            <span className="receipt-val">{formatDateTime(receipt.exitTime)}</span>
          </div>

          <div className="receipt-row">
            <span className="receipt-label">Duration</span>
            <span className="receipt-val">
              {receipt.durationHours} {receipt.durationHours === 1 ? 'Hour' : 'Hours'}
              <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block', fontWeight: 'normal', textAlign: 'right' }}>
                (Rounded up)
              </span>
            </span>
          </div>

          <div className="receipt-row" style={{ borderBottom: 'none', paddingTop: '12px', marginTop: '4px', alignItems: 'center' }}>
            <span className="receipt-label" style={{ fontWeight: '700', fontSize: '15px' }}>Amount Paid</span>
            <span className="receipt-amount-large">₹{receipt.amount}</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button 
            onClick={handlePrint}
            className="btn btn-primary" 
            style={{ flex: 1, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', boxShadow: 'none' }}
          >
            <FaPrint /> Print Receipt
          </button>
          
          <button 
            onClick={() => setReceipt(null)}
            className="btn btn-primary" 
            style={{ flex: 1 }}
          >
            Close Receipt
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReceiptModal;
