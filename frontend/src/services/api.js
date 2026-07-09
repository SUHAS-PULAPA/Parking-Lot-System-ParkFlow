import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Response interceptor to handle errors cleanly
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // If server responded with error JSON, reject with that content
    if (error.response && error.response.data) {
      return Promise.reject(error.response.data);
    }
    // Network or other setup errors
    return Promise.reject({
      success: false,
      message: error.message || 'Network error, please check if backend is running.'
    });
  }
);

export const getSlots = async () => {
  const res = await api.get('/slots');
  return res.data;
};

export const parkVehicle = async (vehicleData) => {
  const res = await api.post('/park', vehicleData);
  return res.data;
};

export const exitVehicle = async (exitData) => {
  const res = await api.post('/exit', exitData);
  return res.data;
};

export const getParkedVehicles = async () => {
  const res = await api.get('/parked');
  return res.data;
};

export default api;
