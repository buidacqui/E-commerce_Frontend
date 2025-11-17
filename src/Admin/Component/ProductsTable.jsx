import React, { useEffect, useState } from "react";
import {
  Paper,
  TableBody,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  Avatar,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Grid,
  Card,
  Typography,
  Box,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import {
  findProducts,
  deleteProduct,
  updateProduct,
} from "../../State/Product/Action";

const initialSizes = [
  { name: "S", quantity: 0 },
  { name: "M", quantity: 0 },
  { name: "L", quantity: 0 },
];

const ProductsTable = ({
  onEditSuccess,
  onProductInOrder,
  onDeleteSuccess,
}) => {
  const dispatch = useDispatch();
  const { products } = useSelector((store) => store);

  const [editOpen, setEditOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Mở dialog chỉnh sửa
  // Mở dialog chỉnh sửa
const handleEditOpen = (product) => {
  const sizes = product.sizes?.length ? product.sizes : initialSizes;
  setSelectedProduct({ ...product, sizes }); // ✅ Gắn sizes vào product
  setEditOpen(true);
};


  // Đóng dialog
  const handleEditClose = () => {
    setEditOpen(false);
    setSelectedProduct(null);
  };

   const handleSizeChange = (index, value) => {
    const updatedSizes = [...selectedProduct.sizes];
    updatedSizes[index].quantity = Number(value);
    setSelectedProduct({ ...selectedProduct, sizes: updatedSizes });
  };
  
  // Lưu thay đổi
  const handleSaveEdit = () => {
  if (selectedProduct) {
    const payload = {
      ...selectedProduct,
      price: Number(selectedProduct.price),
      discountedPrice: Number(selectedProduct.discountedPrice),
      discountPercent: Number(selectedProduct.discountPercent),
      quantity: Number(selectedProduct.quantity),
      sizes: selectedProduct.sizes.map((s) => ({
        name: s.name,
        quantity: Number(s.quantity),
      })),
    };
    
    console.log("🧾 Payload gửi lên:", payload); // 👈 Kiểm tra

    dispatch(updateProduct(selectedProduct.id, payload));
    handleEditClose();
    if (onEditSuccess) onEditSuccess();
  }
};


  // 🧾 Xóa sản phẩm có xác nhận
const handleProductDelete = async (productId) => {
  const confirmDelete = window.confirm("⚠️ Bạn có chắc chắn muốn xóa sản phẩm này không?");
  if (!confirmDelete) return; // ⛔ Nếu chọn 'Hủy' thì dừng lại

  const result = await dispatch(deleteProduct(productId));

  if (result.success) {
    alert("✅ Sản phẩm đã được xóa thành công!");
    if (onDeleteSuccess) onDeleteSuccess();
  } else if (result.orders && result.orders.length > 0) {
    // 🧾 Hiển thị bảng đơn hàng liên quan
    if (onProductInOrder) onProductInOrder(result.orders);
  } else {
    alert(result.message || "❌ Không thể xóa sản phẩm này.");
  }
};

  // Lấy danh sách sản phẩm
  useEffect(() => {
    const data = {
      category: "",
      colors: [],
      sizes: [],
      minPrice: 0,    
      maxPrice: 10000000,     
      minDiscount: 0,   
      sort: "price_low",
      pageNumber: 0,
      pageSize: 10,
      stock: "",
    };
    dispatch(findProducts(data));
  }, [dispatch, products.deletedProduct, products.updatedProduct]);

  return (
    <div className="p-5 bg-[#f9f9f9]">
      <Card
        sx={{
          backgroundColor: "#fff",
          borderRadius: "12px",
          boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            px: 4,
            py: 3,
            borderBottom: "1px solid #eee",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            📦 Danh sách sản phẩm
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Tổng: {products?.products?.content?.length || 0} sản phẩm
          </Typography>
        </Box>

        <TableContainer component={Paper} elevation={0}>
          <Table sx={{ minWidth: 650 }} aria-label="bảng sản phẩm">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
                <TableCell sx={{ fontWeight: 600 }}>Hình ảnh</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Tên sản phẩm</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Danh mục</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Giá</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Giá giảm</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Số lượng</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Mô tả</TableCell>
                <TableCell align="center" sx={{ fontWeight: 600 }}>
                  Hành động
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {products?.products?.content?.map((item) => (
                <TableRow
                  key={item.id}
                  hover
                  sx={{
                    "&:hover": { backgroundColor: "#fafafa" },
                    transition: "0.2s",
                  }}
                >
                  <TableCell align="left">
                    <Avatar
                      src={item.imageUrl}
                      alt={item.title}
                      variant="rounded"
                      sx={{ width: 56, height: 56 }}
                    />
                  </TableCell>

                  <TableCell sx={{ fontWeight: 500 }}>{item.title}</TableCell>

                  <TableCell align="left" sx={{ color: "text.secondary" }}>
                    {[
                      item?.category?.parentCategory?.parentCategory?.name,
                      item?.category?.parentCategory?.name,
                      item?.category?.name,
                    ]
                      .filter(Boolean)
                      .join(" / ")}
                  </TableCell>

                  <TableCell align="left">
                    {item.price.toLocaleString()}₫
                  </TableCell>
                  <TableCell align="left" sx={{ color: "green" }}>
                    {item.discountedPrice.toLocaleString()}₫
                  </TableCell>
                  <TableCell align="center">{item.quantity}</TableCell>
                  <TableCell
                    align="left"
                    sx={{
                      maxWidth: 240,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {item.description || "Không có mô tả"}
                  </TableCell>

                  <TableCell align="center">
                    <Button
                      color="primary"
                      variant="outlined"
                      onClick={() => handleEditOpen(item)}
                      sx={{
                        textTransform: "none",
                        mr: 1,
                        borderRadius: "8px",
                      }}
                    >
                      ✏️ Sửa
                    </Button>
                    <Button
                      color="error"
                      variant="outlined"
                      onClick={() => handleProductDelete(item.id)}
                      sx={{
                        textTransform: "none",
                        borderRadius: "8px",
                      }}
                    >
                      🗑️ Xóa
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      {/* Dialog chỉnh sửa sản phẩm */}
      <Dialog open={editOpen} onClose={handleEditClose} maxWidth="md" fullWidth>
        <DialogTitle sx={{ fontWeight: 600, textAlign: "center" }}>
          ✏️ Chỉnh sửa sản phẩm
        </DialogTitle>

        <DialogContent>
          {selectedProduct && (
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Hình ảnh (URL)"
                  value={selectedProduct.imageUrl || ""}
                  onChange={(e) =>
                    setSelectedProduct({
                      ...selectedProduct,
                      imageUrl: e.target.value,
                    })
                  }
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Tên sản phẩm"
                  value={selectedProduct.title || ""}
                  onChange={(e) =>
                    setSelectedProduct({
                      ...selectedProduct,
                      title: e.target.value,
                    })
                  }
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Thương hiệu"
                  value={selectedProduct.brand || ""}
                  onChange={(e) =>
                    setSelectedProduct({
                      ...selectedProduct,
                      brand: e.target.value,
                    })
                  }
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Màu sắc"
                  value={selectedProduct.color || ""}
                  onChange={(e) =>
                    setSelectedProduct({
                      ...selectedProduct,
                      color: e.target.value,
                    })
                  }
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Số lượng tổng"
                  type="number"
                  value={selectedProduct.quantity || ""}
                  onChange={(e) =>
                    setSelectedProduct({
                      ...selectedProduct,
                      quantity: e.target.value,
                    })
                  }
                />
              </Grid>

              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="Giá gốc"
                  type="number"
                  value={selectedProduct.price || ""}
                  onChange={(e) =>
                    setSelectedProduct({
                      ...selectedProduct,
                      price: e.target.value,
                    })
                  }
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="Giá khuyến mãi"
                  type="number"
                  value={selectedProduct.discountedPrice || ""}
                  onChange={(e) =>
                    setSelectedProduct({
                      ...selectedProduct,
                      discountedPrice: e.target.value,
                    })
                  }
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="Giảm giá (%)"
                  type="number"
                  value={selectedProduct.discountPercent || ""}
                  onChange={(e) =>
                    setSelectedProduct({
                      ...selectedProduct,
                      discountPercent: e.target.value,
                    })
                  }
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  label="Mô tả sản phẩm"
                  value={selectedProduct.description || ""}
                  onChange={(e) =>
                    setSelectedProduct({
                      ...selectedProduct,
                      description: e.target.value,
                    })
                  }
                />
              </Grid>
              <Grid item xs={12}>
                <Grid container spacing={2}>
                  {(selectedProduct.sizes?.length > 0
                    ? selectedProduct.sizes
                    : initialSizes
                  ).map((size, index) => (
                    <Grid item xs={12} sm={4} key={index}>
                      <TextField
                        fullWidth
                        type="number"
                        label={`Size ${size.name}`}
                        value={size.quantity}
                        onChange={(e) => handleSizeChange(index, e.target.value)}
                      />
                    </Grid>
                  ))}
                </Grid>
              </Grid>
            </Grid>
          )}
        </DialogContent>

        <DialogActions sx={{ justifyContent: "space-between", px: 3 }}>
          <Button onClick={handleEditClose} color="inherit" variant="outlined">
            Hủy
          </Button>
          <Button onClick={handleSaveEdit} variant="contained" color="primary">
            💾 Lưu thay đổi
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default ProductsTable;
