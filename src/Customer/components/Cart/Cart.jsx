import React, { useEffect, useState } from "react";
import CartItem from "./CartItem";
import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getCart } from "../../../State/Cart/Action";
import { Snackbar, Alert, Modal, Box } from "@mui/material";
import AuthModal from "../../Auth/AuthModal"; // đường dẫn tới AuthModal bạn có

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);
  const auth = useSelector((state) => state.auth);
  const [guestCart, setGuestCart] = useState(() => {
    // ✅ Lấy dữ liệu từ localStorage ngay khi component mount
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

  const itemsToRender = auth.user ? cart.items : guestCart;

  // 🧮 Tính tổng tiền cho giỏ tạm (guest)
  const guestTotal = guestCart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-[#fffaf0] py-10">
      <div className="lg:grid grid-cols-3 gap-8 px-4 sm:px-8 lg:px-16 relative">
        {/* 🛍️ Cột trái - danh sách sản phẩm */}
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

        {/* 💰 Cột phải - Tổng tiền */}
        <div className="sticky top-6 h-fit bg-white rounded-3xl shadow-md border border-[#c1a35e]/30 p-6 mt-8 lg:mt-0">
          <p className="uppercase text-[#c1a35e] font-bold pb-3 text-lg text-center">
            Thông tin giá
          </p>
          <hr className="border-[#c1a35e]/30 mb-4" />

          <div className="space-y-4 text-[16px] font-medium text-gray-800">
            <div className="flex justify-between">
              <span>Tạm tính</span>
              <span>
                {auth.user
                  ? cart.cart?.totalPrice || 0
                  : guestTotal.toLocaleString()}
                   ₫
              </span>
            </div>

            <div className="flex justify-between">
              <span>Phí giao hàng</span>
              <span className="text-green-600">Miễn phí</span>
            </div>

            <hr className="border-[#c1a35e]/20" />

            <div className="flex justify-between font-bold text-[#c1a35e] text-lg">
              <span>Tổng cộng</span>
              <span>
                {auth.user
                  ? cart.cart?.totalDiscountedPrice || 0
                  : guestTotal.toLocaleString()}
                   ₫
              </span>
            </div>
          </div>

          <Button
            fullWidth
            onClick={handleCheckOut}
            variant="contained"
            sx={{
              mt: 4,
              bgcolor: "#c1a35e",
              color: "white",
              fontWeight: "bold",
              py: 1.5,
              borderRadius: 2,
              fontSize: "1rem",
              "&:hover": {
                bgcolor: "#b8944a",
              },
            }}
          >
            🛍️ Thanh toán
          </Button>
        </div>
      </div>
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
    </div>
  );
};

export default Cart;
