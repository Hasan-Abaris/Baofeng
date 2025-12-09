"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import axios from "axios";
import { getBaseUrl } from "@/lib/baseUrl";

// Icons
import { FaFacebookF, FaMapMarkerAlt } from "react-icons/fa";
import { BsWhatsapp, BsInstagram } from "react-icons/bs";
import { MdCall } from "react-icons/md";
import { HiMail } from "react-icons/hi";
import { GoArrowUpRight } from "react-icons/go";

export default function Footer() {
  const [categories, setCategories] = useState([]);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [contactInfo, setContactInfo] = useState({
    location: "Unit No. 461, Tower B1, Spaze i-Tech Park, Sector 49, Gurgaon-122018",
    phoneNo: "+91-9810341423",
    email: "rizwan@adamclick.com",
  });

  useEffect(() => {
    const BASE_URL = getBaseUrl();

    const fetchCategories = async () => {
      try {
        const res = await axios.get(`${BASE_URL}category/public`, { withCredentials: true });
        setCategories(res.data || []);
      } catch (err) {
        console.log("Categories failed");
      }
    };

    const fetchContact = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`${BASE_URL}adminWeb_footer/get`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const d = res.data;
        setContactInfo({
          location: d.contact_info?.location || contactInfo.location,
          phoneNo: d.contact_info?.phoneNo || contactInfo.phoneNo,
          email: d.contact_info?.email || contactInfo.email,
        });
      } catch (err) {}
    };

    fetchCategories();
    fetchContact();
  }, []);

  const submitNewsletter = async () => {
    if (!newsletterEmail.trim()) return alert("Please enter your email");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail)) return alert("Invalid email");

    try {
      await axios.post(`${getBaseUrl()}newsletter/add_newsletter`, { email: newsletterEmail });
      setNewsletterEmail("");
      alert("Subscribed Successfully!");
    } catch {
      alert("Failed. Try again.");
    }
  };

  const year = new Date().getFullYear();

  return (
    <footer
      className="bg-white text-black py-12 border-t"
      style={{
        fontFamily: "'Albert Sans', sans-serif",
        fontSize: "16px",
        lineHeight: "1.6",
      }}
    >
      {/* Load Albert Sans only for footer */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Albert+Sans:wght@300;400;500;600;700&display=swap"
      />

      <div className=" container mx-auto px-2" style={{ borderColor: "#edf1f0" }}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Newsletter */}
          <div className="border-r pr-6" style={{ borderColor: "#edf1f0" }}>
            <h3 className="text-lg  uppercase mb-3 text-black">Newsletter Signup</h3>
            <p className="text-sm mb-4 text-black">Subscribe to our newsletters now and stay up-to-date with new collections.</p>
            
            <div className="flex mb-4">
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-black focus:outline-none"
              />
              <button
                onClick={submitNewsletter}
                className="bg-[#0069b3] text-white px-5 hover:bg-[#005294] transition"
              >
                <GoArrowUpRight size={20} />
              </button>
            </div>

            <div className="flex space-x-3">
              <Image src="/images/payment/2.svg" width={50} height={30} alt="Visa" />
              <Image src="/images/payment/3.svg" width={50} height={30} alt="Master" />
              <Image src="/images/payment/amex.svg" width={50} height={30} alt="Amex" />
            </div>
          </div>

          {/* Quick Links */}
       <div className="border-r pr-6" style={{ borderColor: "#edf1f0" }}>
            <h3 className="text-lg  uppercase mb-3 text-black">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/blog" className="hover:text-[#0069b3] transition">Blog</Link></li>
              <li><Link href="/faq" className="hover:text-[#0069b3] transition">FAQs</Link></li>
              <li><Link href="/about" className="hover:text-[#0069b3] transition">About Us</Link></li>
              <li><Link href="/all_categories" className="hover:text-[#0069b3] transition">All Categories</Link></li>
              <li><Link href="/contact" className="hover:text-[#0069b3] transition">Contact Us</Link></li>
              <li><Link href="/products" className="hover:text-[#0069b3] transition">All Products</Link></li>
              <li><Link href="/view-all-brands" className="hover:text-[#0069b3] transition">All Brands</Link></li>
            </ul>
          </div>

          {/* Useful Links + Social */}
          <div className="border-r pr-6" style={{ borderColor: "#edf1f0" }}>
            <h3 className="text-lg  uppercase mb-3 text-black">Useful Links</h3>
            <ul className="space-y-2 text-sm mb-6">
              <li><Link href="/terms-of-use" className="hover:text-[#0069b3] transition">Terms & Conditions</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-[#0069b3] transition">Privacy Policy</Link></li>
              <li><Link href="/returns-refund-cancellation" className="hover:text-[#0069b3] transition">Returns & Refund & Cancellation</Link></li>
            </ul>

            <h3 className="text-lg  uppercase mb-3 text-black">Follow Us On</h3>
            <div className="flex space-x-4 text-xl">
              <a href="https://facebook.com" target="_blank" className="bg-[#0069b3] text-white w-10 h-10 flex items-center justify-center rounded hover:bg-[#005294] transition">
                <FaFacebookF />
              </a>
              <a href="https://wa.me/919810341423" target="_blank" className="bg-[#0069b3] text-white w-10 h-10 flex items-center justify-center rounded hover:bg-[#005294] transition">
                <BsWhatsapp />
              </a>
              <a href="https://instagram.com" target="_blank" className="bg-[#0069b3] text-white w-10 h-10 flex items-center justify-center rounded hover:bg-[#005294] transition">
                <BsInstagram />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg  uppercase mb-3 text-gray-900">Contact Info</h3>
            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-[#0069b3] text-xl mt-1" />
                <div>
                  <div className="text-gray-900">Location - 1</div>
                  <span className="text-gray-600">{contactInfo.location}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MdCall className="text-[#0069b3] text-xl" />
                <div>
                  <div className="text-gray-900">Call Us</div>
                  <a href={`tel:${contactInfo.phoneNo}`} className="text-gray-600 hover:text-[#0069b3] transition">
                    {contactInfo.phoneNo}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <HiMail className="text-[#0069b3] text-xl" />
                <div>
                  <div className="text-black">Email Us</div>
                                    <a href={`mailto:${contactInfo.email}`} className="text-black hover:text-[#0069b3] transition break-all">
                    {contactInfo.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Top Categories */}
        <div className=" mt-12 border-t pt-8 "  style={{ borderColor: "#edf1f0" }}>
          <h3 className="text-xl  mb-6 text-black">Top Categories</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 ">
            {Array.isArray(categories) && categories.length > 0 ? (
              categories.slice(0, 5).map((c, i) => (
                <div key={c.uid || i}>
                  <Link href={`/product/category/${c.uid}/${c.slug || ""}`} className="block">
                    <h6 className=" text-base text-[#0069b3] hover:underline  transition">
                      {c.name}
                    </h6>
                    <p className="text-sm text-black mt-1">{c.meta_description || c.name}</p>
                  </Link>
                </div>
              ))
            ) : (
              <p className="col-span-full text-black">Loading categories...</p>
            )}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 pt-8 border-t text-sm text-black"  style={{ borderColor: "#edf1f0" }}>
          Copyright © {year} Adamclick. All rights reserved. | Powered By:{" "}
          <a href="https://www.abarissoftech.com" target="_blank" className="text-[#0069b3] hover:underline font-medium ml-1">
            Abaris Softech
          </a>
        </div>
      </div>
    </footer>
  );
}