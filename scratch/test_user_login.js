import axios from 'axios';

const testUserLogin = async () => {
  try {
    const resp = await axios.post('https://alkhairplatform.runasp.net/api/Auth/login', {
      Email: "user@test.com",
      Password: "User@123"
    });
    console.log('User Login Success:', resp.data);
  } catch (err) {
    console.error('User Login Failed:', err.response?.data || err.message);
  }
};

testUserLogin();
