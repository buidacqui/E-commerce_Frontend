import React from "react";
import { Navigate } from "react-router-dom";
import { getUserRole, getToken } from "../../Utils/Auth";
import { useSelector } from "react-redux";

const ProtectedRoute = ({ children, requiredRole }) => {
  const token = getToken();
  const role = getUserRole();
  const { user } = useSelector((state) => state.auth);

  if (user.role !== "ADMIN") {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
