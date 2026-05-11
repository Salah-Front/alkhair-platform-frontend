import axios from 'axios';

const loginAdminPascal = async () => {
  try {
    const resp = await axios.post('https://alkhairplatform.runasp.net/api/Auth/login', {
      Email: "admin@test.com",
      Password: "Admin@123"
    });
    console.log('Login Success:', resp.data);
  } catch (err) {
    console.error('Login Failed:', err.response?.data || err.message);
  }
};

loginAdminPascal();
