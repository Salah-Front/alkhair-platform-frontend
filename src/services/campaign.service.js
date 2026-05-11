import api from './api';

const campaignService = {
  getAll: async () => {
    const response = await api.get('/api/Campaigns');
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/api/Campaigns/${id}`);
    return response.data;
  }
};

export default campaignService;
