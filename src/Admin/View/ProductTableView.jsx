import {
  Paper,
  TableBody,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  Avatar,
  Button
} from "@mui/material";
import React from "react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux"; 
import { findProducts } from "../../State/Product/Action";
import { Card, CardHeader } from "@mui/material";
import { deleteProduct } from "../../State/Product/Action";
const ProductsTable = () => {
  const dispatch = useDispatch();
  const { products } = useSelector((store) => store);


  useEffect(() => {
    const data = {
      category: "",
      colors: [],
      sizes: [],
      minPrice: 0,    
      maxPrice: 10000000,     
      minDiscount: 0,  
      sort: "price_low",
      pageNumber: 0,
      pageSize: 10,
      stock: "",
    };
    dispatch(findProducts(data));
  }, [products.deletedProduct]);
  return (
    <div className="p-5">
          <Card className="mt-2 bg-[#1b1b1b]">
            <CardHeader title="Tất cả sản phẩm" />
    
            <TableContainer component={Paper}>
              <Table sx={{ minWidth: 650 }} aria-label="simple table">
                <TableHead>
                  <TableRow>
                    <TableCell>Hình ảnh</TableCell>
                    <TableCell align="left">Tên sản phẩm</TableCell>
                    <TableCell align="left">Danh mục</TableCell>
                    <TableCell align="left">Giá</TableCell>
                    <TableCell align="left">Số lượng</TableCell>
                  </TableRow>
                </TableHead>
    
                <TableBody>
                  {products?.products?.content?.map((item) => (
                    <TableRow
                      key={item.id}
                      sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                    >
                      <TableCell align="left">
                        <Avatar src={item.imageUrl} alt={item.title} />
                      </TableCell>
    
                      <TableCell component="th" scope="row">
                        {item.title}
                      </TableCell>
    
                      {/* ✅ Hiển thị danh mục theo 3 cấp giống CreateProduct */}
                     <TableCell align="left">
                    <span style={{ 
                      backgroundColor: "#f5f5f5",
                      padding: "4px 10px",
                      borderRadius: "8px",
                      color: "#333",
                      fontWeight: 500,
                      fontSize: "0.9rem"
                    }}>
                      {[
                        item?.category?.parentCategory?.parentCategory?.name,
                        item?.category?.parentCategory?.name,
                        item?.category?.name,
                      ]
                        .filter(Boolean)
                        .join(" / ")}
                    </span>
                  </TableCell>
    
    
    
    
    
                      <TableCell align="left">
                        {item.discountedPrice
                          ? `${item.discountedPrice}₫`
                          : `${item.price}₫`}
                      </TableCell>
    
                      <TableCell align="left">{item.quantity}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Card>
        </div>
  );
};

export default ProductsTable;
