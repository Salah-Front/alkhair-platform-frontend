import axios from 'axios';

const registerSuperAdmin = async () => {
  const url = 'https://alkhairplatform.runasp.net/api/Auth/register';
  const payload = {
    FullName: "Super Admin",
    Email: "superadmin@test.com",
    Password: "Admin@123",
    PhoneNumber: "01000000001",
    Role: 0 // Admin
  };

  try {
    const resp = await axios.post(url, payload);
    console.log('Reg Success:', resp.data);
  } catch (err) {
    console.error('Reg Failed:', err.response?.data || err.message);
  }
};

registerSuperAdmin();
