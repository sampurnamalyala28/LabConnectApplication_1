import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const PrivateRoute = ({ allowedRoles }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return <div className="loader" style={{ margin: '100px auto' }}></div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // If component enforces specific roles, verify it
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />; // fallback to main dashboard if unauthorized
  }

  return <Outlet />;
};

export default PrivateRoute;
