// src/Routes/AdminRouters.jsx
import React from "react";
import { Routes, Route, Navigate  } from "react-router-dom";
import Admin from "../Admin/Admin";
import { getUserRole } from "../../src/Utils/Auth";

const AdminRouters = () => {
  const role = getUserRole();

  // ✅ Nếu không phải admin → đá về trang chủ
  if (role !== "ADMIN") {
    return <Navigate to="/" replace />;
  }
  return (
    <Routes>
      <Route path="/*" element={<Admin />} />
    </Routes>
  );
};

export default AdminRouters;
