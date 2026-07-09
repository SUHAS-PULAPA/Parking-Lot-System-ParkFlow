import React, { createContext, useState, useEffect, useContext } from 'react';
import { toast } from 'react-toastify';
import * as apiService from '../services/api';

const ParkingContext = createContext();

export const ParkingProvider = ({ children }) => {
  const [slots, setSlots] = useState({
    bike: { total: 5, available: 5 },
    car: { total: 5, available: 5 },
    truck: { total: 2, available: 2 }
  });
  const [parkedVehicles, setParkedVehicles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTicket, setActiveTicket] = useState(null);
  const [receipt, setReceipt] = useState(null);

  // Fetch all initial data
  const fetchData = async (showLoading = true) => {
    if (showLoading) setLoading(true);
    try {
      const [slotsData, parkedData] = await Promise.all([
        apiService.getSlots(),
        apiService.getParkedVehicles()
      ]);
      setSlots(slotsData);
      setParkedVehicles(parkedData);
    } catch (err) {
      console.error('Error fetching parking data:', err);
      toast.error(err.message || 'Failed to fetch parking lot data');
    } finally {
      if (showLoading) setLoading(false);
    }
  };

  // Run on mount
  useEffect(() => {
    fetchData();
    
    // Setup interval to keep data synced (e.g. every 30s)
    const interval = setInterval(() => {
      fetchData(false);
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  // Park vehicle action
  const parkVehicle = async (vehicleNumber, vehicleType) => {
    setLoading(true);
    try {
      const res = await apiService.parkVehicle({ vehicleNumber, vehicleType });
      if (res.success) {
        toast.success(`Vehicle parked successfully in slot ${res.ticket.slotNumber}!`);
        setActiveTicket(res.ticket);
        await fetchData(false); // reload lists/slots quietly
        return true;
      }
    } catch (err) {
      console.error('Parking failed:', err);
      toast.error(err.message || 'Failed to park vehicle');
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Exit vehicle action
  const exitVehicle = async (searchData) => {
    setLoading(true);
    try {
      const res = await apiService.exitVehicle(searchData);
      if (res.success) {
        toast.success(`Vehicle checkout complete. Fare: ₹${res.receipt.amount}`);
        setReceipt(res.receipt);
        await fetchData(false); // reload lists/slots quietly
        return true;
      }
    } catch (err) {
      console.error('Exit failed:', err);
      toast.error(err.message || 'Failed to checkout vehicle');
      return false;
    } finally {
      setLoading(false);
    }
  };

  return (
    <ParkingContext.Provider
      value={{
        slots,
        parkedVehicles,
        loading,
        activeTicket,
        receipt,
        setActiveTicket,
        setReceipt,
        fetchData,
        parkVehicle,
        exitVehicle
      }}
    >
      {children}
    </ParkingContext.Provider>
  );
};

export const useParking = () => {
  const context = useContext(ParkingContext);
  if (!context) {
    throw new Error('useParking must be used within a ParkingProvider');
  }
  return context;
};
