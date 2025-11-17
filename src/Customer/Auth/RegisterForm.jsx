import React, { useEffect } from "react";
import { Grid, TextField, Button, Box, Typography, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { register, getUser } from "../../State/Auth/Action";
import { useSelector, useDispatch } from "react-redux";
import { Snackbar, Alert } from "@mui/material";
import { useState } from "react";

const RegisterForm = ({ onNotify, setAuthMode }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const jwt = localStorage.getItem("jwt");
  const auth = useSelector((store) => store.auth);
  const [error, setError] = useState("");
  const [openSnackbar, setOpenSnackbar] = useState(false);

  

  useEffect(() => {

    if (auth.error) {
        setError(auth.error);
        setOpenSnackbar(true);
      }

      if (auth.jwt) {
      onNotify("🎉 Bạn đã đăng ký thành công! Chào mừng bạn gia nhập Q-Boutique 💜", "success");
    }
  }, [jwt, auth.jwt, dispatch, auth.error]);

  
  const handleSubmit = (event) => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const email = data.get("email");
    const password = data.get("password");
    const firstName = data.get("firstName");
    const lastName = data.get("lastName");
    const mobile = data.get("mobile") || "";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const userData = {
    firstName,
    lastName,
    email,
    password,
    mobile,
    role: "ROLE_USER"
  };

    if (!emailRegex.test(email)) {
      const cleanEmail = email.trim().replace(/\s+/g, "");
      setError(
        `Vui lòng nhập địa chỉ Email hợp lệ ( ${cleanEmail} không hợp lệ)`
      );
      setOpenSnackbar(true);
      return;
    }

    dispatch(register(userData));
    console.log("userData", userData);
  };

   const handleCloseSnackbar = (event, reason) => {
    if (reason === "clickaway") return;
    setOpenSnackbar(false);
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
          Đăng ký tài khoản
        </Typography>

        <Typography
          align="center"
          sx={{ mb: 4, color: "#666", fontSize: "0.9rem" }}
        >
          Tạo tài khoản để mua sắm cùng Q-Boutique ✨
        </Typography>
    <>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                id="firstName"
                name="firstName"
                label="Họ"
                fullWidth
                variant="outlined"
                InputProps={{ style: { borderRadius: 12 } }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                id="lastName"
                name="lastName"
                label="Tên"
                fullWidth
                variant="outlined"
                InputProps={{ style: { borderRadius: 12 } }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                required
                id="email"
                name="email"
                label="Email"
                fullWidth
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
                fullWidth
                type="password"
                variant="outlined"
                InputProps={{ style: { borderRadius: 12 } }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                required
                id="mobile"
                name="mobile"
                label="Số điện thoại"
                fullWidth
                variant="outlined"
                InputProps={{ style: { borderRadius: 12 } }}
              />
            </Grid>
            <Grid item xs={12}>
              <Button
                sx={{
                  mt: 2,
                  borderRadius: "12px",
                  background: "linear-gradient(90deg, #c1a35e, #7E46E4)",
                  textTransform: "none",
                  fontSize: "1rem",
                  fontWeight: 600,
                  py: 1.2,
                  ":hover": {
                    background: "linear-gradient(90deg, #7E46E4, #c1a35e)",
                  },
                }}
                type="submit"
                variant="contained"
                size="large"
                fullWidth
              >
                Đăng ký ngay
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
    </>       
        <Box sx={{ textAlign: "center", mt: 3 }}>
          <Typography>
            Bạn đã có tài khoản?{" "}
            <Button
              sx={{
                color: "#c1a35e",
                fontWeight: 600,
                textTransform: "none",
                fontSize: "0.95rem",
              }}
            onClick={() => setAuthMode("login")}
              size="small"
            >
              Đăng nhập
            </Button>
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};

export default RegisterForm;
