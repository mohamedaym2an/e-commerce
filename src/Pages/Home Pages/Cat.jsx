import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

export default function CategoriesSlider() {
  const categories = [
    { name: "Mobiles", img: "/1681511156008.png" },
    { name: "Electronics", img: "/1681511121316.png" },
    { name: "Music", img: "/images.jpeg" },
    { name: "Men's Fashion", img: "/1681511865180.jpeg" },
    { name: "Women's Fashion", img: "/download (2).jpeg" },
    { name: "SuperMarket", img: "/images (1).jpeg" },
    { name: "Mobiles", img: "/1681511156008.png" },
    { name: "Electronics", img: "/1681511121316.png" },
    { name: "Music", img: "/images.jpeg" },
    { name: "Men's Fashion", img: "/1681511865180.jpeg" },
    { name: "Women's Fashion", img: "/download (2).jpeg" },
    { name: "SuperMarket", img: "/images (1).jpeg" },
   
  ];

  return (
    <div className="p-6">
      <Swiper
        modules={[Navigation]}
        navigation
        spaceBetween={20}
        breakpoints={{
          320: { slidesPerView: 2 },   // موبايل
          640: { slidesPerView: 3 },   // تابلت
          1024: { slidesPerView: 6 },  // شاشات كبيرة
        }}
      >
        {categories.map((cat, i) => (
          <SwiperSlide key={i}>
            <div className="flex flex-col items-center text-center">
              <img
                src={cat.img}
                alt={cat.name}
                className="w-[120px] h-[120px] object-cover rounded-lg"
              />
              <p className="mt-2 text-sm font-medium">{cat.name}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
