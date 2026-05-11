import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ allowedRoles }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div></div>;
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If specific roles are required and user's role isn't among them
  // Assuming role property is available, adjust if backend sends something else
  const userRole = user.role || user.Role;
  if (allowedRoles && userRole && !allowedRoles.includes(userRole.toLowerCase())) {
    // Redirect to home if role mismatch
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
