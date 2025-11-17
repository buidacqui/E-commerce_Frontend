import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Button,
  styled,
  Box,
} from "@mui/material";

// === Styled components ===
const TriangleImg = styled("div")({
  position: "absolute",
  right: 0,
  bottom: 0,
  width: 0,
  height: 0,
  borderLeft: "100px solid transparent",
  borderTop: "100px solid #f5f5f5",
  opacity: 0.8,
});

const TrophyImg = styled("img")({
  position: "absolute",
  right: 30,
  bottom: 15,
  height: 95,
  mixBlendMode: "screen",
  opacity: 0.9,
});

const GradientCard = styled(Card)(({ theme }) => ({
  position: "relative",
  overflow: "hidden",
  background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
  boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
  borderRadius: "20px",
  transition: "transform 0.25s ease, box-shadow 0.25s ease",
  "&:hover": {
    transform: "translateY(-3px)",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
  },
}));

// === Main component ===
const Achivement = () => {
  return (
    <GradientCard>
      <CardContent sx={{ p: 4, position: "relative" }}>
        <Typography
          variant="h6"
          sx={{ fontWeight: 600, letterSpacing: ".3px", color: "#333" }}
        >
          🛍️ Shop With Q-Boutique
        </Typography>

        <Typography variant="body2" sx={{ color: "gray", mt: 0.5 }}>
          Congratulations 🎉
        </Typography>

        <Typography
          variant="h4"
          sx={{
            my: 3,
            fontWeight: 700,
            color: "#1976d2",
            textShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          420.8k
        </Typography>

        <Button
          size="medium"
          variant="contained"
          sx={{
            borderRadius: "30px",
            px: 3,
            py: 0.8,
            fontWeight: 600,
            textTransform: "none",
            background: "linear-gradient(90deg, #1976d2, #42a5f5)",
            boxShadow: "0 4px 10px rgba(25,118,210,0.3)",
            "&:hover": {
              background: "linear-gradient(90deg, #1565c0, #2196f3)",
            },
          }}
        >
          View Sales
        </Button>

        <TriangleImg />
        <TrophyImg
          src="https://gallery.yopriceville.com/var/resizes/Free-Clipart-Pictures/Trophy-and-Medals-PNG/Gold_Trophy_Cup_Award_Transparent_PNG_Clip_Art_Image.png?m=1629819083"
          alt="Trophy"
        />
      </CardContent>
    </GradientCard>
  );
};

export default Achivement;
