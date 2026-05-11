import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout/MainLayout';
import Layout from '../components/Layout/Layout';
import Home from '../pages/Home/Home';
import Login from '../pages/Login/Login';
import ProtectedRoute from '../components/ProtectedRoute';

// User Pages
import UserHome from '../pages/User/UserHome';
import Volunteer from '../pages/User/Volunteer';
import Donor from '../pages/User/Donor';
import UserHistory from '../pages/User/UserHistory';


// Admin Pages
import AdminHome from '../pages/Admin/AdminHome';
import UserManagement from '../pages/Admin/UserManagement';
import CreateOrganization from '../pages/Admin/CreateOrganization';
import ViewRequests from '../pages/Admin/ViewRequests';
import UserReports from '../pages/Admin/UserReports';
import TransactionHistory from '../pages/Admin/TransactionHistory';

// Beneficiary Pages
import BeneficiaryHome from '../pages/Beneficiary/BeneficiaryHome';
import BeneficiaryHistory from '../pages/Beneficiary/BeneficiaryHistory';

export const routes = createBrowserRouter([
  // Public Routes (No Sidebar)
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
    ],
  },
  {
    path: '/login',
    element: <Login />, // Login is its own full-page component
  },

  // Authenticated Routes (With Sidebar)
  {
    path: '/',
    element: <ProtectedRoute />,
    children: [
      {
        path: '/',
        element: <MainLayout />,
        children: [
          // User Section
          { path: 'user', element: <UserHome /> },
          { path: 'user/volunteer', element: <Volunteer /> },
          { path: 'user/donor', element: <Donor /> },
          { path: 'user/history', element: <UserHistory /> },


          // Admin Section
          { path: 'admin', element: <AdminHome /> },
          { path: 'admin/users', element: <UserManagement /> },
          { path: 'admin/create-org', element: <CreateOrganization /> },
          { path: 'admin/requests', element: <ViewRequests /> },
          { path: 'admin/reports', element: <UserReports /> },
          { path: 'admin/transactions', element: <TransactionHistory /> },

          // Beneficiary Section
          { path: 'beneficiary', element: <BeneficiaryHome /> },
          { path: 'beneficiary/history', element: <BeneficiaryHistory /> },
        ],
      },
    ],
  },
]);
