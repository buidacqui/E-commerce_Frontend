import React from "react";
import { Grid, Typography, Link, Box } from "@mui/material";

const Footer = () => {
  const linkStyle = {
    display: "block",
    marginBottom: "10px",
    lineHeight: "1.9",
    color: "#d1d5db",
    textDecoration: "none",
    fontSize: "0.95rem",
    transition: "color 0.3s ease",
    "&:hover": { color: "#c1a35e" }, // vàng sang trọng
  };

  return (
    <Box sx={{ backgroundColor: "#111", color: "white", mt: 10 }}>
      <Grid
        container
        spacing={6}
        justifyContent="space-between"
        alignItems="flex-start"
        sx={{
          py: 8,
          px: { xs: 3, sm: 8, md: 14 },
          width: "100%",
          margin: "0 auto",
        }}
      >
        {/* Cột 1 */}
        <Grid item xs={12} sm={6} md={3}>
          <Typography
            variant="h5"
            sx={{ pb: 3, fontWeight: "bold", color: "#c1a35e", fontSize: "1.4rem" }}
          >
            Về Q-Boutique
          </Typography>
          {["Giới thiệu", "Câu chuyện thương hiệu", "Tin tức", "Tuyển dụng"].map(
            (item, idx) => (
              <Link key={idx} href="#" sx={linkStyle}>
                {item}
              </Link>
            )
          )}
        </Grid>

        {/* Cột 2 */}
        <Grid item xs={12} sm={6} md={3}>
          <Typography
            variant="h5"
            sx={{ pb: 3, fontWeight: "bold", color: "#c1a35e", fontSize: "1.4rem" }}
          >
            Hỗ trợ khách hàng
          </Typography>
          {[
            "Hướng dẫn mua hàng",
            "Chính sách đổi trả",
            "Chính sách giao hàng",
            "Liên hệ hỗ trợ",
          ].map((item, idx) => (
            <Link key={idx} href="#" sx={linkStyle}>
              {item}
            </Link>
          ))}
        </Grid>

        {/* Cột 3 */}
        <Grid item xs={12} sm={6} md={3}>
          <Typography
            variant="h5"
            sx={{ pb: 3, fontWeight: "bold", color: "#c1a35e", fontSize: "1.4rem" }}
          >
            Khám phá
          </Typography>
          {["Sản phẩm mới", "Bộ sưu tập", "Khuyến mãi", "Xu hướng"].map(
            (item, idx) => (
              <Link key={idx} href="#" sx={linkStyle}>
                {item}
              </Link>
            )
          )}
        </Grid>

        {/* Cột 4 */}
        <Grid item xs={12} sm={6} md={3}>
          <Typography
            variant="h5"
            sx={{ pb: 3, fontWeight: "bold", color: "#c1a35e", fontSize: "1.4rem" }}
          >
            Chính sách & Pháp lý
          </Typography>
          {["Điều khoản sử dụng", "Chính sách bảo mật", "Khiếu nại"].map(
            (item, idx) => (
              <Link key={idx} href="#" sx={linkStyle}>
                {item}
              </Link>
            )
          )}
        </Grid>
      </Grid>

      {/* Phần cuối */}
      <Box
        sx={{
          textAlign: "center",
          borderTop: "1px solid #333",
          py: 4,
          fontSize: "0.9rem",
        }}
      >
        <Typography variant="body2" sx={{ color: "#ccc" }}>
          © 2025 <span style={{ color: "#c1a35e", fontWeight: "bold" }}>Q-Boutique</span>.
          Tất cả các quyền được bảo lưu.
        </Typography>
        <Typography variant="body2" sx={{ color: "#aaa", mt: 1 }}>
          Thiết kế bởi ❤️ Q-Team | Biểu tượng từ{" "}
          <Link
            href="https://www.freepik.com"
            color="#c1a35e"
            underline="hover"
          >
            Freepik
          </Link>{" "}
          &{" "}
          <Link
            href="https://www.flaticon.com/"
            color="#c1a35e"
            underline="hover"
          >
            Flaticon
          </Link>
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;
