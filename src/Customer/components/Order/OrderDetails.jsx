import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Box,
  Grid,
  Paper,
  Typography,
  Divider,
  Stack,
  CircularProgress,
  Chip,
} from "@mui/material";
import AddressCard from "../AddressCard/AddressCard";
import { getOrdersByUser } from "../../../State/Order/Action";
import OrderTracker from "../Order/OrderTraker";

const OrderDetails = () => {
  const { orderId } = useParams();
  const dispatch = useDispatch();
  const { order, loading } = useSelector((store) => store);
  const orders = order?.orders || [];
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


  useEffect(() => {
    dispatch(getOrdersByUser());
    const interval = setInterval(() => {
    dispatch(getOrdersByUser());
  }, 5000);

  return () => clearInterval(interval);
  }, [dispatch]);

  if (loading) {
    return (
      <Stack alignItems="center" justifyContent="center" sx={{ mt: 10 }}>
        <CircularProgress sx={{ color: "#c1a35e" }} />
        <Typography sx={{ mt: 2, color: "#777" }}>
          Đang tải chi tiết đơn hàng...
        </Typography>
      </Stack>
    );
  }

  // ✅ Sửa đoạn này để khớp cả id và orderId
  const selectedOrder = orders.find(
    (ord) => String(ord.id) === orderId || String(ord.orderId) === orderId
  );

  if (!selectedOrder) {
    return (
      <Box sx={{ p: 5, textAlign: "center", color: "#777" }}>
        <Typography variant="h6">❌ Không tìm thấy đơn hàng này.</Typography>
        <Typography variant="body2" sx={{ mt: 1 }}>
          Hãy quay lại trang danh sách để chọn lại đơn hàng.
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        px: { xs: 2, lg: 20 },
        py: 6,
        backgroundColor: "#faf9f6",
        minHeight: "100vh",
      }}
    >
      <Typography
        variant="h5"
        sx={{ mb: 4, fontWeight: 600, color: "#c1a35e" }}
      >
        🧾 Chi tiết đơn hàng #{selectedOrder.id || selectedOrder.orderId}
      </Typography>

      {/* Stepper trạng thái */}
    <Box sx={{ mb: 4 }}>
      <OrderTracker orderId={selectedOrder.id || selectedOrder.orderId} />
    </Box>


      {/* Thông tin đơn hàng */}
      <Paper
        sx={{
          p: 4,
          borderRadius: 4,
          backgroundColor: "white",
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
        }}
      >
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ mb: 2 }}
        >
          <Typography variant="body1">
            ⏰ Ngày đặt:{" "}
            {selectedOrder.createdAt
              ? new Date(selectedOrder.createdAt).toLocaleString("vi-VN")
              : "Không xác định"}
          </Typography>
        </Stack>

        <Divider sx={{ mb: 3 }} />

        {/* Danh sách sản phẩm */}
        {selectedOrder.orderItems?.map((item, index) => (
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
                    src={item.product?.imageUrl}
                    alt={item.product?.title}
                    className="w-[6rem] h-[6rem] object-cover rounded-md"
                  />
                  <Box sx={{ ml: 3 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      {item.product?.title}
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.6 }}>
                      Màu: {item.color} — Size: {item.size}
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.7, mt: 0.5 }}>
                      Người bán: {item.product?.brand}
                    </Typography>

                    <Typography
                      variant="subtitle1"
                      sx={{
                        mt: 1,
                        color: "#c1a35e",
                        fontWeight: "bold",
                      }}
                    >
                      ₫ {item.price.toLocaleString("vi-VN")}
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
                  <AddressCard address={selectedOrder.shippingAddress} />
                </Paper>
              </Grid>
            </Grid>

            {/* Divider + Thông tin trạng thái đơn */}
            <Divider sx={{ my: 2 }} />
            <Stack
              direction={{ xs: "column", sm: "row" }}
              justifyContent="space-between"
              alignItems={{ xs: "flex-start", sm: "center" }}
              spacing={1}
            >
              <Typography variant="subtitle2" sx={{ color: "#555" }}>
                🪪 Trạng thái:{" "}
                <b style={{ color: "#00796b" }}>
                  {renderStatusChip(selectedOrder.orderStatus || "Không rõ")}
                </b>
              </Typography>
              <Typography variant="subtitle2" sx={{ color: "#555" }}>
                🧮 Số lượng sản phẩm:{" "}
                <b style={{ color: "#b8860b" }}>{item.quantity}</b>
              </Typography>
              <Typography
                variant="subtitle1"
                sx={{ fontWeight: 700, color: "#c1a35e" }}
              >
                Tổng tiền: ₫ {selectedOrder.totalPrice?.toLocaleString("vi-VN")}
              </Typography>
            </Stack>
          </React.Fragment>
        ))}
      </Paper>
    </Box>
  );
};

export default OrderDetails;
