import React, { useEffect, useState } from "react";
import { Box, Button, CircularProgress, TextField } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { getUser, logout } from "../../State/Auth/Action";
import axios from "axios";
import { API_BASE_URL } from "../../config/apiConfig";

const ProfilePage = () => {
  const dispatch = useDispatch();
  const { user, isLoading, error } = useSelector((state) => state.auth);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    password: "",
  });

  // Lấy thông tin user khi load trang
  useEffect(() => {
    const jwt = localStorage.getItem("jwt");
    if (jwt) dispatch(getUser(jwt));
  }, [dispatch]);

  // Gán dữ liệu user từ Redux store vào form
  useEffect(() => {
    if (user) {
      setForm({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
        mobile: user.mobile || "",
        password: user.password || "",
      });
    }
  }, [user]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = async () => {
  const jwt = localStorage.getItem("jwt");
  try {
    await axios.post(`${API_BASE_URL}/auth/update-profile`, form, {
      headers: { Authorization: `Bearer ${jwt}` },
    });
    setEditMode(false);
    dispatch(getUser(jwt)); // Cập nhật lại thông tin người dùng
  } catch (err) {
    console.error(err.response?.data || err.message);
  }
};


  const handleLogout = () => {
    dispatch(logout());
    window.location.href = "/login";
  };

  if (isLoading)
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <CircularProgress />
      </div>
    );

  if (error)
    return (
      <div className="text-center text-red-600 mt-10">
        Lỗi: {error}. Vui lòng đăng nhập lại.
      </div>
    );

  if (!user)
    return (
      <div className="text-center text-gray-500 mt-10">
        Không có dữ liệu người dùng.
      </div>
    );

  return (
    <Box className="max-w-3xl mx-auto mt-10 bg-white shadow-lg rounded-2xl p-8">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">
        Hồ sơ cá nhân
      </h2>

      <div className="grid grid-cols-2 gap-4 text-gray-700">
        <TextField
          label="Họ"
          name="firstName"
          value={form.firstName}
          disabled={!editMode}
          onChange={handleChange}
        />

        <TextField
          label="Tên"
          name="lastName"
          value={form.lastName}
          disabled={!editMode}
          onChange={handleChange}
        />

        <TextField
          label="Email"
          name="email"
          value={form.email}
          disabled={!editMode}
          onChange={handleChange}
        />

        <TextField
          label="Số điện thoại"
          name="mobile"
          value={form.mobile}
          disabled={!editMode}
          onChange={handleChange}
        />

        <TextField
          label="Mật khẩu"
          name="password"
          type="password"
          value={form.password}
          disabled={!editMode}
          onChange={handleChange}
        />
      </div>

      <div className="flex gap-3 mt-8">
        {editMode ? (
          <>
            <Button variant="contained" color="primary" onClick={handleSave}>
              Lưu thay đổi
            </Button>
            <Button
              variant="outlined"
              color="secondary"
              onClick={() => setEditMode(false)}
            >
              Hủy
            </Button>
          </>
        ) : (
          <Button variant="contained" onClick={() => setEditMode(true)}>
            Chỉnh sửa hồ sơ
          </Button>
        )}

        <Button variant="outlined" color="error" onClick={handleLogout}>
          Đăng xuất
        </Button>
      </div>
    </Box>
  );
};

export default ProfilePage;
