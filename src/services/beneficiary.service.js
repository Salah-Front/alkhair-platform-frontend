import api from './api';

const beneficiaryService = {
  applySupport: async (data) => {
    const response = await api.post('/api/Beneficiary/apply-support', data);
    return response.data;
  },
  getRequestStatus: async () => {
    const response = await api.get('/api/Beneficiary/request-status');
    return response.data;
  },
  getThanksMessage: async () => {
    const response = await api.get('/api/Beneficiary/thanks-message');
    return response.data;
  }
};

export default beneficiaryService;
