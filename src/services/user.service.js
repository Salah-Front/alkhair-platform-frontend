import api from './api';

const userService = {
  getProfile: async () => {
    const response = await api.get('/api/Users/profile');
    return response.data;
  },
  changePassword: async (data) => {
    const response = await api.post('/api/Users/change-password', data);
    return response.data;
  }
};

export default userService;
