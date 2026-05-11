import api from './api';

const authService = {
  login: async (credentials) => {
    const response = await api.post('/api/Auth/login', {
      Email: credentials.email || credentials.Email,
      Password: credentials.password || credentials.Password
    });
    if (response.data && response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user || response.data));
    }
    return response.data;
  },

  googleLogin: async (credential) => {
    // Send the Google JWT token using the 'idToken' field as expected by the backend
    const response = await api.post('/api/Auth/google-login', { idToken: credential });
    if (response.data && response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user || response.data));
    }
    return response.data;
  },

  appleLogin: async (data) => {
    // Expected structure for when the backend supports Apple Login
    const response = await api.post('/api/Auth/apple-login', data);
    if (response.data && response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user || response.data));
    }
    return response.data;
  },

  register: async (userData) => {
    // Removed 'request' wrapper and aligned with PascalCase DTO naming convention
    const payload = {
      FullName: userData.fullName,
      Email: userData.email,
      Password: userData.password,
      PhoneNumber: userData.phone || userData.phoneNumber,
      Role: userData.role // numeric integer
    };
    const response = await api.post('/api/Auth/register', payload);
    return response.data;
  },

  verifyOtp: async (data) => {
    const response = await api.post('/api/Auth/verify-otp', {
      Email: data.email || data.Email,
      OtpCode: data.otpCode || data.OtpCode
    });
    return response.data;
  },

  forgotPassword: async (email) => {
    const response = await api.post('/api/Auth/forgot-password', { Email: email });
    return response.data;
  },

  resetPassword: async (data) => {
    const response = await api.post('/api/Auth/reset-password', {
      Email: data.email || data.Email,
      Token: data.token || data.Token,
      NewPassword: data.newPassword || data.NewPassword
    });
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },
};

export default authService;
