import React, { useState, useEffect } from "react";
import { Rating, Button, Snackbar, Alert } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { findProductsById } from "../../../State/Product/Action";
import { addItemToCart } from "../../../State/Cart/Action";
import HomeSectionCard from "../HomeSectionCard/HomeSectionCard";

export default function ProductDetails() {
  const [selectedSize, setSelectedSize] = useState("");
  const [open, setOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarType, setSnackbarType] = useState("success");

  const navigate = useNavigate();
  const params = useParams();
  const dispatch = useDispatch();
  const { products, auth } = useSelector((store) => store);

  useEffect(() => {
    dispatch(findProductsById({ productId: params.productId }));
  }, [params.productId]);

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSnackbarMessage("⚠️ Vui lòng chọn size trước khi thêm vào giỏ!");
      setSnackbarType("warning");
      setOpen(true);
      return;
    }

    const selectedProduct = {
      ...products.product,
      size: selectedSize.name,
      quantity: 1,
    };

    if (auth.user) {
      dispatch(
        addItemToCart({ productId: params.productId, size: selectedSize.name })
      );
      setSnackbarMessage("🎉 Đã thêm sản phẩm vào giỏ hàng!");
      setSnackbarType("success");
    } else {
      const cart = JSON.parse(localStorage.getItem("guest_cart")) || [];
      const existing = cart.find(
        (item) =>
          item.id === selectedProduct.id && item.size === selectedProduct.size
      );
      if (existing) existing.quantity += 1;
      else cart.push(selectedProduct);
      localStorage.setItem("guest_cart", JSON.stringify(cart));
      setSnackbarMessage(
        "🛍 Bạn chưa đăng nhập — sản phẩm đã lưu tạm trong giỏ hàng!"
      );
      setSnackbarType("info");
    }

    setOpen(true);
    navigate("/checkout?step=1");
  };

  const product = products?.product || {};

  return (
    <div className="bg-white font-sans lg:px-24 md:px-12 px-5 py-10 transition-all duration-300">
      {/* Layout chính */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Cột trái: Ảnh */}
        <div className="flex justify-center">
          <div className="overflow-hidden rounded-3xl shadow-lg max-w-[34rem]">
            <img
              src={product.imageUrl}
              alt={product.title}
              className="w-full h-auto object-cover transition-transform duration-300 hover:scale-105"
            />
          </div>
        </div>

        {/* Cột phải: Thông tin */}
        <div className="flex flex-col justify-center">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-wide uppercase">
            {product.brand}
          </h1>
          <h2 className="text-lg text-gray-600 mt-1">{product.title}</h2>

          {/* Giá */}
          <div className="flex items-center gap-4 mt-6 text-lg">
            <p className="font-bold text-gray-900 text-2xl">
              {product.discountedPrice?.toLocaleString()} ₫
            </p>
            {product.price && (
              <p className="line-through text-gray-400 text-lg">
                {product.price?.toLocaleString()} ₫
              </p>
            )}
            {product.discountPercent > 0 && (
              <p className="text-green-600 font-semibold text-lg">
                -{product.discountPercent}%
              </p>
            )}
          </div>

          {/* Chọn size */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              Chọn kích thước
            </h3>
            <div className="flex gap-4 flex-wrap">
              {product.sizes?.length > 0 ? (
                [...product.sizes]
                  .map((s) => ({ ...s, name: s.name.trim().toUpperCase() }))
                  .sort((a, b) => {
                    const order = ["XS", "S", "M", "L", "XL", "XXL", "XXXL"];
                    const aIndex = order.indexOf(a.name);
                    const bIndex = order.indexOf(b.name);
                    if (aIndex !== -1 && bIndex !== -1) return aIndex - bIndex;
                    return a.name.localeCompare(b.name, "vi", {
                      numeric: true,
                    });
                  })
                  .map((size) => (
                    <button
                      key={size.name}
                      onClick={() => setSelectedSize(size)}
                      className={`px-6 py-3 rounded-xl border text-base uppercase font-semibold tracking-wide transition-all duration-200
              ${
                selectedSize?.name === size.name
                  ? "bg-[#c1a35e] text-white border-[#c1a35e] shadow-lg scale-105"
                  : "border-gray-300 text-gray-800 hover:border-[#c1a35e] hover:shadow-md"
              }`}
                    >
                      {size.name}
                    </button>
                  ))
              ) : (
                <p className="text-gray-500 text-sm">Không có size khả dụng</p>
              )}
            </div>
          </div>

          {/* Nút thêm giỏ hàng */}
          <div className="mt-8">
            <Button
              onClick={handleAddToCart}
              variant="contained"
              sx={{
                px: "3rem",
                py: "1rem",
                bgcolor: "#c1a35e",
                borderRadius: "9999px",
                fontWeight: "bold",
                fontSize: "1rem",
                textTransform: "none",
                "&:hover": { bgcolor: "#b08e4c" },
              }}
            >
              Thêm vào giỏ hàng
            </Button>
          </div>

          {/* Mô tả */}
          <div className="mt-10 border-t pt-6">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">
              Mô tả sản phẩm
            </h3>
            <p
              style={{ whiteSpace: "pre-line" }}
              className="text-lg text-gray-700 bg-gray-50 p-6 rounded-2xl shadow-sm leading-relaxed tracking-wide"
            >
              {product.description || "Đang cập nhật mô tả..."}
            </p>
          </div>
        </div>
      </section>

      {/* Sản phẩm tương tự */}
      <section className="pt-20">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-3 border-gray-200 flex items-center gap-2">
          <span>🌟</span> Sản phẩm tương tự
        </h2>

        {products?.products?.content?.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.products.content.slice(0, 8).map((item, index) => (
              <div
                key={index}
                className="bg-white shadow-md rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <HomeSectionCard product={item} />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center text-sm">
            Không tìm thấy sản phẩm tương tự.
          </p>
        )}
      </section>

      {/* Thông báo Snackbar */}
      <Snackbar
        open={open}
        autoHideDuration={4000}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        onClose={() => setOpen(false)}
      >
        <Alert
          onClose={() => setOpen(false)}
          severity={snackbarType}
          variant="filled"
          sx={{
            width: "100%",
            borderRadius: "8px",
            fontSize: "1rem",
            boxShadow: "0px 4px 20px rgba(0,0,0,0.2)",
          }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </div>
  );
}
