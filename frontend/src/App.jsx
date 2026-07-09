import React from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { ParkingProvider, useParking } from './context/ParkingContext';
import Navbar from './components/Navbar';
import DashboardStats from './components/DashboardStats';
import AvailabilityCard from './components/AvailabilityCard';
import ParkForm from './components/ParkForm';
import ExitForm from './components/ExitForm';
import TicketCard from './components/TicketCard';
import ParkedTable from './components/ParkedTable';
import ReceiptModal from './components/ReceiptModal';
import Loader from './components/Loader';

const DashboardContent = () => {
  const { loading } = useParking();

  return (
    <div className="app-container">
      <Navbar />
      
      <main className="main-content animate-fade">
        <DashboardStats />
        <AvailabilityCard />
        
        <div className="dashboard-workspace">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <ParkForm />
            <TicketCard />
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <ExitForm />
          </div>
        </div>

        {loading ? <Loader /> : <ParkedTable />}
      </main>

      <footer className="footer">
        <p>© 2026 ParkFlow System. Developed with React & Mongoose ODM. Production Ready.</p>
      </footer>

      {/* Checkout receipt modal overlay */}
      <ReceiptModal />
    </div>
  );
};

const App = () => {
  return (
    <ParkingProvider>
      <DashboardContent />
      <ToastContainer
        position="top-right"
        autoClose={4000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
    </ParkingProvider>
  );
};

export default App;
