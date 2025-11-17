import React, { useState } from "react";
import { useNavigate, Routes, Route } from "react-router-dom";
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  useMediaQuery,
  useTheme,
  Typography,
  Divider,
  CssBaseline,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PeopleIcon from "@mui/icons-material/People";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import CreateProductForm from "./Component/CreateProductForm";
import ProductsTable from "./Component/ProductsTable";
import OrdersTable from "./Component/OrdersTable";
import CustomersTable from "./Component/CustomersTable";
import AdminDashboard from "./Component/Dashboard";
import ProductManagement from "./Component/ProductManagement";

const menu = [
  { name: "Tổng quan", path: "/admin", icon: <DashboardIcon /> },
  {
    name: "Sản phẩm",
    path: "/admin/productManagement",
    icon: <Inventory2Icon />,
  },
  { name: "Đơn hàng", path: "/admin/orders", icon: <ShoppingCartIcon /> },
  { name: "Khách hàng", path: "/admin/customers", icon: <PeopleIcon /> },
];

const Admin = () => {
  const theme = useTheme();
  const isLargeScreen = useMediaQuery(theme.breakpoints.up("lg"));
  const navigate = useNavigate();
  const [activePath, setActivePath] = useState("/admin");

  const handleNavigate = (path) => {
    setActivePath(path);
    navigate(path);
  };

  const drawer = (
    <Box
      sx={{
        overflow: "auto",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "linear-gradient(180deg, #1565C0 0%, #1E88E5 100%)",
        color: "white",
        p: 1,
      }}
    >
      <Box>
        {/* Logo / Tiêu đề */}
        <Toolbar sx={{ mb: 2, mt: 1 }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              letterSpacing: 0.5,
              color: "white",
              textAlign: "center",
              width: "100%",
            }}
          >
            🛍️ Admin Panel
          </Typography>
        </Toolbar>
        <Divider sx={{ borderColor: "rgba(255,255,255,0.2)", mb: 1 }} />

        {/* Menu items */}
        <List>
          {menu.map((item) => (
            <ListItem
              key={item.name}
              disablePadding
              onClick={() => handleNavigate(item.path)}
            >
              <ListItemButton
                sx={{
                  borderRadius: "10px",
                  mx: 1,
                  my: 0.5,
                  color:
                    activePath === item.path
                      ? "#1565C0"
                      : "rgba(255,255,255,0.9)",
                  backgroundColor:
                    activePath === item.path ? "white" : "transparent",
                  "&:hover": {
                    backgroundColor:
                      activePath === item.path
                        ? "white"
                        : "rgba(255,255,255,0.15)",
                  },
                  transition: "0.3s ease",
                }}
              >
                <ListItemIcon
                  sx={{
                    color:
                      activePath === item.path ? "#1565C0" : "rgba(255,255,255,0.9)",
                    minWidth: 40,
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={
                    <Typography
                      sx={{
                        fontWeight: activePath === item.path ? 600 : 400,
                        fontSize: "0.95rem",
                      }}
                    >
                      {item.name}
                    </Typography>
                  }
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>

      {/* Account section */}
      <Box>
        <Divider sx={{ borderColor: "rgba(255,255,255,0.2)", mb: 1 }} />
        <List>
          <ListItem disablePadding>
            <ListItemButton
              sx={{
                borderRadius: "10px",
                mx: 1,
                color: "rgba(255,255,255,0.9)",
                "&:hover": { backgroundColor: "rgba(255,255,255,0.15)" },
              }}
            >
              <ListItemIcon sx={{ color: "white" }}>
                <AccountCircleIcon />
              </ListItemIcon>
              <ListItemText primary="Tài khoản" />
            </ListItemButton>
          </ListItem>
        </List>
      </Box>
    </Box>
  );

  return (
    <div className="flex h-screen">
      <CssBaseline />

      {/* Sidebar */}
      <div className="shadow-xl w-[15%] h-full fixed top-0 z-20">
        {drawer}
      </div>

      {/* Main content */}
      <div className="w-[85%] h-full ml-[15%] bg-[#f4f6f8] overflow-y-auto">
        <Box
          className="adminContainer"
          component="main"
          sx={{
            flexGrow: 1,
            p: 3,
            minHeight: "100vh",
          }}
        >
          <Routes>
            <Route path="/" element={<AdminDashboard />} />
            <Route path="/productManagement" element={<ProductManagement />} />
            <Route path="/product/create" element={<CreateProductForm />} />
            <Route path="/products" element={<ProductsTable />} />
            <Route path="/orders" element={<OrdersTable />} />
            <Route path="/customers" element={<CustomersTable />} />
          </Routes>
        </Box>
      </div>
    </div>
  );
};

export default Admin;
