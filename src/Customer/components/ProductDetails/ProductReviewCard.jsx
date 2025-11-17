import { Rating } from "@mui/material";
import React from "react";
import Grid from "@mui/material/Grid";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";

const ProductReviewCard = () => {
  return (
    <div>
      <Grid container spacing={2} gap={3}>
        <Grid item xs={1}>
          <Box>
            <Avatar
              className="text-white"
              sx={{ width: 56, height: 56, bgcolor: "#9155fd" }}>
              R
            </Avatar>
          </Box>
        </Grid>

        <Grid item xs={9}>
          <div className="space-y-2">
            <div>
              <p className="font-semibold text-lg">Quí</p>
              <p className="opacity-70">7/5/2004</p>
            </div>
          </div>
          <Rating value={4.5} name="half-rating" readOnly precision={.5}/>
            <p>Nice</p>
        </Grid>
      </Grid>
    </div>
  );
};

export default ProductReviewCard;
