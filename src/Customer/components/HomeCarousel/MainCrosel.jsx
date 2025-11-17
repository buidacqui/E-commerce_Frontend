import React from 'react'
import 'react-alice-carousel/lib/alice-carousel.css';
import AliceCarousel from 'react-alice-carousel';
import { MainCarouselData } from './MainCarouselData';

const MainCrosel = () => {

    const items = MainCarouselData.map((item, i) => (
  <img
    key={i}
    className="w-full h-[calc(100vh-120px)] object-cover m-0 p-0 cursor-pointer"
    role="presentation"
    src={item.image}
    alt={`slide-${i}`}
  />
));


        
    return (
        <div className="relative w-full">
    <AliceCarousel
      items={items}
      disableButtonsControls
      disableDotsControls
      autoPlay
      autoPlayInterval={1500}
      infinite   // 🔥 Thêm dòng này
      animationDuration={1000} // (tuỳ chọn) làm mượt hơn
      animationType="fadeout"  // (tuỳ chọn) hiệu ứng chuyển slide mềm mại
    />
  </div>
    )
}

export default MainCrosel
