import React from "react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getOrders } from "../../State/Admin/Order/Action";
import {
  AvatarGroup,
  Paper,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Menu,
  MenuItem,
} from "@mui/material";
import { Table } from "@mui/material";
import { Avatar } from "@mui/material";
import { Button } from "@mui/material";
import { Card, CardHeader } from "@mui/material";
import {
  shipOrder,
  confirmOrder,
  deliveredOrder,
  deleteOrder,
} from "../../State/Admin/Order/Action";

const OrdersTable = () => {
  const [anchorEl, setAnchorEl] = React.useState([]);
  const open = Boolean(anchorEl);

  const handleClick = (event, index) => {
    const newAnchorElArray = [...anchorEl];
    newAnchorElArray[index] = event.currentTarget;
    setAnchorEl(newAnchorElArray);
  };
  const handleClose = (index) => {
    const newAnchorElArray = [...anchorEl];
    newAnchorElArray[index] = null;
    setAnchorEl(newAnchorElArray);
  };

  const dispatch = useDispatch();

  const { adminOrder } = useSelector((store) => store);

  useEffect(() => {
    dispatch(getOrders());
  }, [adminOrder.confirmed, adminOrder.shipped, adminOrder.delivered, adminOrder.deletedOrder]);

  console.log("admin Orders ", adminOrder);

  const handleShipedOrder = (orderId) => {
    dispatch(shipOrder(orderId));
    handleClose();
  };
  const handleConfirmedOrder = (orderId) => {
    dispatch(confirmOrder(orderId));
    handleClose();
  };
  const handleDeliveredOrder = (orderId) => {
    dispatch(deliveredOrder(orderId));
    handleClose();
  };
  const handleDeleteOrder = (orderId) => {
    dispatch(deleteOrder(orderId));
  };
  return (
    <div className="p-10 bg-[#f9f9f9] min-h-screen">
          <Card
            className="shadow-lg"
            sx={{
              backgroundColor: "#ffffff",
              borderRadius: "12px",
            }}
          >
            <CardHeader
              title="Danh sách đơn hàng"
              sx={{
                color: "#222",
                borderBottom: "1px solid #e0e0e0",
                fontWeight: 600,
              }}
            />
    
            <TableContainer component={Paper} sx={{ backgroundColor: "#fff" }}>
              <Table sx={{ minWidth: 650 }} aria-label="bảng đơn hàng">
                <TableHead>
                  <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
                    <TableCell sx={{ color: "#333", fontWeight: 600 }}>
                      Hình ảnh
                    </TableCell>
                    <TableCell sx={{ color: "#333", fontWeight: 600 }}>
                      Tên sản phẩm
                    </TableCell>
                    <TableCell sx={{ color: "#333", fontWeight: 600 }}>
                      Mã đơn
                    </TableCell>
                    <TableCell sx={{ color: "#333", fontWeight: 600 }}>
                      Tổng tiền
                    </TableCell>
                    <TableCell sx={{ color: "#333", fontWeight: 600 }}>
                      Trạng thái
                    </TableCell>
                  </TableRow>
                </TableHead>
    
                <TableBody>
                  {adminOrder?.orders?.map((item, index) => (
                    <TableRow
                      key={item.id}
                      sx={{
                        "&:hover": { backgroundColor: "#fafafa" },
                        transition: "0.2s",
                      }}
                    >
                      <TableCell>
                        <AvatarGroup max={3} sx={{ justifyContent: "start" }}>
                          {item.orderItems.map((orderItem) => (
                            <Avatar
                              key={orderItem.id}
                              src={orderItem.product.imageUrl}
                            />
                          ))}
                        </AvatarGroup>
                      </TableCell>
    
                      <TableCell>
                        {item.orderItems.map((orderItem) => (
                          <p key={orderItem.id}>{orderItem.product.title}</p>
                        ))}
                      </TableCell>
    
                      <TableCell>{item.id}</TableCell>
                      <TableCell>
                        {item.totalPrice.toLocaleString()}&nbsp;₫
                      </TableCell>
    
                      <TableCell>
                        <span
                          className={`px-4 py-2 rounded-full text-sm font-medium
                            ${
                              item.orderStatus === "CONFIRMED"
                                ? "bg-green-100 text-green-700"
                                : item.orderStatus === "SHIPPED"
                                ? "bg-blue-100 text-blue-700"
                                : item.orderStatus === "PLACED"
                                ? "bg-teal-100 text-teal-700"
                                : item.orderStatus === "PENDING"
                                ? "bg-gray-100 text-gray-700"
                                : "bg-amber-100 text-amber-700"
                            }`}
                        >
                          {item.orderStatus === "CONFIRMED"
                            ? "Đã xác nhận"
                            : item.orderStatus === "SHIPPED"
                            ? "Đã gửi hàng"
                            : item.orderStatus === "PLACED"
                            ? "Đã đặt hàng"
                            : item.orderStatus === "PENDING"
                            ? "Chờ xử lý"
                            : "Đã giao hàng"}
                        </span>
                      </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </div>
  );
};

export default OrdersTable;
