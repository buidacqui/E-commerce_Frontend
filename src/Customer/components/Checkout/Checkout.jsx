import * as React from "react";
import {
  Box,
  Stepper,
  Step,
  StepLabel,
  Button,
  Typography,
  Paper,
  Snackbar,
  Alert,
  styled,
  StepConnector,
  keyframes,
} from "@mui/material";
import {
  ShoppingCart,
  ListAlt,
  Home,
  Payment,
} from "@mui/icons-material";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import OrderSummary from "./OrderSummary";
import DeliveryAddressForm from "./DeliveryAddressForm";
import Cart from "../Cart/Cart";
import AuthModal from "../../Auth/AuthModal";

// 🌟 Danh sách bước và icon tương ứng
const steps = [
  { label: "Đặt hàng", icon: ShoppingCart },
  { label: "Tóm tắt đơn hàng", icon: ListAlt },
  { label: "Địa chỉ giao hàng", icon: Home },
  { label: "Thanh toán", icon: Payment },
];

// ✨ Animation nhấp nháy
const pulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(193,163,94,0.4); }
  70% { box-shadow: 0 0 0 12px rgba(193,163,94,0); }
  100% { box-shadow: 0 0 0 0 rgba(193,163,94,0); }
`;

// 🌈 Custom Connector vàng đồng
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

// 💡 Custom Icon tròn từng bước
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

const CustomStepIcon = (props) => {
  const { active, completed, className, icon } = props;
  const IconComponent = steps[icon - 1].icon;
  return (
    <CustomStepIconRoot ownerState={{ completed, active }} className={className}>
      <IconComponent />
    </CustomStepIconRoot>
  );
};

export default function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();
  const querySearch = new URLSearchParams(location.search);
  const step = parseInt(querySearch.get("step") || 1);
  const { auth } = useSelector((state) => state);
  const address = useSelector((state) => state.address?.selectedAddress);

  const [openAuth, setOpenAuth] = React.useState(false);
  const [notify, setNotify] = React.useState({
    open: false,
    message: "",
    type: "info",
  });

  const showNotify = (message, type = "info") => {
    setNotify({ open: true, message, type });
  };
  const handleCloseNotify = () => setNotify({ ...notify, open: false });

  // Khi đăng nhập xong từ modal → sang bước 2
  React.useEffect(() => {
    if (auth.jwt && openAuth && step === 1) {
      setOpenAuth(false);
      setTimeout(() => navigate("/checkout?step=2"), 1000);
    }
  }, [auth.jwt, openAuth, step, navigate]);

  // Xử lý Tiếp tục
  const handleNext = () => {
    const nextStep = step + 1;

    if (step === 1 && !auth.user) {
      showNotify("Vui lòng đăng nhập để mua hàng bạn bé 💛", "warning");
      setOpenAuth(true);
      return;
    }
    if (step === 2 && (!address || !address.street || !address.city)) {
      showNotify("Vui lòng xác nhận địa chỉ giao hàng bạn nhé 💌", "warning");
      return;
    }

    if (nextStep < steps.length) navigate(`?step=${nextStep}`);
  };

  // Xử lý Quay lại
  const handleBack = () => {
    const prevStep = step - 1;
    if (step === 2) navigate("/checkout?step=1");
    else if (step > 1) navigate(`/checkout?step=${prevStep}`);
  };

  return (
    <Box
      sx={{
        px: { xs: 2, md: 10 },
        py: 6,
        minHeight: "100vh",
        backgroundColor: "#fffaf0",
      }}
    >
      {/* Tiêu đề */}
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
        Tiến Trình Mua Hàng
      </Typography>

      {/* Stepper */}
      <Paper
        elevation={3}
        sx={{
          borderRadius: 3,
          p: { xs: 2, md: 4 },
          backgroundColor: "white",
          mb: 6,
        }}
      >
        <Stepper
          activeStep={step}
          alternativeLabel
          connector={<CustomConnector />}
        >
          {steps.map((item, index) => (
            <Step key={index}>
              <StepLabel
                StepIconComponent={CustomStepIcon}
                sx={{
                  "& .MuiStepLabel-label": {
                    mt: 1,
                    color: index <= step ? "#c1a35e" : "#9e9e9e",
                    fontWeight: index <= step ? 600 : 400,
                    fontSize: "0.95rem",
                  },
                }}
              >
                {item.label}
              </StepLabel>
            </Step>
          ))}
        </Stepper>
      </Paper>

      {/* Nội dung từng bước */}
      <Box sx={{ mt: 4 }}>
        {step === 1 ? (
          <Cart />
        ) : step === 2 ? (
          <DeliveryAddressForm />
        ) : step === 3 ? (
          <OrderSummary />
        ) : (
          <Typography align="center" sx={{ mt: 10, color: "#777" }}>
            Vui lòng đăng nhập để tiếp tục thanh toán.
          </Typography>
        )}
      </Box>

      {/* Nút điều hướng */}
      <Box sx={{ display: "flex", justifyContent: "space-between", mt: 6 }}>
        <Button
          variant="outlined"
          onClick={handleBack}
          sx={{
            borderColor: "#c1a35e",
            color: "#c1a35e",
            fontWeight: "bold",
            borderRadius: 2,
            px: 4,
            py: 1.2,
            "&:hover": { backgroundColor: "#c1a35e", color: "white" },
          }}
        >
          Quay lại
        </Button>

        <Button
          variant="contained"
          onClick={handleNext}
          disabled={step === steps.length - 1}
          sx={{
            bgcolor: "#c1a35e",
            "&:hover": { bgcolor: "#b08e4a" },
            color: "white",
            fontWeight: "bold",
            borderRadius: 2,
            px: 4,
            py: 1.2,
          }}
        >
          Tiếp tục
        </Button>
      </Box>

      {/* Modal đăng nhập */}
      <AuthModal open={openAuth} handleClose={() => setOpenAuth(false)} />

      {/* Snackbar thông báo */}
      <Snackbar
        open={notify.open}
        autoHideDuration={4000}
        onClose={handleCloseNotify}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={handleCloseNotify}
          severity={notify.type}
          variant="filled"
          sx={{
            fontSize: "1rem",
            fontWeight: 500,
            px: 3,
            py: 2,
            borderRadius: "16px",
            minWidth: "360px",
            textAlign: "center",
            background:
              notify.type === "warning"
                ? "linear-gradient(90deg, #FFB75E, #ED8F03)"
                : "linear-gradient(90deg, #c1a35e, #b48b3c, #c1a35e)",
            color: "#fff",
            boxShadow: "0 8px 30px rgba(0,0,0,0.25)",
          }}
        >
          {notify.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
