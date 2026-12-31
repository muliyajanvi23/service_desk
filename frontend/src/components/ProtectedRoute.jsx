
import React from "react";

import {
  Navigate,
  Outlet
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";

const ProtectedRoute = () => {

  const {
    isAuthenticated,
    loading
  } = useAuth();

  // Wait until authentication check completes
  if (loading) {
    return (
      <div className="loader-container">
        <div className="loader"></div>
        <p>Loading...</p>
      </div>
    );
  }

  // If user is not logged in
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // If user is logged in
  return <Outlet />;

};

export default ProtectedRoute;
