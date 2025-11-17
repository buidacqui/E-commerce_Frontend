import React, { useEffect } from "react";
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
import { useNavigate } from "react-router-dom";
import AddressCard from "../AddressCard/AddressCard";
import { getOrdersByUser } from "../../../State/Order/Action";

const Order = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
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

  const hasOrders = orders.length > 0;

  // ✅ Hàm điều hướng khi click vào đơn hàng
  const handleViewDetail = (orderId) => {
    navigate(`/order/${orderId}`);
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
            background:
              "linear-gradient(90deg, #c1a35e, #b48b3c, #c1a35e)",
            bottom: -10,
            left: "50%",
            transform: "translateX(-50%)",
            borderRadius: 2,
          },
        }}
      >
        🛍 Danh sách đơn hàng của bạn
      </Typography>

      {loading ? (
        <Stack alignItems="center" justifyContent="center" sx={{ mt: 10 }}>
          <CircularProgress sx={{ color: "#c1a35e" }} />
          <Typography sx={{ mt: 2, color: "#777" }}>
            Đang tải đơn hàng...
          </Typography>
        </Stack>
      ) : hasOrders ? (
        <Grid container spacing={5}>
          {orders.map((ord) => {
            // ✅ Tính tổng số lượng sản phẩm trong đơn hàng
            const totalItems = ord.orderItems?.reduce(
              (sum, item) => sum + (item.quantity || 0),
              0
            );

            return (
              <Grid item xs={12} key={ord.id}>
                <Paper
                  onClick={() => handleViewDetail(ord.id || ord.orderId)}
                  sx={{
                    p: 4,
                    borderRadius: 4,
                    backgroundColor: "white",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                    cursor: "pointer",
                    transition: "0.3s",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      boxShadow: "0 6px 25px rgba(0,0,0,0.12)",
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
                        ? new Date(ord.createdAt).toLocaleString("vi-VN", {
                            dateStyle: "short",
                            timeStyle: "short",
                          })
                        : "Chưa xác định"}
                    </Typography>
                  </Stack>

                  <Divider sx={{ mb: 3 }} />

                  {ord.orderItems?.length > 0 && (
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <img
                        src={ord.orderItems[0].product?.imageUrl}
                        alt={ord.orderItems[0].product?.title}
                        style={{
                          width: "6rem",
                          height: "6rem",
                          objectFit: "cover",
                          borderRadius: "8px",
                        }}
                      />
                      <Box sx={{ ml: 3 }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                          {ord.orderItems[0].product?.title}
                        </Typography>
                        {ord.orderItems.length > 1 && (
                          <Typography
                            variant="body2"
                            sx={{ opacity: 0.6, fontSize: "0.85rem" }}
                          >
                            + {ord.orderItems.length - 1} sản phẩm khác
                          </Typography>
                        )}
                      </Box>
                    </Box>
                  )}

                  <Divider sx={{ my: 2 }} />

                  {/* ✅ Dòng cuối: trạng thái, số lượng, tổng tiền */}
                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    justifyContent="space-between"
                    alignItems={{ xs: "flex-start", sm: "center" }}
                    spacing={1}
                  >
                    <Typography variant="subtitle2" sx={{ color: "#555" }}>
                      🪪 Trạng thái:{" "}
                      <b style={{ color: "#00796b" }}>
                        {renderStatusChip(ord.orderStatus || "Không rõ")}
                      </b>
                    </Typography>

                    <Typography variant="subtitle2" sx={{ color: "#555" }}>
                      🧮 Số lượng sản phẩm:{" "}
                      <b style={{ color: "#b8860b" }}>
                        {totalItems ?? ord.orderItems?.length ?? 0}
                      </b>
                    </Typography>

                    <Typography
                      variant="subtitle1"
                      sx={{ fontWeight: 700, color: "#c1a35e" }}
                    >
                      Tổng tiền: ₫{" "}
                      {ord.totalPrice
                        ? ord.totalPrice.toLocaleString("vi-VN")
                        : "0"}
                    </Typography>
                  </Stack>
                </Paper>
              </Grid>
            );
          })}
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

      {hasOrders && !loading && (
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

export default Order;
