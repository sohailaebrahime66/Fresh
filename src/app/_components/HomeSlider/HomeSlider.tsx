"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import bg from "../../_assets/images/bg.png"

import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const slides = [
  {
    title: "Fresh Products Delivered to your Door",
    desc: "Get 20% off your first order",
    bg: bg.src,
    btn1: { text: "Shop Now", link: "/products", color: "text-green-500" },
    btn2: { text: "View Deals", link: "/deals" },
  },
  {
    title: "Premium Quality Guaranteed",
    desc: "Fresh from farm to your table",
    bg: bg.src,
    btn1: { text: "Shop Now", link: "/products", color: "text-blue-500" },
    btn2: { text: "Learn More", link: "/about" },
  },
  {
    title: "Fast & Free Delivery",
    desc: "Same day delivery available",
    bg: bg.src,
    btn1: { text: "Order Now", link: "/products", color: "text-purple-500" },
    btn2: { text: "Delivery Info", link: "/delivery" },
  },
];

export default function   HomeSlider() {
  return (
    <div className="relative">
      {/* Custom Arrows */}
      <div className="custom-prev absolute left-4 top-1/2 -translate-y-1/2 z-10 cursor-pointer bg-white/90 hover:bg-white text-green-500 rounded-full w-12 h-12 hidden md:flex items-center justify-center shadow-lg transition-all hover:scale-110">
        <FaChevronLeft />
      </div>

      <div className="custom-next absolute right-4 top-1/2 -translate-y-1/2 z-10 cursor-pointer bg-white/90 hover:bg-white text-green-500 rounded-full w-12 h-12 hidden md:flex items-center justify-center shadow-lg transition-all hover:scale-110">
        <FaChevronRight />
      </div>

      <Swiper
        modules={[Navigation, Pagination]}
        navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev",
        }}
        pagination={{ clickable: true }}
        className="h-100"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className="h-100 flex items-center justify-center bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.bg})` }}
            >
              {/* Overlay */}
              <div className="w-full h-full bg-gradient-to-r from-green-500/90 to-green-400/50 flex items-center">
                <div className="container mx-auto px-4 text-white">
                  
                  <h2 className="text-3xl font-bold mb-4 max-w-md animate-fadeIn">
                    {slide.title}
                  </h2>

                  <p className="animate-fadeIn delay-100">
                    {slide.desc}
                  </p>

                  <div className="mt-4 flex gap-3 animate-fadeIn delay-200">
                    
                    <a
                      href={slide.btn1.link}
                      className={`bg-white border-2 border-white/50 px-6 py-2 rounded-lg font-semibold hover:scale-105 transition ${slide.btn1.color}`}
                    >
                      {slide.btn1.text}
                    </a>

                    <a
                      href={slide.btn2.link}
                      className="bg-transparent border-2 border-white/50 px-6 py-2 rounded-lg font-semibold hover:scale-105 transition text-white"
                    >
                      {slide.btn2.text}
                    </a>

                  </div>

                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}


