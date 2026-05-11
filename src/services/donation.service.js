import api from './api';

const donationService = {
  getHistory: async () => {
    const response = await api.get('/api/Donations/my-history');
    return response.data;
  },
  create: async (data) => {
    const response = await api.post('/api/Donations', data);
    return response.data;
  }
};

export default donationService;
