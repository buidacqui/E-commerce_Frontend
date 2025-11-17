import React, { useEffect, useState } from "react";
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  Divider,
  Button,
  Stack,
  Tooltip,
  Snackbar, 
  Alert,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getCart, removeCartItem } from "../../../State/Cart/Action";
import AuthModal from "../../Auth/AuthModal"; // đường dẫn tới AuthModal bạn có
import CartItem from "./CartItem";


const MiniCartDrawer = ({ open, onClose }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { auth, cart } = useSelector((state) => state);

  const [guestCart, setGuestCart] = useState(() => {
    const stored = localStorage.getItem("guest_cart");
    return stored ? JSON.parse(stored) : [];
  });
  const [openAuth, setOpenAuth] = useState(false);
  const [notify, setNotify] = useState({
    open: false,
    message: "",
    type: "info",
  });
  const showNotify = (message, type = "info") => {
    setNotify({ open: true, message, type });
  };
  const handleCloseNotify = () => {
    setNotify({ ...notify, open: false });
  };

  useEffect(() => {
    if (auth.user) {
      // ✅ User login -> gọi API
      dispatch(getCart());
    } else {
      // ✅ Guest -> đồng bộ dữ liệu với localStorage khi có thay đổi
      const syncCart = () => {
        const data = JSON.parse(localStorage.getItem("guest_cart")) || [];
        setGuestCart(data);
      };
      syncCart();
      window.addEventListener("storage", syncCart);
      return () => window.removeEventListener("storage", syncCart);
    }
    if (auth.jwt && openAuth) {
      // ✅ Đăng nhập thành công → chuyển đến checkout
      setOpenAuth(false);
      setTimeout(() => {
        navigate("/checkout?step=2");
      }, 2000);
    }
  }, [auth.user, cart.deleteCartItem, cart.updateCartItem, auth.jwt]);

  const itemsToRender = auth.user ? cart.items : guestCart;

  const handleCheckOut = () => {
    if (!auth.user) {
      // ⚠️ Chưa đăng nhập
      setOpenAuth(true); // mở modal đăng ký
      showNotify("Vui lòng đăng nhập để mua hàng bạn bé 💛", "warning");
    } else {
      // ✅ Đã đăng nhập
      navigate("/checkout?step=2");
    }
  };

  const totalPrice = auth?.user
    ? cart?.cart?.totalPrice || 0
    : guestCart.reduce((sum, item) => sum + item.price * item.quantity, 0);


  return (
    <Drawer
        anchor="right"
        open={open}
        onClose={onClose}
        PaperProps={{
          sx: {
            width: { xs: "95%", sm: 480, md: 520 }, // 🔥 tăng chiều rộng
            backgroundColor: "#fffaf8",
            borderRadius: "16px 0 0 16px",
            boxShadow: "-5px 0 25px rgba(0,0,0,0.1)",
            fontSize: "1.05rem", // 🔥 tăng cỡ chữ toàn drawer
          },
        }}
      >
      <Box
        sx={{
          p: 3,
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              color: "#2c1810",
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            🛒 Giỏ hàng của bạn
          </Typography>
          <IconButton onClick={onClose}>
            <CloseIcon sx={{ color: "#2c1810" }} />
          </IconButton>
        </Stack>

        <Divider sx={{ my: 2, borderColor: "#c1a35e30" }} />

        {/* Danh sách sản phẩm */}
        <div className="col-span-2 space-y-5">
          {auth.user ? (
            cart.cart?.cartItems?.length ? (
              cart.cart.cartItems
                .filter((item) => item && (item.id || item.product?.id))
                .map((item) => (
                  <CartItem key={item.id || item.product?.id} item={item} />
                ))
            ) : (
              <p className="text-center text-gray-500 italic">
                Giỏ hàng của bạn đang trống.
              </p>
            )
          ) : guestCart.length ? (
            guestCart
              .filter((item) => item && (item.id || item.product?.id))
              .map((item, index) => <CartItem key={index} item={item} />)
          ) : (
            <p className="text-center text-gray-500 italic">
              Giỏ hàng của bạn đang trống.
            </p>
          )}
        </div>

        <Divider sx={{ my: 2, borderColor: "#c1a35e30" }} />

        {/* Tổng tiền + Nút thanh toán */}
        <Box sx={{ mt: "auto" }}>
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 700,
              color: "#c1a35e",
              mb: 2,
              textAlign:  "center",
              fontSize: "1.2rem", // 🔥 tăng chữ tổng tiền
            }}
          >
            Tổng tiền: ₫{totalPrice.toLocaleString("vi-VN")}
          </Typography>


          <Button
            fullWidth
            variant="contained"
            sx={{
              backgroundColor: "#c1a35e",
              "&:hover": { backgroundColor: "#b38b46" },
              borderRadius: 3,
              textTransform: "none",
              fontWeight: 600,
              fontSize: "1rem",
              py: 1.5,
              boxShadow: "0 4px 12px rgba(193,163,94,0.3)",
            }}
            onClick={handleCheckOut}
          >
            Thanh toán
          </Button>
        </Box>
      </Box>
      <AuthModal open={openAuth} handleClose={() => setOpenAuth(false)} />

      <Snackbar
        open={notify.open}
        autoHideDuration={5000}
        onClose={handleCloseNotify}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={handleCloseNotify}
          severity={notify.type}
          variant="filled"
          sx={{
            fontSize: "1rem",
            fontWeight: 500,
            px: 3,
            py: 2,
            borderRadius: "16px",
            minWidth: "360px",
            textAlign: "center",
            background:
              notify.type === "warning"
                ? "linear-gradient(90deg, #FFB75E, #ED8F03)"
                : "linear-gradient(90deg, #c1a35e, #4A00E0)",
            color: "#fff",
            boxShadow: "0 8px 30px rgba(0,0,0,0.25)",
          }}
        >
          {notify.message}
        </Alert>
      </Snackbar>
    </Drawer>
  );
};

export default MiniCartDrawer;
