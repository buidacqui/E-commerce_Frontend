import React, { useEffect, useState } from "react";
import {
  Button,
  Grid,
  Box,
  TextField,
  Typography,
  CircularProgress,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { createOrder } from "../../../State/Order/Action";
import { getUser } from "../../../State/Auth/Action";
import { getUserAddress } from "../../../State/Address/Action";
import axios from "axios";
import { API_BASE_URL } from "../../../config/apiConfig";

const DeliveryAddressForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, isLoading } = useSelector((state) => state.auth);
  const { address: savedAddress } = useSelector((state) => state.address);

  const [editMode, setEditMode] = useState(false);
  const [userForm, setUserForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
  });

  const [addressForm, setAddressForm] = useState({
    firstName: "",
    lastName: "",
    streetAddress: "",
    city: "",
    state: "",
  });

  useEffect(() => {
    const jwt = localStorage.getItem("jwt");
    if (jwt) {
      dispatch(getUser(jwt));
    }
  }, [dispatch]);

  useEffect(() => {
    if (user?.id) {
      dispatch(getUserAddress(user.id));
      setUserForm({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
        mobile: user.mobile || "",
      });
    }
  }, [user, dispatch]);

  useEffect(() => {
    if (savedAddress?.length > 0) {
      const a = savedAddress[savedAddress.length - 1];
      setAddressForm({
        firstName: a.firstName || "",
        lastName: a.lastName || "",
        streetAddress: a.streetAddress || "",
        city: a.city || "",
        state: a.state || "",
      });
    }
  }, [savedAddress]);

  const handleUserChange = (e) =>
    setUserForm({ ...userForm, [e.target.name]: e.target.value });

  const handleAddressChange = (e) =>
    setAddressForm({ ...addressForm, [e.target.name]: e.target.value });

  const handleSaveProfile = async () => {
    const jwt = localStorage.getItem("jwt");
    try {
      await axios.post(`${API_BASE_URL}/auth/update-profile`, userForm, {
        headers: { Authorization: `Bearer ${jwt}` },
      });
      setEditMode(false);
      dispatch(getUser(jwt));
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  const handleSubmitAddress = (e) => {
    e.preventDefault();
    if (
      !addressForm.firstName ||
      !addressForm.lastName ||
      !addressForm.streetAddress ||
      !addressForm.city ||
      !addressForm.state
    ) {
      alert("Vui lòng điền đầy đủ thông tin địa chỉ trước khi tiếp tục!");
      return;
    }

    const orderData = { address: addressForm, navigate };
    dispatch(createOrder(orderData));
  };

  if (isLoading)
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <CircularProgress />
      </div>
    );

  return (
    <Box sx={{ px: { xs: 2, md: 10 }, py: 6, backgroundColor: "#faf9f6" }}>
      <Typography
        variant="h4"
        sx={{
          textAlign: "center",
          fontWeight: "bold",
          mb: 4,
          color: "#c1a35e",
          textTransform: "uppercase",
          letterSpacing: 2,
        }}
      >
        Thông Tin Giao Hàng
      </Typography>

      <Grid container spacing={4}>
        {/* LEFT SECTION: USER INFO */}
        <Grid
          item
          xs={12}
          lg={5}
          sx={{
            border: "1px solid #e5e5e5",
            borderRadius: 3,
            backgroundColor: "white",
            boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
            height: "auto",
            padding: 4,
          }}
        >
          <Typography
            variant="h5"
            align="center"
            sx={{
              mb: 5,
              fontWeight: 700,
              color: "#c1a35e",
              position: "relative",
              fontFamily: "'Poppins', sans-serif",
              "&::after": {
                content: '""',
                position: "absolute",
                width: "80px",
                height: "4px",
                borderRadius: "2px",
                background: "linear-gradient(90deg, #c1a35e, #6366f1)",
                bottom: -10,
                left: "50%",
                transform: "translateX(-50%)",
              },
            }}
          >
            Liên Hệ
          </Typography>

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Họ"
                name="firstName"
                value={userForm.firstName}
                disabled={!editMode}
                onChange={handleUserChange}
                fullWidth
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Tên"
                name="lastName"
                value={userForm.lastName}
                disabled={!editMode}
                onChange={handleUserChange}
                fullWidth
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Email"
                name="email"
                value={userForm.email}
                disabled={!editMode}
                onChange={handleUserChange}
                fullWidth
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Số điện thoại"
                name="mobile"
                value={userForm.mobile}
                disabled={!editMode}
                onChange={handleUserChange}
                fullWidth
              />
            </Grid>
          </Grid>

          <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
            {editMode ? (
              <>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleSaveProfile}
                >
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
              <Button
                variant="contained"
                sx={{ bgcolor: "#c1a35e", "&:hover": { bgcolor: "#b08e4a" } }}
                onClick={() => setEditMode(true)}
              >
                Chỉnh sửa hồ sơ
              </Button>
            )}
          </Box>
        </Grid>

        {/* RIGHT SECTION: ADDRESS FORM */}
        <Grid item xs={12} lg={7}>
          <Box
            className="border rounded-s-md shadow-md p-5"
            sx={{
              border: "1px solid #e5e5e5",
              borderRadius: 3,
              backgroundColor: "white",
              boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
            }}
          >
            <Typography
              variant="h5"
              align="center"
              sx={{
                mb: 5,
                fontWeight: 700,
                color: "#c1a35e",
                position: "relative",
                fontFamily: "'Poppins', sans-serif",
                "&::after": {
                  content: '""',
                  position: "absolute",
                  width: "80px",
                  height: "4px",
                  borderRadius: "2px",
                  background: "linear-gradient(90deg, #c1a35e, #6366f1)",
                  bottom: -10,
                  left: "50%",
                  transform: "translateX(-50%)",
                },
              }}
            >
              Địa chỉ
            </Typography>
            <form onSubmit={handleSubmitAddress}>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    required
                    name="firstName"
                    label="Họ"
                    fullWidth
                    variant="outlined"
                    value={addressForm.firstName}
                    onChange={handleAddressChange}
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    required
                    name="lastName"
                    label="Tên"
                    fullWidth
                    variant="outlined"
                    value={addressForm.lastName}
                    onChange={handleAddressChange}
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    required
                    name="streetAddress"
                    label="Địa chỉ"
                    fullWidth
                    multiline
                    rows={3}
                    value={addressForm.streetAddress}
                    onChange={handleAddressChange}
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    required
                    name="city"
                    label="Thành phố"
                    fullWidth
                    value={addressForm.city}
                    onChange={handleAddressChange}
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    required
                    name="state"
                    label="Tỉnh / Khu vực"
                    fullWidth
                    value={addressForm.state}
                    onChange={handleAddressChange}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Button
                    fullWidth
                    type="submit"
                    sx={{
                      mt: 3,
                      bgcolor: "#c1a35e",
                      "&:hover": { bgcolor: "#b08e4a" },
                      color: "white",
                      fontWeight: "bold",
                      py: 1.3,
                      borderRadius: 2,
                      letterSpacing: 1,
                    }}
                    size="large"
                    variant="contained"
                  >
                    Xác Nhận Giao Hàng
                  </Button>
                </Grid>
              </Grid>
            </form>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default DeliveryAddressForm;
