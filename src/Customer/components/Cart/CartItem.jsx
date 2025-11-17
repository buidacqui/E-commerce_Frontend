import React from "react";
import { Button, IconButton } from "@mui/material";
import RemoveCircleOutlineIcon from "@mui/icons-material/RemoveCircleOutline";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import { useDispatch } from "react-redux";
import { updateCartItem, removeCartItem } from "../../../State/Cart/Action";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  // 🧩 Chuẩn hoá dữ liệu
  const product = item?.product || item || {};

  // ✅ Lấy id an toàn (backend có item.id, local có item.id hoặc product.id)
  const itemId = item?.id || product?.id;

  // ✅ Update số lượng
  const handleUpdateCartItem = (num) => {
    if (item?.product) {
      // 👉 user-cart (backend)
      if (!itemId) return; // tránh lỗi undefined
      const data = { data: { quantity: Math.max(1, item.quantity + num) }, cartItemId: itemId };
      dispatch(updateCartItem(data));
    } else {
      // 👉 guest-cart (localStorage)
      const cart = JSON.parse(localStorage.getItem("guest_cart")) || [];
      const updatedCart = cart.map((p) => {
        const pid = p?.id || p?.product?.id;
        if (pid === itemId && p.size === item.size) {
          return { ...p, quantity: Math.max(1, p.quantity + num) };
        }
        return p;
      });
      localStorage.setItem("guest_cart", JSON.stringify(updatedCart));
      window.dispatchEvent(new Event("storage")); // kích hoạt cập nhật UI
    }
  };

  // ✅ Xóa item
  const handleRemoveCartItem = () => {
    if (item?.product) {
      if (!itemId) return;
      dispatch(removeCartItem(itemId));
    } else {
      const cart = JSON.parse(localStorage.getItem("guest_cart")) || [];
      const updatedCart = cart.filter((p) => {
        const pid = p?.id || p?.product?.id;
        return !(pid === itemId && p.size === item.size);
      });
      localStorage.setItem("guest_cart", JSON.stringify(updatedCart));
      window.dispatchEvent(new Event("storage"));
    }
  };

  return (
    <div className="p-5 shadow-md border border-[#c1a35e]/30 rounded-2xl bg-white hover:shadow-lg transition-all">
      <div className="flex flex-col lg:flex-row items-center gap-5">
        {/* 🖼 Hình ảnh */}
        <div className="w-[6rem] h-[6rem] lg:w-[9rem] lg:h-[9rem] overflow-hidden rounded-xl">
          <img
            className="w-full h-full object-cover object-center"
            src={product?.imageUrl || "/placeholder.jpg"}
            alt={product?.title || "Sản phẩm"}
          />
        </div>

        {/* 🧾 Thông tin sản phẩm */}
        <div className="flex-1 space-y-1">
          <p className="font-semibold text-lg">{product?.title || "Không có tên"}</p>
          <p className="text-gray-500 text-sm">Size: {item?.size || "N/A"}</p>
          <p className="text-gray-500 text-sm">
            Thương hiệu: {product?.brand || "Không có"}
          </p>

          <div className="flex items-center space-x-4 text-gray-900 pt-3">
            <p className="font-semibold text-lg text-[#c1a35e]">
              {(item?.price || product?.discountedPrice || 0).toLocaleString()} ₫
            </p>
            {product?.price && (
              <p className="opacity-50 line-through text-sm">
                {product.price?.toLocaleString()} ₫
              </p>
            )}
            {product?.discountPercent && (
              <p className="text-green-600 font-medium text-sm">
                -{product.discountPercent}%
              </p>
            )}
          </div>
        </div>

        {/* 🔄 Nút tăng/giảm/xóa */}
        <div className="flex flex-col items-center lg:items-end gap-3">
          <div className="flex items-center space-x-2">
            <IconButton
              onClick={() => handleUpdateCartItem(-1)}
              disabled={item?.quantity <= 1}
              sx={{ color: "#c1a35e" }}
            >
              <RemoveCircleOutlineIcon />
            </IconButton>

            <span className="py-1 px-5 border rounded-md text-gray-700">
              {item?.quantity || 1}
            </span>

            <IconButton
              onClick={() => handleUpdateCartItem(1)}
              sx={{ color: "#c1a35e" }}
            >
              <AddCircleOutlineIcon />
            </IconButton>
          </div>

          <Button
            onClick={handleRemoveCartItem}
            sx={{
              color: "#c1a35e",
              textTransform: "none",
              fontWeight: "600",
              "&:hover": { color: "#b8944a" },
            }}
          >
            Xóa
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
