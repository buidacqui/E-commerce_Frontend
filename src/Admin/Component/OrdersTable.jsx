import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Avatar,
  AvatarGroup,
  Button,
  Card,
  CardHeader,
  Menu,
  MenuItem,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Box,
  Chip,
  Divider,
} from "@mui/material";
import {
  getOrders,
  shipOrder,
  confirmOrder,
  deliveredOrder,
  deleteOrder,
} from "../../State/Admin/Order/Action";

const OrdersTable = () => {
  const [anchorEl, setAnchorEl] = useState([]);
  const dispatch = useDispatch();
  const { adminOrder } = useSelector((store) => store);

  useEffect(() => {
    dispatch(getOrders());
  }, [
    adminOrder.confirmed,
    adminOrder.shipped,
    adminOrder.delivered,
    adminOrder.deletedOrder,
  ]);

  const handleClick = (event, index) => {
    const newAnchorEl = [...anchorEl];
    newAnchorEl[index] = event.currentTarget;
    setAnchorEl(newAnchorEl);
  };

  const handleClose = (index) => {
    const newAnchorEl = [...anchorEl];
    newAnchorEl[index] = null;
    setAnchorEl(newAnchorEl);
  };

  const handleConfirmedOrder = (orderId, index) => {
    dispatch(confirmOrder(orderId));
    handleClose(index);
  };

  const handleShipedOrder = (orderId, index) => {
    dispatch(shipOrder(orderId));
    handleClose(index);
  };

  const handleDeliveredOrder = (orderId, index) => {
    dispatch(deliveredOrder(orderId));
    handleClose(index);
  };

  const handleDeleteOrder = (orderId) => {
    dispatch(deleteOrder(orderId));
  };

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

  return (
    <Box sx={{ p: 3, bgcolor: "#f9fafb", minHeight: "100vh" }}>
      <Card
        sx={{
          borderRadius: 4,
          boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
          bgcolor: "#fff",
        }}
      >
        <CardHeader
          title={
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
              <Typography
                variant="h6"
                sx={{ fontWeight: 600, color: "#111827", mb: 0.5 }}
              >
                🧾 Danh sách đơn hàng
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Tổng số đơn hàng: <b>{adminOrder?.orders?.length || 0}</b> đơn
              </Typography>
            </Box>
          }
        />
        <Divider />

        <TableContainer
          component={Paper}
          sx={{
            backgroundColor: "white",
            borderRadius: "0 0 16px 16px",
            boxShadow: "none",
          }}
        >
          <Table sx={{ minWidth: 700 }}>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#f3f4f6" }}>
                {[
                  "Hình ảnh",
                  "Tên sản phẩm",
                  "Mã đơn",
                  "Tổng tiền",
                  "Trạng thái",
                  "Cập nhật",
                  "Xóa",
                ].map((header) => (
                  <TableCell
                    key={header}
                    sx={{
                      fontWeight: 600,
                      color: "#374151",
                      fontSize: "0.95rem",
                    }}
                  >
                    {header}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>

            <TableBody>
              {adminOrder?.orders?.map((item, index) => (
                <TableRow
                  key={item.id}
                  hover
                  sx={{
                    transition: "background-color 0.2s ease",
                    "&:hover": { backgroundColor: "#f9fafb" },
                  }}
                >
                  {/* Hình ảnh */}
                  <TableCell>
                    <AvatarGroup max={3}>
                      {item.orderItems.map((orderItem) => (
                        <Avatar
                          key={orderItem.id}
                          src={orderItem.product.imageUrl}
                          alt={orderItem.product.title}
                          sx={{ width: 38, height: 38 }}
                        />
                      ))}
                    </AvatarGroup>
                  </TableCell>

                  {/* Tên sản phẩm */}
                  <TableCell>
                    {item.orderItems.map((orderItem) => (
                      <Typography
                        key={orderItem.id}
                        variant="body2"
                        color="text.primary"
                      >
                        {orderItem.product.title}
                      </Typography>
                    ))}
                  </TableCell>

                  <TableCell>
                    <Typography variant="body2" color="text.secondary">
                      #{item.id}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>
                      {item.totalPrice.toLocaleString()}₫
                    </Typography>
                  </TableCell>

                  <TableCell>{renderStatusChip(item.orderStatus)}</TableCell>

                  {/* Cập nhật trạng thái */}
                  <TableCell>
                    <Button
                      id={`status-btn-${index}`}
                      onClick={(event) => handleClick(event, index)}
                      variant="outlined"
                      size="small"
                      disabled={item.orderStatus === "DELIVERED"} // ✅ khóa nếu đã giao
                      sx={{
                        textTransform: "none",
                        borderColor: item.orderStatus === "DELIVERED" ? "#ccc" : "#cbd5e1",
                        color: item.orderStatus === "DELIVERED" ? "#999" : "#334155",
                        fontSize: "0.85rem",
                        borderRadius: "10px",
                        px: 2,
                        "&:hover": {
                          borderColor: item.orderStatus === "DELIVERED" ? "#ccc" : "#94a3b8",
                          backgroundColor: item.orderStatus === "DELIVERED" ? "#f3f4f6" : "#f8fafc",
                        },
                      }}
                    >
                      {item.orderStatus === "DELIVERED" ? "✅ Hoàn tất" : "⚙️ Thay đổi"}
                    </Button>


                    <Menu
                      id={`menu-${index}`}
                      anchorEl={anchorEl[index]}
                      open={Boolean(anchorEl[index])}
                      onClose={() => handleClose(index)}
                      PaperProps={{
                        sx: {
                          mt: 1,
                          borderRadius: 3,
                          boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                          overflow: "hidden",
                          minWidth: 160,
                        },
                      }}
                    >
                      <MenuItem
                        onClick={() => handleConfirmedOrder(item.id, index)}
                        sx={{
                          color: "#166534",
                          fontWeight: 500,
                          "&:hover": {
                            backgroundColor: "#dcfce7",
                            color: "#14532d",
                          },
                        }}
                      >
                        ✅ Xác nhận đơn
                      </MenuItem>

                      <MenuItem
                        onClick={() => handleShipedOrder(item.id, index)}
                        sx={{
                          color: "#1e40af",
                          fontWeight: 500,
                          "&:hover": {
                            backgroundColor: "#dbeafe",
                            color: "#1e3a8a",
                          },
                        }}
                      >
                        🚚 Gửi hàng
                      </MenuItem>

                      <MenuItem
                        onClick={() => handleDeliveredOrder(item.id, index)}
                        sx={{
                          color: "#92400e",
                          fontWeight: 500,
                          "&:hover": {
                            backgroundColor: "#fef3c7",
                            color: "#78350f",
                          },
                        }}
                      >
                        📦 Giao hàng
                      </MenuItem>
                    </Menu>
                  </TableCell>

                  {/* Xóa đơn */}
                  <TableCell>
                    <Button
                      onClick={() => handleDeleteOrder(item.id)}
                      variant="outlined"
                      color="error"
                      size="small"
                      sx={{
                        textTransform: "none",
                        fontSize: "0.85rem",
                        "&:hover": { backgroundColor: "#fee2e2" },
                      }}
                    >
                      Xóa
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </Box>
  );
};

export default OrdersTable;
