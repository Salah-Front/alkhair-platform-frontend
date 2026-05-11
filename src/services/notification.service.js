import api from './api';

const notificationService = {
  getMyNotifications: async () => {
    const response = await api.get('/api/Notification/my-notifications');
    return response.data;
  }
};

export default notificationService;
