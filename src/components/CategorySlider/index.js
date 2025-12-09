"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";

const categories = [
  {
    name: "Licence Radios",
    img: "https://baofengradios.s3.ap-south-1.amazonaws.com/image-1763639247368.jpeg",
    url: "/product/category/11/Licence-Walkie-Talkie",
  },
  {
    name: "Charger",
    img: "https://res.cloudinary.com/duncu6k7b/image/upload/v1761226898/bjsrbyqtpohhvhafhgj3.jpg",
    url: "/product/category/10/Walkie-Talkie-Charger",
  },
  {
    name: "Cables",
    img: "https://res.cloudinary.com/duncu6k7b/image/upload/v1761227342/r6f4s8i5armlpl8xqjcm.png",
    url: "/product/category/9/cable",
  },
  {
    name: "Battery",
    img: "https://res.cloudinary.com/duncu6k7b/image/upload/v1761227173/m9lskeq3nbzewgzb4p8m.png",
    url: "/product/category/8/battery-walkie-talkie",
  },
  {
    name: "Microphones",
    img: "https://res.cloudinary.com/duncu6k7b/image/upload/v1761226389/kbeiiapftt137eebrrj0.png",
    url: "/product/category/4/microphones-walkie-talkie",
  },
  {
    name: "GT Series",
    img: "https://res.cloudinary.com/duncu6k7b/image/upload/v1761218754/kjkb0rgklq5ms1noquxx.png",
    url: "/product/category/3/GTSeries",
  },
  {
    name: "UV Series",
    img: "https://res.cloudinary.com/duncu6k7b/image/upload/v1761218358/yexu14jij84gcxklygug.png",
    url: "/product/category/2/UVSeries",
  },
  {
    name: "License Free",
    img: "https://baofengradios.s3.ap-south-1.amazonaws.com/image-1763553994186.jpeg",
    url: "/product/category/1/Licence-Free-walkie-talkie",
  },
];

export default function CategorySlider() {
  return (
    <section className="py-10 bg-white">
      <div className="container mx-auto px-4">
        <h3 className="text-xl font-semibold mb-6">Shop by Categories</h3>

        <Swiper
          modules={[Navigation]}
          spaceBetween={18}
          slidesPerView={2.3}
          navigation
          breakpoints={{
            640: { slidesPerView: 3.5 },
            768: { slidesPerView: 4.5 },
            1024: { slidesPerView: 6 },
          }}
        >
          {categories.map((cat, index) => (
            <SwiperSlide key={index}>
              <a
                href={cat.url}
                className="block p-3 shadow-md rounded-xl bg-white hover:shadow-lg transition"
              >
                <div className="w-full h-24 bg-gray-100 rounded-md overflow-hidden flex items-center justify-center">
                  <img
                    src={cat.img}
                    alt={cat.name}
                    className="object-contain w-full h-full"
                  />
                </div>

                <h5
                  className="mt-2 text-center font-medium border border-blue-600 
                  rounded-lg hover:bg-blue-950 hover:text-white transition px-2 py-1"
                >
                  {cat.name}
                </h5>
              </a>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
