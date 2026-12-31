
import React from "react";

import {
  Navigate,
  Outlet
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";

const RoleRoute = ({ allowedRoles }) => {

  const {
    user,
    loading,
    isAuthenticated
  } = useAuth();

  // Wait for authentication
  if (loading) {
    return (
      <div className="loader-container">
        <div className="loader"></div>
        <p>Loading...</p>
      </div>
    );
  }

  // Check Login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Check User Role
  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;

};

export default RoleRoute;
