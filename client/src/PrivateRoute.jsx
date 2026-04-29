import React from "react";
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("token");

// without replace keyword User can press back button → go to dashboard again

  if (!token) {
    return <Navigate to="/" replace  />;    
  }

  return children;
};

export default PrivateRoute;