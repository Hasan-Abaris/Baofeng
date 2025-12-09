"use client";
import Image from "next/image";

export default function CategorySection() {
  const categories = [
    { href: "/product/category/1/Licence-Free-walkie-talkie", img: "https://baofengradios.s3.ap-south-1.amazonaws.com/image-1763810671073.jpg" },
    { href: "/product/category/2/UVSeries", img: "https://baofengradios.s3.ap-south-1.amazonaws.com/image-1763809493128.jpg" },
    { href: "/product/category/3/GTSeries", img: "https://res.cloudinary.com/duncu6k7b/image/upload/v1761218733/yrupxvxurggiw9b6ez4g.png" },
    { href: "/product/category/4/microphones-walkie-talkie", img: "https://res.cloudinary.com/duncu6k7b/image/upload/v1761226373/oiv7rqqjg5zzxrvt5juf.png" },
    { href: "/product/category/8/battery-walkie-talkie", img: "https://res.cloudinary.com/duncu6k7b/image/upload/v1761227163/zq6i3h9etl1yhdvfnc6x.png" },
    { href: "/product/category/9/cable", img: "https://res.cloudinary.com/duncu6k7b/image/upload/v1761227335/k2nzydsjjtoddzxtgkbo.png" },
    { href: "/product/category/10/Walkie-Talkie-Charger", img: "https://res.cloudinary.com/duncu6k7b/image/upload/v1761226892/asjvyl6x2ask7kvjacea.jpg" },
    { href: "/product/category/11/Licence-Walkie-Talkie", img: "https://baofengradios.s3.ap-south-1.amazonaws.com/image-1763536553032.jpeg" },
    { href: "/product/category/12/Baofeng-Walkie-Talkie", img: "https://baofengradios.s3.ap-south-1.amazonaws.com/image-1763109577758.png" },
    { href: "/product/category/13/Baofeng-Walkie-Talkie-Accessories", img: "https://res.cloudinary.com/duncu6k7b/image/upload/v1761290264/t31dj7hyr1mg8sbjjpig.jpg" },
  ];

  return (
    <section className="py-4">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <a key={i} href={cat.href}>
              <div className="bg-gray-200 rounded-3xl p-4 flex justify-center items-center h-44 sm:h-52 md:h-56 overflow-hidden">

                {/* IMAGE */}
                <div className="relative w-full h-full transition-all duration-300 grayscale hover:grayscale-0">
                  <Image
                    src={cat.img}
                    alt="Category banner"
                    fill
                    className="object-contain transition-transform duration-300 hover:scale-105"
                  />
                </div>

              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
