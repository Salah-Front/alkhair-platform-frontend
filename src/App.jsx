import { RouterProvider } from 'react-router-dom';
import { routes } from './routes/routes';
import { AuthProvider } from './context/AuthContext';
import { Toaster } from 'react-hot-toast';
import { GoogleOAuthProvider } from '@react-oauth/google';

function App() {
  const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID || 'YOUR_GOOGLE_CLIENT_ID';

  return (
    <GoogleOAuthProvider clientId={googleClientId}>
      <AuthProvider>
        <Toaster position="top-center" />
        <RouterProvider router={routes} />
      </AuthProvider>
    </GoogleOAuthProvider>
  );
}

export default App;
