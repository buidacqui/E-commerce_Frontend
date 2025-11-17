import React, { useState } from "react";
import {
  Button,
  Grid,
  TextField,
  Typography,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Paper,
} from "@mui/material";
import { useDispatch } from "react-redux";
import { createProduct } from "../../State/Product/Action";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const initialSizes = [
  { name: "S", quantity: 0 },
  { name: "M", quantity: 0 },
  { name: "L", quantity: 0 },
];

const categories = {
  Men: {
    Tops: ["Shirt", "Vest", "Jackets", "Hoodies"],
    Bottoms: ["Jeans", "Pants", "Shorts"],
  },
  Women: {
    Tops_Women: ["TShirt", "Dress", "Hoodies_Women"],
  },
};

const CreateProductForm = ({ onSuccess }) => {
  const dispatch = useDispatch();
  const [productData, setProductData] = useState({
    imageUrl: "",
    brand: "",
    title: "",
    color: "",
    discountedPrice: "",
    price: "",
    discountPersent: "",
    size: initialSizes,
    quantity: "",
    topLavelCategory: "",
    secondLavelCategory: "",
    thirdLavelCategory: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProductData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSizeChange = (e, index) => {
    const { name, value } = e.target;
    const sizes = [...productData.size];
    sizes[index][name === "size_quantity" ? "quantity" : name] = value;
    setProductData((prev) => ({ ...prev, size: sizes }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await dispatch(createProduct(productData));
      toast.success("🎉 Thêm sản phẩm thành công!", { autoClose: 2000 });
      if (onSuccess) onSuccess();
    } catch (err) {
      toast.error("❌ Thêm sản phẩm thất bại!");
      console.error(err);
    }
  };

  return (
    <Paper
      elevation={6}
      sx={{
        p: 5,
        maxWidth: 900,
        mx: "auto",
        mt: 3,
        borderRadius: 3,
        backgroundColor: "#fff",
      }}
    >
      <Typography
        variant="h4"
        align="center"
        fontWeight={600}
        gutterBottom
        sx={{ color: "#333" }}
      >
        🛍️ Thêm Sản Phẩm Mới
      </Typography>

      <form onSubmit={handleSubmit}>
        <Grid container spacing={3}>
          {/* Hình ảnh */}
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Đường dẫn hình ảnh (URL)"
              name="imageUrl"
              value={productData.imageUrl}
              onChange={handleChange}
              variant="outlined"
            />
          </Grid>

          {/* Thương hiệu & Tên */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Thương hiệu"
              name="brand"
              value={productData.brand}
              onChange={handleChange}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Tên sản phẩm"
              name="title"
              value={productData.title}
              onChange={handleChange}
            />
          </Grid>

          {/* Màu sắc & Số lượng */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Màu sắc"
              name="color"
              value={productData.color}
              onChange={handleChange}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Số lượng tổng"
              name="quantity"
              value={productData.quantity}
              onChange={handleChange}
              type="number"
            />
          </Grid>

          {/* Giá */}
          <Grid item xs={12} sm={4}>
            <TextField
              fullWidth
              label="Giá gốc"
              name="price"
              value={productData.price}
              onChange={handleChange}
              type="number"
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField
              fullWidth
              label="Giá khuyến mãi"
              name="discountedPrice"
              value={productData.discountedPrice}
              onChange={handleChange}
              type="number"
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField
              fullWidth
              label="Phần trăm giảm (%)"
              name="discountPersent"
              value={productData.discountPersent}
              onChange={handleChange}
              type="number"
            />
          </Grid>

          {/* Danh mục */}
          <Grid item xs={12} sm={4}>
            <FormControl fullWidth>
              <InputLabel>Danh mục cấp 1</InputLabel>
              <Select
                name="topLavelCategory"
                value={productData.topLavelCategory}
                onChange={(e) => {
                  handleChange(e);
                  setProductData((prev) => ({
                    ...prev,
                    secondLavelCategory: "",
                    thirdLavelCategory: "",
                  }));
                }}
              >
                {Object.keys(categories).map((key) => (
                  <MenuItem key={key} value={key}>
                    {key}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={4}>
            <FormControl
              fullWidth
              disabled={!productData.topLavelCategory}
            >
              <InputLabel>Danh mục cấp 2</InputLabel>
              <Select
                name="secondLavelCategory"
                value={productData.secondLavelCategory}
                onChange={(e) => {
                  handleChange(e);
                  setProductData((prev) => ({
                    ...prev,
                    thirdLavelCategory: "",
                  }));
                }}
              >
                {productData.topLavelCategory &&
                  Object.keys(categories[productData.topLavelCategory]).map(
                    (key) => (
                      <MenuItem key={key} value={key}>
                        {key}
                      </MenuItem>
                    )
                  )}
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={4}>
            <FormControl
              fullWidth
              disabled={!productData.secondLavelCategory}
            >
              <InputLabel>Danh mục cấp 3</InputLabel>
              <Select
                name="thirdLavelCategory"
                value={productData.thirdLavelCategory}
                onChange={handleChange}
              >
                {productData.topLavelCategory &&
                  productData.secondLavelCategory &&
                  categories[productData.topLavelCategory][
                    productData.secondLavelCategory
                  ].map((item) => (
                    <MenuItem key={item} value={item}>
                      {item}
                    </MenuItem>
                  ))}
              </Select>
            </FormControl>
          </Grid>

          {/* Mô tả */}
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Mô tả sản phẩm"
              name="description"
              multiline
              rows={3}
              value={productData.description}
              onChange={handleChange}
            />
          </Grid>

          {/* Size */}
          {productData.size.map((size, i) => (
            <Grid container item spacing={2} key={i}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Tên kích thước"
                  value={size.name}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Số lượng theo size"
                  name="size_quantity"
                  value={size.quantity}
                  type="number"
                  onChange={(e) => handleSizeChange(e, i)}
                />
              </Grid>
            </Grid>
          ))}

          {/* Nút */}
          <Grid item xs={12}>
            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              sx={{
                backgroundColor: "#1976d2",
                py: 1.5,
                fontWeight: "bold",
                fontSize: "1rem",
                borderRadius: 2,
                "&:hover": { backgroundColor: "#125ea3" },
              }}
            >
              ➕ Thêm Sản Phẩm
            </Button>
          </Grid>
        </Grid>
      </form>
    </Paper>
  );
};

export default CreateProductForm;
