import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Alert,
  Box,
  Grid,
  Slide,
  Fade,
  Paper,
  Typography,
  Divider,
  Stack,
  Chip,
} from "@mui/material";
import { CheckCircle } from "@mui/icons-material";
import AddressCard from "../AddressCard/AddressCard";
import { getOrdersByUser } from "../../../State/Order/Action";
import { useNavigate, useLocation } from "react-router-dom";

// 🌟 Toast thông báo thành công
const PaymentSuccessToast = ({ visible }) => {
  const [show, setShow] = useState(visible);

  useEffect(() => {
    if (visible) {
      setShow(true);
      const timer = setTimeout(() => setShow(false), 3500);
      return () => clearTimeout(timer);
    }
  }, [visible]);

  if (!show) return null;

  return (
    <Fade in={show} timeout={600}>
      <Slide direction="down" in={show} mountOnEnter unmountOnExit>
        <Box
          sx={{
            position: "fixed",
            top: 20,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 1300,
          }}
        >
          <Alert
            icon={<CheckCircle sx={{ fontSize: 28, color: "white" }} />}
            variant="filled"
            severity="success"
            sx={{
              background: "linear-gradient(90deg, #43cea2 0%, #185a9d 100%)",
              color: "white",
              fontWeight: 600,
              borderRadius: 3,
              px: 3,
              py: 1.5,
              boxShadow: "0 6px 20px rgba(0,0,0,0.25)",
            }}
          >
            🎉 Đơn hàng của bạn đã được đặt thành công!
          </Alert>
        </Box>
      </Slide>
    </Fade>
  );
};

const PaymentSuccess = () => {
  const dispatch = useDispatch();
  const { order } = useSelector((store) => store);
  const orders = order.orders || [];
  const navigate = useNavigate();
  const location = useLocation();

  const renderStatusChip = (status) => {
    switch (status) {
      case "CONFIRMED":
        return <Chip label="Đã xác nhận" color="success" variant="outlined" />;
      case "SHIPPED":
        return <Chip label="Đã gửi hàng" color="info" variant="outlined" />;
      case "DELIVERED":
        return <Chip label="Đã giao hàng" color="warning" variant="outlined" />;
      case "PLACED":
        return (
          <Chip label="Đã đặt hàng" color="secondary" variant="outlined" />
        );
      default:
        return <Chip label="Chờ xử lý" color="warning" variant="outlined" />;
    }
  };

  const [showSuccessToast, setShowSuccessToast] = useState(false);

  useEffect(() => {
    // Kiểm tra URL có ?success=true hay không
    const params = new URLSearchParams(location.search);
    if (params.get("success") === "true") {
      setShowSuccessToast(true);

      // Xóa query param để reload không hiển thị lại
      const newUrl = window.location.pathname;
      window.history.replaceState({}, "", newUrl);
    }
  }, [location]);

  useEffect(() => {
    dispatch(getOrdersByUser());
    const interval = setInterval(() => {
        dispatch(getOrdersByUser());
      }, 5000);
    
      return () => clearInterval(interval);
  }, [dispatch]);

  const hasOrders = orders.length > 0;

  const handleOrderClick = (ord) => {
    navigate(`/order/${ord.id}`);
  };

  return (
    <Box
      sx={{
        px: { xs: 2, lg: 20 },
        py: 6,
        backgroundColor: "#faf9f6",
        minHeight: "100vh",
      }}
    >
      {/* 🌟 Thông báo chỉ hiển thị khi thanh toán xong */}
      <PaymentSuccessToast visible={showSuccessToast} />

      <Typography
        variant="h5"
        align="center"
        sx={{
          mb: 5,
          fontWeight: 700,
          color: "#c1a35e",
          fontFamily: "'Poppins', sans-serif",
          position: "relative",
          "&::after": {
            content: '""',
            position: "absolute",
            width: "100px",
            height: "4px",
            background: "linear-gradient(90deg, #c1a35e, #b48b3c, #c1a35e)",
            bottom: -10,
            left: "50%",
            transform: "translateX(-50%)",
            borderRadius: 2,
          },
        }}
      >
        🛍 Danh sách đơn hàng đã thanh toán của bạn
      </Typography>

      {hasOrders ? (
        <Grid container spacing={5}>
          {orders.map((ord) => (
            <Grid item xs={12} key={ord.id}>
              <Paper
                onClick={() => handleOrderClick(ord)}
                sx={{
                  p: 4,
                  borderRadius: 4,
                  backgroundColor: "white",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                  cursor: "pointer",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 6px 24px rgba(0,0,0,0.15)",
                  },
                }}
              >
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  sx={{ mb: 2 }}
                >
                  <Typography variant="subtitle1" fontWeight={600}>
                    🧾 Mã đơn hàng: {ord.orderId || ord.id}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "#666" }}>
                    ⏰ Ngày đặt:{" "}
                    {ord.createdAt
                      ? new Date(ord.createdAt).toLocaleString("vi-VN")
                      : "Chưa xác định"}
                  </Typography>
                </Stack>

                <Divider sx={{ mb: 3 }} />

                {ord.orderItems.map((item, index) => (
                  <React.Fragment key={index}>
                    <Grid
                      container
                      sx={{
                        mb: 3,
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <Grid item xs={12} md={6}>
                        <Box sx={{ display: "flex", alignItems: "center" }}>
                          <img
                            src={item.product.imageUrl}
                            alt={item.product.title}
                            className="w-[6rem] h-[6rem] object-cover rounded-md"
                          />
                          <Box sx={{ ml: 3 }}>
                            <Typography
                              variant="subtitle1"
                              sx={{ fontWeight: 600 }}
                            >
                              {item.product.title}
                            </Typography>
                            <Typography
                              variant="body2"
                              sx={{ opacity: 0.6, fontSize: "0.85rem" }}
                            >
                              Màu: {item.color} — Size: {item.size}
                            </Typography>
                            <Typography
                              variant="body2"
                              sx={{ opacity: 0.7, mt: 0.5 }}
                            >
                              Người bán: {item.product.brand}
                            </Typography>
                            <Typography
                              variant="subtitle1"
                              sx={{
                                mt: 1,
                                color: "#c1a35e",
                                fontWeight: "bold",
                              }}
                            >
                              ₫ {item.price.toLocaleString()}
                            </Typography>
                          </Box>
                        </Box>
                      </Grid>

                      <Grid item xs={12} md={5}>
                        <Paper
                          elevation={1}
                          sx={{
                            p: 3,
                            borderRadius: 2,
                            backgroundColor: "#fafafa",
                            border: "1px solid #eee",
                          }}
                        >
                          <AddressCard address={ord.shippingAddress} />
                        </Paper>
                      </Grid>
                    </Grid>

                    <Divider sx={{ my: 2 }} />

                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <Typography variant="subtitle2" sx={{ color: "#555" }}>
                        🪪 Trạng thái:{" "}
                        <b style={{ color: "#00796b" }}>{renderStatusChip(ord.orderStatus)}</b>
                      </Typography>
                      <Typography variant="subtitle2" sx={{ color: "#555" }}>
                        🧮 Số lượng sản phẩm:{" "}
                        <b style={{ color: "#b8860b" }}>{item.quantity}</b>
                      </Typography>
                      <Typography
                        variant="subtitle1"
                        sx={{ fontWeight: 700, color: "#c1a35e" }}
                      >
                        Tổng tiền: ₫ {ord.totalPrice?.toLocaleString()}
                      </Typography>
                    </Stack>
                  </React.Fragment>
                ))}
              </Paper>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Stack
          alignItems="center"
          justifyContent="center"
          sx={{ mt: 10, color: "#777" }}
        >
          <Typography variant="h6">
            Không có đơn hàng nào được tìm thấy.
          </Typography>
        </Stack>
      )}

      {hasOrders && (
        <Typography
          variant="body2"
          align="center"
          sx={{ color: "#777", mt: 8, fontStyle: "italic" }}
        >
          Cảm ơn bạn đã mua sắm tại cửa hàng của chúng tôi 💛
        </Typography>
      )}
    </Box>
  );
};

export default PaymentSuccess;
