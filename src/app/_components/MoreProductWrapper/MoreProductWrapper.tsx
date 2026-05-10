"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import Image from "next/image";
import { Product } from "@/api/types/routemisr.type";
import {
  FaChevronLeft,
  FaChevronRight,
  FaPlus,
  FaRegEye,
  FaStar,
  FaStarHalfAlt,
} from "react-icons/fa";
import Link from "next/link";
import { FaArrowsRotate } from "react-icons/fa6";
import { CiHeart } from "react-icons/ci";
import { useRef } from "react";


export default function MoreProudectWrapper({
  LimitedDataProudect,
}: {
  LimitedDataProudect: Product[] | null;
}) {
  const swiperRef = useRef<any>(null);
  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <div className="h-8 w-1.5 bg-linear-to-b from-emerald-500 to-emerald-700 rounded-full" />
          <h2 className="text-2xl font-bold text-gray-800">
            You May Also <span className="text-emerald-600">Like</span>
          </h2>
        </div>
        <div className="flex space-x-2">
          <button onClick={() => swiperRef.current?.slidePrev()} className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-primary-100 hover:text-primary-600 transition">
            <FaChevronLeft />
            <span className="sr-only">Previous</span>
          </button>
          <button onClick={() => swiperRef.current?.slideNext()}  className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-primary-100 hover:text-primary-600 transition">
            <FaChevronRight />
            <span className="sr-only">Next</span>
          </button>
        </div>
      </div>{" "}
      <Swiper
      onSwiper={(swiper) => (swiperRef.current = swiper)}
        spaceBetween={16}
        slidesPerView={4}
        breakpoints={{
          240: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 4 },
        }}
      >
        {LimitedDataProudect?.map((product) => (
          <SwiperSlide key={product.id}>
            <div
              id="product-card"
              className="bg-white border  hover:-translate-y-1 hover:shadow-xl transition-transform duration-500  border-gray-200 rounded-lg overflow-hidden shadow-none transform scale-100 "
            >
              <div className="relative">
                <Image
                  className="w-full h-60 object-contain bg-white"
                  src={product.imageCover}
                  alt={product.title}
                  width={250}
                  height={200}
                />
                {product.priceAfterDiscount && (
                  <div className="absolute top-3 left-3">
                    <span className="bg-red-500 text-white text-xs px-2 py-1 rounded">
                      -
                      {Math.round(
                        ((product.price - product.priceAfterDiscount) /
                          product.price) *
                          100,
                      )}
                      %
                    </span>
                  </div>
                )}
                <div className="absolute top-3 right-3 flex flex-col space-y-2">
                  <button
                    className="bg-white h-8 w-8 rounded-full flex items-center justify-center transition shadow-sm text-gray-600 hover:text-red-500"
                    title="Add to wishlist"
                  >
                    <CiHeart />
                  </button>
                  <button className="bg-white h-8 w-8 rounded-full flex items-center justify-center text-gray-600 hover:text-[#16a34a] shadow-sm">
                    <FaArrowsRotate />
                  </button>
                  <Link
                    className="bg-white h-8 w-8 rounded-full flex items-center justify-center text-gray-600 hover:text-[#16a34a] shadow-sm"
                    href={`/products/${product.id}`}
                  >
                    <FaRegEye />
                  </Link>
                </div>
              </div>
              <div className="p-4">
                <div className="text-xs text-gray-500 mb-1">
                  {product.title}
                </div>
                <h3
                  className="font-medium mb-1 cursor-pointer "
                  title={product.title}
                >
                  <Link
                    className="line-clamp-2"
                    href={`/products/${product.id}`}
                  >
                    {product.slug}
                  </Link>
                </h3>
                <div className="flex items-center mb-2">
                  <div className="flex text-amber-400 mr-2">
                    <div className="text-yellow-400">
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) =>
                          i < Math.floor(product.ratingsAverage) ? (
                            <FaStar key={i} />
                          ) : i === Math.floor(product.ratingsAverage) &&
                            product.ratingsAverage % 1 >= 0.5 ? (
                            <FaStarHalfAlt key={i} />
                          ) : (
                            <FaStar key={i} className="text-gray-300" />
                          ),
                        )}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs text-gray-500">
                    {product.ratingsAverage} ({product.ratingsQuantity})
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    {product.priceAfterDiscount ? (
                      <>
                        <span className="text-lg font-bold text-gray-800">
                          {product.priceAfterDiscount} EGP
                        </span>
                        <span className="text-sm text-gray-500 line-through ml-2">
                          {product.price} EGP
                        </span>
                      </>
                    ) : (
                      <span className="text-lg font-bold text-gray-800">
                        {product.price} EGP
                      </span>
                    )}
                  </div>
                  <button className="h-10 w-10 rounded-full flex items-center justify-center transition bg-[#16a34a] text-white hover:bg-[#15803d] disabled:opacity-70">
                    <FaPlus />
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}
