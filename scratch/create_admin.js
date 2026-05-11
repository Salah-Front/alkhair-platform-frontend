import axios from 'axios';

const registerAdmin = async () => {
  const url = 'https://alkhairplatform.runasp.net/api/Auth/register';
  const payload = {
    FullName: "System Administrator",
    Email: "admin@test.com",
    Password: "Admin@123",
    PhoneNumber: "01000000000",
    Role: 0 // Admin
  };

  try {
    console.log('Attempting to register admin account...');
    const response = await axios.post(url, payload);
    console.log('Registration Success:', response.data);
  } catch (error) {
    console.error('Registration Failed:', error.response?.data || error.message);
  }
};

registerAdmin();
