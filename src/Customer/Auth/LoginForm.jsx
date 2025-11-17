import React from "react";
import { Grid, TextField, Button, Typography, Box, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login } from "../../State/Auth/Action";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import { Snackbar, Alert } from "@mui/material";
import { useState } from "react";
import { clearAuthError } from "../../State/Auth/Action";
import {getUserRole } from "../../Utils/Auth";
const LoginForm = ({ onNotify, setAuthMode }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [openSnackbar, setOpenSnackbar] = useState(false);

  const { jwt, isLoading } = useSelector((state) => state.auth);
  const auth = useSelector((store) => store.auth);
  const handleSubmit = (event) => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const email = data.get("email");
    const userData = {
      email,
      password: data.get("password"),
    };
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (!emailRegex.test(email)) {
      const cleanEmail = email.trim().replace(/\s+/g, "");
      setError(
        `Vui lòng nhập địa chỉ Email hợp lệ ( ${cleanEmail} không hợp lệ)`
      );
      setOpenSnackbar(true);
      return;
    }
    dispatch(login(userData, navigate));
  };




  useEffect(() => {
    if (auth.error && !openSnackbar) {
      setError(auth.error); // Lấy thông báo lỗi từ backend (ví dụ "Sai mật khẩu")
      setOpenSnackbar(true); // Hiện Snackbar
    }

    if (auth.jwt) {
      dispatch(clearAuthError()); // ✅ Clear error sau khi login thành công
      onNotify("🎉 Đăng nhập thành công! Chào mừng bạn quay lại 💜", "success");

      // 🔹 Giải mã JWT lấy role
      const role = getUserRole();
    // ✅ Tự động chuyển trang sau khi login
    if (role === "ADMIN") {
      navigate("/admin");
    } else {
      navigate("/"); // hoặc "/home" tùy app bạn
    }
    }
  }, [auth.error, auth.jwt, dispatch]);
  

  const handleCloseSnackbar = (event, reason) => {
    if (reason === "clickaway") return;
    setOpenSnackbar(false);
    dispatch(clearAuthError()); // ✅ Xóa lỗi khỏi Redux để không hiện lại
  };
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "0vh",
        background: "transparent", // ✅ KHÔNG có nền
      }}
    >
      <Paper
        elevation={10}
        sx={{
          padding: "3rem 2.5rem",
          borderRadius: "1.5rem",
          maxWidth: 620,
          width: "100%",
          bgcolor: "rgba(255, 255, 255, 0.9)",
          boxShadow: "0px 8px 32px rgba(0,0,0,0.2)",
        }}
      >
        <Typography
          variant="h4"
          align="center"
          gutterBottom
          sx={{
            fontWeight: 600,
            color: "#c1a35e",
            fontFamily: "Poppins, sans-serif",
          }}
        >
          Đăng nhập
        </Typography>

        <Typography
          align="center"
          sx={{
            mb: 4,
            color: "#666",
            fontSize: "0.9rem",
            fontFamily: "Poppins, sans-serif",
          }}
        >
          Chào mừng bạn trở lại với Q-Boutique ✨
        </Typography>

        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                required
                id="email"
                name="email"
                label="Email"
                fullWidth
                autoComplete="email"
                variant="outlined"
                InputProps={{ style: { borderRadius: 12 } }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                required
                id="password"
                name="password"
                label="Mật khẩu"
                type="password"
                fullWidth
                autoComplete="current-password"
                variant="outlined"
                InputProps={{ style: { borderRadius: 12 } }}
              />
            </Grid>

            <Grid item xs={12}>
              <Button
                sx={{
                  mt: 2,
                  borderRadius: "12px",
                  background: "linear-gradient(90deg, #9155FD, #c1a35e)",
                  textTransform: "none",
                  fontSize: "1rem",
                  fontWeight: 600,
                  py: 1.2,
                  width: "100%",
                  ":hover": {
                    background: "linear-gradient(90deg, #c1a35e, #9155FD)",
                  },
                }}
                type="submit"
                variant="contained"
                size="large"
              >
                Đăng nhập
              </Button>
            </Grid>
          </Grid>
        </form>
        <Snackbar
          open={openSnackbar}
          autoHideDuration={3000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert
            onClose={handleCloseSnackbar}
            severity="warning"
            variant="filled"
            sx={{ width: "500%", fontSize: "15px" }}
          >
            {error}
          </Alert>
        </Snackbar>
        <Box
          sx={{
            textAlign: "center",
            mt: 3,
            fontSize: "0.9rem",
            color: "#444",
          }}
        >
          <Typography>
            Bạn chưa có tài khoản?{" "}
            <Button
              sx={{
                color: "#c1a35e",
                fontWeight: 600,
                textTransform: "none",
                fontSize: "0.95rem",
              }}
              onClick={() => setAuthMode("register")}
            >
              Đăng ký
            </Button>
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};

export default LoginForm;
