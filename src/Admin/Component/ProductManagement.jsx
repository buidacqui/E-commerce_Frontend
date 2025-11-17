import React, { useState, useEffect } from "react";
import {
  Grid,
  Card,
  CardHeader,
  CardContent,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  Snackbar,
  Alert,
  Typography,
  Box,
  Divider,
  DialogActions,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import ProductsTable from "./ProductsTable";
import CreateProductForm from "./CreateProductForm";
import { findProducts } from "../../State/Product/Action";

const ProductManagement = () => {
  const [openAddModal, setOpenAddModal] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [editSuccess, setEditSuccess] = useState(false);
  const [deleteSuccess, setDeleteSuccess] = useState(false);
  const [relatedOrders, setRelatedOrders] = useState(null);
  const [openRelatedDialog, setOpenRelatedDialog] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState(null);

  const initialSizes = [
    { name: "S", quantity: 0 },
    { name: "M", quantity: 0 },
    { name: "L", quantity: 0 },
  ];

  const dispatch = useDispatch();
  const { products, createdProduct, loading, error } = useSelector(
    (state) => state.product || {}
  );

  const loadProducts = () => {
    const data = {
      category: "",
      colors: [],
      sizes: [],
      minPrice: 0,
      maxPrice: 100000,
      minDiscount: 0,
      sort: "price_low",
      pageNumber: 0,
      pageSize: 10,
      stock: "",
    };
    dispatch(findProducts(data));
  };

  useEffect(() => {
    loadProducts();
  }, [dispatch]);

  const handleAddSuccess = () => {
    setOpenAddModal(false);
    setOpenSnackbar(true);
    loadProducts();
  };

  useEffect(() => {
    if (createdProduct && createdProduct.id) {
      setOpenAddModal(false);
      setOpenSnackbar(true);

      const reloadData = {
        imageUrl: "",
        brand: "",
        title: "",
        color: "",
        discountedPrice: "",
        price: "",
        discountPersent: "",
        size: initialSizes,
        quantity: "",
        topLavelCategory: "",
        secondLavelCategory: "",
        thirdLavelCategory: "",
        description: "",
      };
      dispatch(findProducts(reloadData));

      setTimeout(() => {
        dispatch({ type: "RESET_CREATED_PRODUCT" });
      }, 500);
    }
  }, [createdProduct, dispatch]);

  const handleRelatedOrders = (orders) => {
    setRelatedOrders(orders);
    setOpenRelatedDialog(true);
  };

  const fetchProducts = () => {
  dispatch(findProducts({
    pageNumber: 1,
    pageSize: 20,
    sort: "createdAt_desc",
  }));
};






  return (
    <Box sx={{ p: 4, backgroundColor: "#f9fafc", minHeight: "100vh" }}>
      <Card
        sx={{
          backgroundColor: "white",
          borderRadius: 3,
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
          mb: 3,
        }}
      >
        <CardHeader
          title={
            <Box display="flex" alignItems="center" gap={1.2}>
              <Inventory2OutlinedIcon color="primary" />
              <Typography variant="h5" sx={{ fontWeight: 600 }}>
                Quản lý sản phẩm
              </Typography>
            </Box>
          }
          action={
            <Button
              variant="contained"
              color="primary"
              startIcon={<AddCircleOutlineIcon />}
              onClick={() => setOpenAddModal(true)}
              sx={{
                textTransform: "none",
                borderRadius: 2,
                px: 3,
                fontWeight: 500,
                boxShadow: "0 3px 8px rgba(33, 150, 243, 0.3)",
              }}
            >
              Thêm sản phẩm
            </Button>
          }
          sx={{ p: 2.5 }}
        />
        <Divider />
        <CardContent>
          {loading ? (
            <Box
              display="flex"
              justifyContent="center"
              alignItems="center"
              sx={{ py: 10 }}
            >
              <CircularProgress color="primary" />
            </Box>
          ) : (
            <ProductsTable
              products={products}
              onEditSuccess={() => setEditSuccess(true)}
              onProductInOrder={handleRelatedOrders}
              onDeleteSuccess={() => setDeleteSuccess(true)} // ✅ mở snackbar khi xóa thành công
            />
          )}
        </CardContent>
      </Card>

      {/* ✅ Modal thêm sản phẩm */}
      <Dialog
        open={openAddModal}
        onClose={() => setOpenAddModal(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            boxShadow: "0 8px 30px rgba(0,0,0,0.15)",
          },
        }}
      >
        <DialogTitle
          sx={{
            fontWeight: 600,
            fontSize: "1.2rem",
            borderBottom: "1px solid #e0e0e0",
          }}
        >
          ➕ Thêm sản phẩm mới
        </DialogTitle>
        <DialogContent sx={{ mt: 1, pb: 3 }}>
          <CreateProductForm onSuccess={handleAddSuccess} />
        </DialogContent>
      </Dialog>

      {/* ✅ Snackbar khi thêm sản phẩm thành công */}
      <Snackbar
        open={openSnackbar}
        autoHideDuration={2500}
        onClose={() => setOpenSnackbar(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        sx={{
          mt: 3, // cách mép trên 1 chút
        }}
      >
        <Alert
          icon={false}
          severity="success"
          variant="filled"
          sx={{
            background: "linear-gradient(135deg, #43cea2, #185a9d)", // 🌈 xanh ngọc mát mắt
            color: "#fff",
            fontSize: "1.3rem",
            fontWeight: 700,
            borderRadius: "14px",
            boxShadow: "0 6px 25px rgba(0,0,0,0.25)",
            px: 6,
            py: 2.5,
            minWidth: "420px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
          }}
        >
          🎉 Thêm sản phẩm thành công!
        </Alert>
      </Snackbar>

      {/* ✅ Snackbar lỗi */}
      {error && (
        <Snackbar
          open={true}
          autoHideDuration={3000}
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
        >
          <Alert
            severity="error"
            variant="filled"
            sx={{
              width: "100%",
              backgroundColor: "#d32f2f",
              color: "white",
              fontWeight: 500,
            }}
          >
            ❌ {error}
          </Alert>
        </Snackbar>
      )}
      {/* ✅ Snackbar khi chỉnh sửa thành công */}
      <Snackbar
        open={editSuccess}
        autoHideDuration={2500}
        onClose={() => setEditSuccess(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        sx={{
          mt: 3, // cách mép trên 1 chút
        }}
      >
        <Alert
          icon={false}
          severity="success"
          variant="filled"
          sx={{
            background: "linear-gradient(135deg, #00c6ff, #0072ff)", // xanh lam gradient
            color: "#fff",
            fontSize: "1.3rem",
            fontWeight: 700,
            borderRadius: "14px",
            boxShadow: "0 6px 25px rgba(0,0,0,0.25)",
            px: 6,
            py: 2.5,
            minWidth: "420px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
          }}
        >
          🚀 Cập nhật sản phẩm thành công!
        </Alert>
      </Snackbar>

      {/* ✅ Snackbar khi xóa sản phẩm thành công */}
      <Snackbar
        open={deleteSuccess}
        autoHideDuration={2500}
        onClose={() => setDeleteSuccess(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        sx={{ mt: 3 }}
      >
        <Alert
          icon={false}
          severity="success"
          variant="filled"
          sx={{
            background: "linear-gradient(135deg, #ff512f, #dd2476)", // đỏ hồng rực rỡ
            color: "#fff",
            fontSize: "1.3rem",
            fontWeight: 700,
            borderRadius: "14px",
            boxShadow: "0 6px 25px rgba(0,0,0,0.25)",
            px: 6,
            py: 2.5,
            minWidth: "420px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
          }}
        >
          🗑️ Xóa sản phẩm thành công!
        </Alert>
      </Snackbar>

      {/* ✅ Dialog hiển thị đơn hàng liên quan */}
      <Dialog
        open={!!relatedOrders}
        onClose={() => setRelatedOrders(null)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: 600, color: "red" }}>
          ⚠️ Sản phẩm đang nằm trong các đơn hàng
        </DialogTitle>
        <DialogContent>
          <Typography sx={{ mb: 2 }}>
            Không thể xóa sản phẩm này vì đã có trong các đơn hàng sau:
          </Typography>
          <TableContainer component={Card}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>
                    <strong>ID đơn hàng</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Khách hàng</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Trạng thái</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Tổng tiền</strong>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {relatedOrders?.map((order) => (
                  <TableRow key={order.orderId}>
                    <TableCell>{order.orderId}</TableCell>
                    <TableCell>{order.userName}</TableCell>
                    <TableCell>{order.orderStatus}</TableCell>
                    <TableCell>{order.totalPrice.toLocaleString()}₫</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setRelatedOrders(null)}
            variant="contained"
            color="primary"
          >
            Đóng
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ProductManagement;
