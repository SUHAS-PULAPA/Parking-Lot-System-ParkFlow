import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDate = (date) => {
    return date.toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  return (
    <header className="navbar glass-panel">
      <div className="brand-section">
        <div className="brand-logo">
            <img src="https://res.cloudinary.com/dduwee7qf/image/upload/v1783601100/ChatGPT_Image_Jul_9_2026_06_12_45_PM_1_p4q0do.png" alt="ParkFlow Logo" width="80" height="50" style={{ marginRight: '40px', marginLeft: '20px', borderRadius: '10px' }} />
        </div>
        <div>
          <h1 className="brand-title">ParkFlow</h1>
          <p className="brand-subtitle">Smart Parking Systems</p>
        </div>
      </div>
      <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ fontSize: '14px', fontWeight: '700', color: '#fff' }}>
          {formatTime(time)}
        </span>
        <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
          {formatDate(time)}
        </span>
      </div>
    </header>
  );
};

export default Navbar;
