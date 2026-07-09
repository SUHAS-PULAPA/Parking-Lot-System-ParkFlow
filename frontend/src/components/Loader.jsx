import React from 'react';

const Loader = () => {
  return (
    <div className="loader-container">
      <div className="spinner"></div>
      <p style={{ color: 'var(--text-secondary)', fontSize: '14px', fontWeight: '500' }}>
        Synchronizing dashboard...
      </p>
    </div>
  );
};

export default Loader;
