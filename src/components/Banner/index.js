"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const slides = [
  "https://baofengradios.s3.ap-south-1.amazonaws.com/image-1763706388939.jpg",
  "https://baofengradios.s3.ap-south-1.amazonaws.com/image-1763555693808.jpg",
  "https://baofengradios.s3.ap-south-1.amazonaws.com/image-1763555719862.jpg",
  "https://baofengradios.s3.ap-south-1.amazonaws.com/image-1763705628969.jpg",
  "https://baofengradios.s3.ap-south-1.amazonaws.com/image-1763555817292.jpg",
  "https://baofengradios.s3.ap-south-1.amazonaws.com/image-1763555853223.jpg",
  "https://baofengradios.s3.ap-south-1.amazonaws.com/image-1763705993664.jpg",
  "https://baofengradios.s3.ap-south-1.amazonaws.com/image-1763706184131.jpg",
  "https://baofengradios.s3.ap-south-1.amazonaws.com/image-1763706300244.jpg",
  "https://baofengradios.s3.ap-south-1.amazonaws.com/image-1763706349776.jpg",
];

export default function BannerSlider() {
  return (
    <section className="bannerSection w-full">
      <Swiper
        modules={[Navigation, Autoplay]}
        navigation
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        loop
        slidesPerView={1}
        className="w-full h-[550px]"
      >
        {slides.map((img, index) => (
          <SwiperSlide key={index}>
            <div
              className="w-full h-[550px] bg-cover bg-center relative flex items-center"
              style={{ backgroundImage: `url(${img})` }}
            >
              <div className="container mx-auto px-4">
                <div className="bg-black/40 p-6 max-w-lg rounded-lg text-white">
                  <p className="mb-3">
                    Our products are used to enhance or alter the appearance of 
                    the face, body, or skin for aesthetic purposes.
                  </p>
                  <a
                    href="/"
                    className="commonButton bg-white text-black px-5 py-2 rounded-md inline-block"
                  >
                    See All Collection
                  </a>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
