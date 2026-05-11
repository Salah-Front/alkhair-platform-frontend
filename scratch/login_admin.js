import axios from 'axios';

const loginAdmin = async () => {
  const url = 'https://alkhairplatform.runasp.net/api/Auth/login';
  const payload = {
    Email: "admin@test.com",
    Password: "Admin@123"
  };

  try {
    console.log('Attempting to login with admin account...');
    const response = await axios.post(url, payload);
    console.log('Login Success:', response.data);
  } catch (error) {
    console.error('Login Failed:', error.response?.data || error.message);
  }
};

loginAdmin();
