import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import { Button, Paper, Typography, Divider, Box } from "@mui/material";
import AddressCard from "../AddressCard/AddressCard";
import { getOrderById } from "../../../State/Order/Action";
import CartItemOrder from "../Checkout/CartItemOrder";
const OrderSummary = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { order } = useSelector((store) => store);

  const searchParams = new URLSearchParams(location.search);
  const orderId = searchParams.get("order_id");

  useEffect(() => {
    if (orderId) {
      dispatch(getOrderById(orderId));
    }
  }, [orderId, dispatch]);

  const handleCheckout = () => {
  navigate(`/payment-success/${orderId}?success=true`);
};


  return (
    <Box
      sx={{
        px: { xs: 2, md: 6 },
        py: 4,
        backgroundColor: "#faf9f6",
        minHeight: "100vh",
      }}
    >
      {/* Tiêu đề */}
      <Typography
        variant="h5"
        sx={{
          fontWeight: "bold",
          color: "#c1a35e",
          mb: 4,
          textTransform: "uppercase",
          letterSpacing: 1.5,
        }}
      >
        Tóm Tắt Đơn Hàng
      </Typography>

      {/* Địa chỉ giao hàng */}
      <Paper
        elevation={3}
        sx={{
          p: 3,
          mb: 5,
          borderRadius: 3,
          borderLeft: "5px solid #c1a35e",
        }}
      >
        <Typography
          variant="subtitle1"
          sx={{ fontWeight: 600, color: "#444", mb: 2 }}
        >
          Địa chỉ giao hàng
        </Typography>
        <AddressCard address={order.order?.shippingAddress} />
      </Paper>

      {/* Phần nội dung chính */}
      <Box className="lg:grid grid-cols-3 gap-8">
        {/* Cột sản phẩm */}
        <Box className="col-span-2 space-y-4">
          {order.order?.orderItems.map((item) => (
            <CartItemOrder key={item.id} item={item} />
          ))}
        </Box>

        {/* Cột tóm tắt giá */}
        <Paper
          elevation={3}
          sx={{
            p: 3,
            borderRadius: 3,
            mt: { xs: 4, lg: 0 },
            backgroundColor: "white",
            border: "1px solid #eee",
          }}
        >
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 700,
              color: "#444",
              textTransform: "uppercase",
              mb: 2,
            }}
          >
            Chi tiết giá
          </Typography>

          <Divider sx={{ mb: 2 }} />

          <Box sx={{ fontWeight: 500, color: "#333", mb: 2 }}>
            <Box className="flex justify-between py-1">
              <span>Giá sản phẩm</span>
              <span>₹{order.order?.totalPrice}</span>
            </Box>
            <Box className="flex justify-between py-1">
              <span>Giảm giá</span>
              <span className="text-green-600">
                -₹{order.order?.discount || 0}
              </span>
            </Box>
            <Box className="flex justify-between py-1">
              <span>Phí giao hàng</span>
              <span className="text-green-600">Miễn phí</span>
            </Box>
            <Divider sx={{ my: 1 }} />
            <Box className="flex justify-between font-bold py-1">
              <span>Tổng cộng</span>
              <span className="text-[#c1a35e] text-lg">
                ₹{order.order?.totalDiscountedPrice}
              </span>
            </Box>
          </Box>

          <Button
            variant="contained"
            fullWidth
            onClick={handleCheckout}
            sx={{
              mt: 2,
              bgcolor: "#c1a35e",
              py: 1.5,
              fontWeight: "bold",
              borderRadius: 2,
              "&:hover": { bgcolor: "#b08e4a" },
            }}
          >
            Tiến hành thanh toán
          </Button>
        </Paper>
      </Box>
    </Box>
  );
};

export default OrderSummary;
