import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import MainCrosel from "../../components/HomeCarousel/MainCrosel";
import HomeSectionCarousel from "../../components/HomeSectionCarousel/HomeSectionCarousel";
import { findProducts } from "../../../State/Product/Action";

const HomePage = () => {
  const dispatch = useDispatch();

  // ✅ Gọi API lấy sản phẩm khi trang load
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
      pageSize: 50, // Lấy nhiều hơn để chia section
      stock: "",
    };
    dispatch(findProducts(data));
  }, [dispatch]);

  return (
    <div>
      {/* Carousel lớn ở đầu trang */}
      <MainCrosel />

      {/* Các section sản phẩm */}
      <div className="space-y-10 py-20 flex flex-col justify-center px-5 lg:px-10">
        <HomeSectionCarousel sectionName="Men's Shirt" />
        <HomeSectionCarousel sectionName="Men's Shoes" />
        <HomeSectionCarousel sectionName="Men's Vest" />
        <HomeSectionCarousel sectionName="Men's Jackets" />
        <HomeSectionCarousel sectionName="Women's Clothing" />
      </div>
    </div>
  );
};

export default HomePage;
