import api from './api';

const adminService = {
  getDashboardStats: async () => {
    const response = await api.get('/api/Admin/dashboard-stats');
    return response.data;
  },
  getAnalytics: async () => {
    const response = await api.get('/api/Admin/analytics');
    return response.data;
  },
  getUsers: async () => {
    const response = await api.get('/api/Admin/users');
    return response.data;
  },
  getDonations: async () => {
    const response = await api.get('/api/Admin/donations');
    return response.data;
  }
};

export default adminService;
