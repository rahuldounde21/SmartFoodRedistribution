import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

const attachAuth = () => {
  const token = localStorage.getItem('sfr_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const buildNearbyParams = (viewerLocation) => ({
  params: {
    lat: viewerLocation.latitude,
    lng: viewerLocation.longitude,
    maxDistanceKm: viewerLocation.maxDistanceKm,
  },
  headers: attachAuth(),
});

export const createFood = (payload) => api.post('/food', payload, { headers: attachAuth() }).then((res) => res.data);
export const getDonorFoods = () => api.get('/food/my', { headers: attachAuth() }).then((res) => res.data);
export const getAllFoods = (viewerLocation) => api.get('/food/all', buildNearbyParams(viewerLocation)).then((res) => res.data);
export const getVerifiedFoods = (viewerLocation) => api.get('/food/verified', buildNearbyParams(viewerLocation)).then((res) => res.data);
export const verifyFood = (id) => api.put(`/verification/verify/${id}`, null, { headers: attachAuth() }).then((res) => res.data);
export const claimFood = (id) => api.put(`/verification/claim/${id}`, null, { headers: attachAuth() }).then((res) => res.data);
