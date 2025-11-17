import React, { useRef, useEffect } from "react";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import HomeSectionCard from "../HomeSectionCard/HomeSectionCard";
import { Button } from "@mui/material";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import { useDispatch, useSelector } from "react-redux";
import { findProducts } from "../../../State/Product/Action";

const HomeSectionCarousel = ({ sectionName }) => {
  const carouselRef = useRef(null);
  const dispatch = useDispatch();
  const { products } = useSelector((store) => store);

  // ✅ Gọi API lấy danh sách sản phẩm khi component mount
  useEffect(() => {
    const data = {
      category: "",
      colors: [],
      sizes: [],
      minPrice: 0,
      maxPrice: 100000,
      minDiscount: 0,
      sort: "price_low",
      pageNumber: 0,
      pageSize: 10,
      stock: "",
    };
    dispatch(findProducts(data));
  }, [dispatch]);

  // ✅ Cấu hình responsive carousel
  const responsive = {
    0: { items: 1 },
    720: { items: 2 },
    1024: { items: 5 },
  };

  // ✅ Tạo danh sách item từ dữ liệu thật
  const items =
    products?.products?.content?.map((item, i) => (
      <HomeSectionCard key={i} product={item} />
    )) || [];

  // ✅ Chuyển slide
  const slidePrev = () => carouselRef.current?.slidePrev();
  const slideNext = () => carouselRef.current?.slideNext();

  return (
    <div className="border">
      <h2 className="text-2xl font-extrabold text-gray-800 py-5">
        {sectionName || "Featured Products"}
      </h2>

      <div className="relative p-5">
        {items.length > 0 ? (
          <AliceCarousel
            ref={carouselRef}
            items={items}
            disableButtonsControls
            disableDotsControls
            responsive={responsive}
          />
        ) : (
          <p className="text-center text-gray-500">Loading products...</p>
        )}

        {/* Nút Next */}
        <Button
          onClick={slideNext}
          variant="contained"
          className="z-50 bg-white"
          sx={{
            position: "absolute",
            top: "8rem",
            right: "0rem",
            transform: "translateX(50%) rotate(90deg)",
            bgcolor: "white",
            "&:hover": { bgcolor: "#ddd" },
          }}
        >
          <KeyboardArrowLeftIcon
            sx={{ transform: "rotate(90deg)", color: "black" }}
          />
        </Button>

        {/* Nút Prev */}
        <Button
          onClick={slidePrev}
          variant="contained"
          className="z-50 bg-white"
          sx={{
            position: "absolute",
            top: "8rem",
            left: "0rem",
            transform: "translateX(-50%) rotate(-90deg)",
            bgcolor: "white",
            "&:hover": { bgcolor: "#ddd" },
          }}
        >
          <KeyboardArrowLeftIcon
            sx={{ transform: "rotate(90deg)", color: "black" }}
          />
        </Button>
      </div>
    </div>
  );
};

export default HomeSectionCarousel;
