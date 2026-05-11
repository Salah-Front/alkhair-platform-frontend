import axios from 'axios';

const testCamelLogin = async () => {
  try {
    const resp = await axios.post('https://alkhairplatform.runasp.net/api/Auth/login', {
      email: "user@test.com",
      password: "User@123"
    });
    console.log('Login Success:', resp.data);
  } catch (err) {
    console.error('Login Failed:', err.response?.data || err.message);
  }
};

testCamelLogin();
