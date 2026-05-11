import axios from 'axios';

const verifyAdmin = async () => {
  const url = 'https://alkhairplatform.runasp.net/api/Auth/verify-otp';
  const payload = {
    Email: "admin@test.com",
    OtpCode: "123456" // Common test OTP
  };

  try {
    console.log('Attempting to verify OTP for admin account...');
    const response = await axios.post(url, payload);
    console.log('Verification Success:', response.data);
  } catch (error) {
    console.error('Verification Failed:', error.response?.data || error.message);
  }
};

verifyAdmin();
