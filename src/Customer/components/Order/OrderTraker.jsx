import React, { useEffect, useState } from "react";
import {
  Stepper,
  Step,
  StepLabel,
  StepConnector,
  Typography,
  Box,
  styled,
  keyframes,
  CircularProgress,
} from "@mui/material";
import {
  CheckCircle,
  LocalShipping,
  Home,
  ShoppingCart,
  DoneAll,
} from "@mui/icons-material";
import { api } from "../../../config/apiConfig";  
// 🪄 Danh sách bước với label và icon riêng
const steps = [
  { label: "Đã đặt hàng", icon: ShoppingCart },
  { label: "Xác nhận đơn", icon: CheckCircle },
  { label: "Đang giao", icon: LocalShipping },
  { label: "Sắp giao đến", icon: Home },
  { label: "Hoàn tất", icon: DoneAll },
];

// ✨ Animation nhấp nháy (pulse)
const pulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(193,163,94, 0.4); }
  70% { box-shadow: 0 0 0 12px rgba(193,163,94, 0); }
  100% { box-shadow: 0 0 0 0 rgba(193,163,94, 0); }
`;

// 🌈 Đường nối giữa các bước (gradient vàng đồng)
const CustomConnector = styled(StepConnector)(() => ({
  "&.MuiStepConnector-root": {
    top: 22,
  },
  "& .MuiStepConnector-line": {
    height: 4,
    border: 0,
    borderRadius: 2,
    backgroundImage:
      "linear-gradient(90deg, #c1a35e, #b48b3c, #8e6f2f, #c1a35e)",
  },
}));

// 💡 Icon tròn của từng bước
const CustomStepIconRoot = styled("div")(({ ownerState }) => ({
  background: ownerState.active
    ? "linear-gradient(136deg, #c1a35e 0%, #a3882b 50%, #8e6f2f 100%)"
    : ownerState.completed
    ? "linear-gradient(136deg, #b48b3c 0%, #c1a35e 50%, #a87f25 100%)"
    : "#e0e0e0",
  zIndex: 1,
  color: ownerState.active || ownerState.completed ? "#fff" : "#9e9e9e",
  width: 50,
  height: 50,
  display: "flex",
  borderRadius: "50%",
  justifyContent: "center",
  alignItems: "center",
  transition: "all 0.3s ease-in-out",
  animation: ownerState.active ? `${pulse} 1.8s infinite` : "none",
  transform: ownerState.active ? "scale(1.1)" : "scale(1)",
}));

// 📦 Icon component
const CustomStepIcon = (props) => {
  const { active, completed, className, icon } = props;
  const IconComponent = steps[icon - 1].icon;
  return (
    <CustomStepIconRoot ownerState={{ completed, active }} className={className}>
      <IconComponent />
    </CustomStepIconRoot>
  );
};

// 🔁 Map trạng thái backend → step index
const mapStatusToStep = (status) => {
  switch (status) {
    case "PLACED":
      return 0;
    case "CONFIRMED":
      return 1;
    case "SHIPPED":
      return 2;
    case "DELIVERED":
      return 4; // hoàn tất
    case "OUT_FOR_DELIVERY":
      return 3; // sắp giao đến
    default:
      return 0;
  }
};

// 🧭 Thành phần chính
const OrderTracker = ({ orderId }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchOrderStatus = async () => {
    try {
      const { data } = await api.get(`/api/orders/${orderId}`);
      const currentStep = mapStatusToStep(data.orderStatus);
      setActiveStep(currentStep);
      setLoading(false);
    } catch (err) {
      console.error("Lỗi khi tải trạng thái đơn hàng:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrderStatus();
    // 🔁 Tự động cập nhật mỗi 5 giây
    const interval = setInterval(fetchOrderStatus, 5000);
    return () => clearInterval(interval);
  }, [orderId]);

  if (loading) {
    return (
      <Box sx={{ textAlign: "center", py: 5 }}>
        <CircularProgress sx={{ color: "#c1a35e" }} />
        <Typography sx={{ mt: 2, color: "#777" }}>
          Đang tải trạng thái đơn hàng...
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ width: "100%", py: 6 }}>
      <Typography
        variant="h5"
        align="center"
        sx={{
          mb: 5,
          fontWeight: 700,
          color: "#c1a35e",
          fontFamily: "'Poppins', sans-serif",
          position: "relative",
          "&::after": {
            content: '""',
            position: "absolute",
            width: "100px",
            height: "4px",
            background: "linear-gradient(90deg, #c1a35e, #b48b3c, #c1a35e)",
            bottom: -10,
            left: "50%",
            transform: "translateX(-50%)",
            borderRadius: 2,
          },
        }}
      >
        Trạng Thái Đơn Hàng
      </Typography>

      <Stepper
        alternativeLabel
        activeStep={activeStep}
        connector={<CustomConnector />}
      >
        {steps.map((step, index) => (
          <Step key={index}>
            <StepLabel
              StepIconComponent={CustomStepIcon}
              sx={{
                "& .MuiStepLabel-label": {
                  mt: 1,
                  color: index <= activeStep ? "#c1a35e" : "#9e9e9e",
                  fontWeight: index <= activeStep ? 600 : 400,
                  fontSize: "0.95rem",
                },
              }}
            >
              {step.label}
            </StepLabel>
          </Step>
        ))}
      </Stepper>
    </Box>
  );
};

export default OrderTracker;
