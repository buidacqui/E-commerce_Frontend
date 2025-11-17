import { Box, Modal, Snackbar, Alert } from "@mui/material";
import React, { useState, useEffect } from "react";
import RegisterForm from "./RegisterForm";
import LoginForm from "./LoginForm";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  outline: "none",
};

const AuthModal = ({ handleClose, open, initialMode = "login" }) => {
  const [authMode, setAuthMode] = useState(initialMode);
  const [notify, setNotify] = useState({
    open: false,
    message: "",
    type: "info",
  });

  useEffect(() => {
    setAuthMode(initialMode);
  }, [initialMode]);

  const showNotify = (message, type = "info") => {
    setNotify({ open: true, message, type });
  };

  const handleCloseNotify = () => setNotify({ ...notify, open: false });

  return (
    <>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
        sx={{
          backdropFilter: "blur(4px)",
          backgroundColor: "rgba(0,0,0,0.3)",
        }}
      >
        <Box sx={style}>
          {authMode === "login" ? (
          <LoginForm onNotify={showNotify} setAuthMode={setAuthMode} />
          ) : (
            <RegisterForm onNotify={showNotify} setAuthMode={setAuthMode} />
          )}
        </Box>
      </Modal>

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
              notify.type === "success"
                ? "linear-gradient(90deg, #c1a35e, #4A00E0)"
                : notify.type === "warning"
                ? "linear-gradient(90deg, #FFB75E, #ED8F03)"
                : notify.type === "error"
                ? "linear-gradient(90deg, #f85032, #e73827)"
                : "linear-gradient(90deg, #2193b0, #6dd5ed)",
            color: "#fff",
          }}
        >
          {notify.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default AuthModal;
