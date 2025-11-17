import React from "react";
import { Grid, Box, Typography } from "@mui/material";
import Achivement from "./Achivement";
import MonthlyOverview from "./MonthlyOverview";
import OrdersTable from "../View/OrderTableView";
import ProductsTable from "../View/ProductTableView";

const AdminDashboard = () => {
  return (
    <Box
      sx={{
        p: 4,
        background: "linear-gradient(180deg, #f9fafb 0%, #f1f5f9 100%)",
        minHeight: "100vh",
      }}
    >
      {/* --- Header --- */}
      <Box sx={{ mb: 5 }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            color: "#111827",
            mb: 1,
            letterSpacing: ".2px",
          }}
        >
          🧭 Admin Dashboard
        </Typography>
        <Typography variant="subtitle1" sx={{ color: "text.secondary" }}>
          Welcome back, Q-Bontique! Here’s an overview of your store performance.
        </Typography>
      </Box>

      {/* --- GRID CONTENT --- */}
      <Grid container spacing={3}>
        {/* --- Cột trái: Achivement --- */}
        {/* <Grid item xs={12} md={4}>
          <Box
            sx={{
              boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
              borderRadius: 4,
              overflow: "hidden",
              bgcolor: "white",
              height: "100%",
              transition: "all 0.3s ease",
              "&:hover": { boxShadow: "0 10px 30px rgba(0,0,0,0.12)" },
            }}
          >
            <Achivement />
          </Box>
        </Grid> */}

        {/* --- Cột phải: Monthly Overview --- */}
        {/* <Grid item xs={12} md={8}>
          <Box
            sx={{
              boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
              borderRadius: 4,
              bgcolor: "white",
              overflow: "hidden",
              transition: "all 0.3s ease",
              "&:hover": { boxShadow: "0 10px 30px rgba(0,0,0,0.12)" },
            }}
          >
            <MonthlyOverview />
          </Box>
        </Grid> */}

        {/* --- Orders Table --- */}
        <Grid item xs={12} md={6}>
          <Box
            sx={{
              mt: 2,
              boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
              borderRadius: 4,
              bgcolor: "white",
              overflow: "hidden",
              transition: "all 0.3s ease",
              "&:hover": { boxShadow: "0 10px 30px rgba(0,0,0,0.12)" },
            }}
          >
            <Typography
              variant="h6"
              sx={{ p: 2, pb: 0, fontWeight: 600, color: "#111827" }}
            >
              🧾 Recent Orders
            </Typography>
            <OrdersTable />
          </Box>
        </Grid>

        {/* --- Products Table --- */}
        <Grid item xs={12} md={6}>
          <Box
            sx={{
              mt: 2,
              boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
              borderRadius: 4,
              bgcolor: "white",
              overflow: "hidden",
              transition: "all 0.3s ease",
              "&:hover": { boxShadow: "0 10px 30px rgba(0,0,0,0.12)" },
            }}
          >
            <Typography
              variant="h6"
              sx={{ p: 2, pb: 0, fontWeight: 600, color: "#111827" }}
            >
              📦 Latest Products
            </Typography>
            <ProductsTable />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AdminDashboard;
