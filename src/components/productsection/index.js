// src/components/ExploreNewArrivals.js

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import axios from "axios";
import { getBaseUrl } from "@/lib/baseUrl";

export default function ExploreNewArrivals() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const baseUrl = getBaseUrl();

    const fetchProducts = async () => {
      try {
        const res = await axios.get(`${baseUrl}product/page/0&10000`, {
          withCredentials: true,
        });

        const data = res.data || [];

        // Newest first
        const sorted = data.sort((a, b) => {
          return new Date(b.createdAt) - new Date(a.createdAt);
        });

        setProducts(sorted);
        setLoading(false);
      } catch (err) {
        console.log("API Error:", err);
        setProducts([]);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Always 5 items
  const displayItems = [...products.slice(0, 5)];
  while (displayItems.length < 5) displayItems.push(null);

  const getPrice = (product) => {
    const v = product?.variations?.[0];
    if (!v?.prices) return { mrp: 0, sale: 0 };
    return {
      mrp: v.prices.mrp || 0,
      sale: v.prices.sale_rate || v.prices.mrp || 0,
    };
  };

  const getImage = (product) => {
    const v = product?.variations?.[0];
    return (
      v?.mainImage_url?.url ||
      product?.mainImage_url?.url ||
      product?.images?.[0]?.url ||
      "/placeholder.jpg"
    );
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <h3 className="text-4xl  mb-12 text-black">
          Explore New Arrivals
        </h3>

        {loading ? (
          // Loading Skeleton
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-3xl shadow-md p-6 animate-pulse"
              >
                <div className="bg-gray-200 h-64 rounded-2xl mb-4"></div>
                <div className="h-5 bg-gray-200 rounded w-4/5 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-3/5"></div>
              </div>
            ))}
          </div>
        ) : (
          // Actual Cards
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
            {displayItems.map((product, index) => {
              if (!product) {
                return (
                  <div
                    key={index}
                    className="bg-gray-100 border border-gray-300 rounded-3xl h-[450px] flex items-center justify-center text-gray-400 text-xl font-medium"
                  >
                    More Coming Soon
                  </div>
                );
              }

              const price = getPrice(product);
              const imageUrl = getImage(product);

              return (
                <Link
                  key={product._id}
                  href={`/product/${product._id}/${product.slug || ""}`}
                >
                  <div className="w-full bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-200 transition-all duration-300 hover:shadow-2xl hover:-translate-y-3">
                    {/* IMAGE SECTION */}
                    <div className="p-10 bg-gray-50 h-[260px] flex items-center justify-center">
                      <Image
                        src={imageUrl}
                        alt={product.name}
                        width={260}
                        height={260}
                        className="object-contain mx-auto hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* CONTENT SECTION */}
                    <div className="p-5 text-center border-t border-gray-200">
                      {/* Rating */}
                      <div className="flex justify-center gap-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <span
                            key={i}
                            className={`text-yellow-400 text-lg ${
                              i < 4 ? "" : "opacity-40"
                            }`}
                          >
                            ★
                          </span>
                        ))}
                      </div>

                      {/* Name */}
                      <h5 className="font-semibold text-gray-900 text-lg line-clamp-2 leading-snug min-h-14 mb-4">
                        {product.name}
                      </h5>

                      {/* Pricing */}
                      <span className="text-gray-600 text-sm">
                        MRP: <span className="line-through">₹{price.mrp}</span>
                      </span>

                      <p className="text-xl font-bold text-gray-900 mt-1">
                        Sale Price: ₹{price.sale}
                      </p>

                      {/* Buttons */}
                      <div className="flex gap-3 mt-5">
                        <button className="flex-1 h-8 bg-[#0069b3] text-white rounded-xl font-semibold hover:bg-[#005294] transition shadow-lg text-sm">
                          BUY NOW
                        </button>

                        <button className="flex-1 h-8 border-2 border-[#0069b3] text-[#0069b3] rounded-xl font-semibold hover:bg-[#0069b3] hover:text-white transition text-sm">
                          ADD IN CART
                        </button>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
