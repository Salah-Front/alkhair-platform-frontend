import api from './api';

const volunteeringService = {
  getAll: async () => {
    const response = await api.get('/api/Volunteering');
    return response.data;
  },
  apply: async (id) => {
    const response = await api.post(`/api/Volunteering/${id}/apply`);
    return response.data;
  }
};

export default volunteeringService;
