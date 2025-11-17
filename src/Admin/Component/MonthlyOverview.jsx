import React from "react";
import { TrendingUp, AccountCircle } from "@mui/icons-material";
import SettingsCellIcon from "@mui/icons-material/SettingsCell";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import {
  Box,
  Grid,
  Avatar,
  Typography,
  Card,
  CardHeader,
  CardContent,
  IconButton,
  useTheme,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";

// === DỮ LIỆU THỐNG KÊ ===
const salesData = [
  {
    stats: "245K",
    title: "Sales",
    color: "linear-gradient(135deg, #FFD700, #FFB300)",
    icon: <TrendingUp sx={{ fontSize: "1.75rem" }} />,
  },
  {
    stats: "12.5K",
    title: "Customers",
    color: "linear-gradient(135deg, #43A047, #66BB6A)",
    icon: <AccountCircle sx={{ fontSize: "1.75rem" }} />,
  },
  {
    stats: "1.54K",
    title: "Products",
    color: "linear-gradient(135deg, #E53935, #EF5350)",
    icon: <SettingsCellIcon sx={{ fontSize: "1.75rem" }} />,
  },
  {
    stats: "88K",
    title: "Revenue",
    color: "linear-gradient(135deg, #1976D2, #42A5F5)",
    icon: <AttachMoneyIcon sx={{ fontSize: "1.75rem" }} />,
  },
];

// === COMPONENT CON: render thống kê ===
const renderStats = () => {
  return salesData.map((item, index) => (
    <Grid item xs={12} sm={6} md={3} key={index}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          background: "#f9fafb",
          borderRadius: 3,
          p: 2,
          boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
          transition: "all 0.25s ease",
          "&:hover": {
            boxShadow: "0 4px 15px rgba(0,0,0,0.12)",
            transform: "translateY(-3px)",
          },
        }}
      >
        <Avatar
          variant="rounded"
          sx={{
            mr: 2.5,
            width: 50,
            height: 50,
            boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
            color: "common.white",
            background: item.color,
          }}
        >
          {item.icon}
        </Avatar>
        <Box>
          <Typography
            variant="subtitle2"
            sx={{ color: "text.secondary", fontWeight: 500 }}
          >
            {item.title}
          </Typography>
          <Typography variant="h6" sx={{ fontWeight: 700, color: "#111" }}>
            {item.stats}
          </Typography>
        </Box>
      </Box>
    </Grid>
  ));
};

// === COMPONENT CHÍNH ===
const MonthlyOverview = () => {
  const theme = useTheme();

  return (
    <Card
      sx={{
        borderRadius: "20px",
        overflow: "hidden",
        boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
        transition: "all 0.3s ease",
        "&:hover": { boxShadow: "0 10px 30px rgba(0,0,0,0.12)" },
      }}
    >
      <CardHeader
        title="📊 Monthly Overview"
        action={
          <IconButton size="small">
            <MoreVertIcon />
          </IconButton>
        }
        subheader={
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            <Box component="span" sx={{ fontWeight: 600, color: "#1976D2" }}>
              +48.5% growth
            </Box>{" "}
            this month 🚀
          </Typography>
        }
        titleTypographyProps={{
          sx: {
            mb: 1,
            lineHeight: "2rem !important",
            letterSpacing: ".2px !important",
            fontWeight: 700,
            color: "#111",
          },
        }}
      />

      <CardContent sx={{ pt: 2, pb: 3 }}>
        <Grid container spacing={3}>
          {renderStats()}
        </Grid>
      </CardContent>
    </Card>
  );
};

export default MonthlyOverview;
