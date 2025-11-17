// src/utils/auth.js
import { jwtDecode } from "jwt-decode";

/** Lưu JWT vào localStorage */
export const saveAuth = (token) => {
  localStorage.setItem("jwt", token);
};

/** Lấy JWT */
export const getToken = () => localStorage.getItem("jwt");

/** Giải mã JWT */
export const decodeToken = () => {
  const token = getToken();
  if (!token) return null;
  try {
    return jwtDecode(token);
  } catch (err) {
    console.error("❌ Decode JWT failed:", err);
    return null;
  }
};

/** Lấy quyền người dùng (ADMIN / USER) */
export const getUserRole = () => {
  const decoded = decodeToken();
  if (!decoded) return null;

  const authorities = decoded.authorities || "";
  if (authorities.includes("ROLE_ADMIN")) return "ADMIN";
  if (authorities.includes("ROLE_USER")) return "USER";

  return null;
};

/** Đăng xuất người dùng */
export const logout = () => {
  localStorage.removeItem("jwt");
  window.location.href = "/login";
};
