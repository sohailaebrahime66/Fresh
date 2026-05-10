"use client";
import { Product } from "@/api/types/routemisr.type";
import Link from "next/link";
import React, { useState } from "react";
import { FaBolt, FaMinus, FaPlus, FaStar, FaStarHalfAlt } from "react-icons/fa";
import {
  FaArrowRotateLeft,
  FaCartShopping,
  FaShareNodes,
  FaShieldHalved,
  FaTruckFast,
} from "react-icons/fa6";
import AddWishProudect from "../AddWishProudect/AddWishProudect";
import AddProudectCart from "../AddProudectCart/AddProudectCart";

export default function ProudectInformation({
  proudectdataDetail,
}: {
  proudectdataDetail: Product;
}) {
  // console.log("proudectdataDetail in ProudectInformation", proudectdataDetail);
  const [qty, setQty] = useState(1);

  const maxQty = proudectdataDetail?.quantity || 1;
  // const price = proudectdataDetail?.priceAfterDiscount || 0;
  const price = proudectdataDetail?.priceAfterDiscount
    ? proudectdataDetail.priceAfterDiscount
    : proudectdataDetail?.price || 0;

  const increase = () => {
    if (qty < maxQty) setQty((prev) => prev + 1);
  };

  const decrease = () => {
    if (qty > 1) setQty((prev) => prev - 1);
  };

  return (
    <>
      <div id="product-info" className="lg:w-3/4">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex flex-wrap gap-2 mb-4">
            <Link
              className="bg-[#f0fdf4] text-[#15803d] text-xs px-3 py-1.5 rounded-full hover:bg-[#dcfce7] transition"
              href={`/categories/${proudectdataDetail?.category._id}`}
            >
              {proudectdataDetail?.category.name}
            </Link>
            <span className="bg-gray-100 text-gray-700 text-xs px-3 py-1.5 rounded-full">
              {proudectdataDetail?.brand.name}
            </span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3">
            {proudectdataDetail?.title}
          </h1>
          <div className="flex items-center gap-3 mb-4">
            <div className="text-yellow-400">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) =>
                  i < Math.floor(proudectdataDetail?.ratingsAverage) ? (
                    <FaStar key={i} />
                  ) : i === Math.floor(proudectdataDetail?.ratingsAverage) &&
                    proudectdataDetail?.ratingsAverage % 1 >= 0.5 ? (
                    <FaStarHalfAlt key={i} />
                  ) : (
                    <FaStar key={i} className="text-gray-300" />
                  ),
                )}
              </div>
            </div>
            <span className="text-sm text-gray-600">
              {proudectdataDetail?.ratingsAverage} (
              {proudectdataDetail?.ratingsQuantity} reviews)
            </span>
          </div>
          <div className="flex items-center flex-wrap gap-3 mb-6">
            <div>
              {proudectdataDetail?.priceAfterDiscount ? (
                <>
                  <span className="text-lg font-bold text-gray-800">
                    {proudectdataDetail?.priceAfterDiscount} EGP
                  </span>
                  <span className="text-sm text-gray-500 line-through ml-2">
                    {proudectdataDetail?.price} EGP
                  </span>
                  <span className="bg-red-500 text-white text-sm px-3 py-1 rounded-full font-medium ml-2">
                    Save{" "}
                    {Math.round(
                      ((proudectdataDetail?.price -
                        proudectdataDetail?.priceAfterDiscount) /
                        proudectdataDetail?.price) *
                        100,
                    )}
                    %
                  </span>
                </>
              ) : (
                <span className="text-lg font-bold text-gray-800">
                  {proudectdataDetail?.price} EGP
                </span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2 mb-6">
            {proudectdataDetail?.quantity > 0 ? (
              <span className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full bg-green-50 text-green-700">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                In Stock
              </span>
            ) : (
              <span className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full bg-red-50 text-red-700">
                <span className="w-2 h-2 rounded-full bg-red-500" />
                Out of Stock
              </span>
            )}
          </div>
          <div className="border-t border-gray-100 pt-5 mb-6">
            <p className="text-gray-600 leading-relaxed">
              {proudectdataDetail?.description}
            </p>
          </div>
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Quantity
            </label>
            <div className="flex items-center gap-4">
              <div className="flex items-center border-2 border-gray-200 rounded-lg overflow-hidden">
                <button
                  onClick={decrease}
                  id="decrease-qty"
                  className="px-4 py-3 text-gray-600 hover:bg-gray-100 hover:text-[#16a34a] transition disabled:opacity-50"
                  disabled={qty === 1}
                >
                  <FaMinus />
                </button>
                <input
                  value={qty}
                  readOnly
                  className="w-16 text-center border-0 focus:ring-0 focus:outline-none text-lg font-medium"
                  id="quantity"
                  type="number"
                />
                <button
                  id="increase-qty"
                  onClick={increase}
                  disabled={qty === maxQty}
                  className="px-4 py-3 text-gray-600 hover:bg-gray-100 hover:text-[#16a34a] transition disabled:opacity-50"
                >
                  <FaPlus />
                </button>
              </div>
              <span className="text-sm text-gray-500">
                {maxQty} available available
              </span>
            </div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Total Price:</span>
              <span className="text-2xl font-bold text-[#16a34a]">
                {price * qty} EGP
              </span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <AddProudectCart productId={proudectdataDetail?.id}/>
            {/* <button
              id="add-to-cart"
              className="flex-1 text-white py-3.5 px-6 rounded-xl font-medium hover:bg-[#15803d] active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#16a34a]/25 bg-[#16a34a]"
            >
              <FaCartShopping />
              Add to Cart
            </button> */}
            <button
              id="buy-now"
              className="flex-1 bg-gray-900 text-white py-3.5 px-6 rounded-xl font-medium hover:bg-gray-800 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              <FaBolt />
              Buy Now
            </button>
          </div>
          <div className="flex gap-3 mb-6">
            <AddWishProudect  proudectId={proudectdataDetail?.id}/>
            {/* <button
              id="wishlist-button"
              className="flex-1 border-2 py-3 px-4 rounded-xl font-medium transition flex items-center justify-center gap-2 border-gray-200 text-gray-700 hover:border-[#86efac] hover:text-[#16a34a]"
            >
              <FaHeart />
              Add to Wishlist
            </button> */}
            <button className="border-2 border-gray-200 text-gray-700 py-3 px-4 rounded-xl hover:border-[#86efac] hover:text-[#16a34a] transition">
              <FaShareNodes />
            </button>
          </div>
          <div className="border-t border-gray-100 pt-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-[#dcfce7] text-[#16a34a] rounded-full flex items-center justify-center shrink-0">
                  <FaTruckFast />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 text-sm">
                    Free Delivery
                  </h4>
                  <p className="text-xs text-gray-500">Orders over $50</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-[#dcfce7] text-[#16a34a] rounded-full flex items-center justify-center shrink-0">
                  <FaArrowRotateLeft />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 text-sm">
                    30 Days Return
                  </h4>
                  <p className="text-xs text-gray-500">Money back</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-[#dcfce7] text-[#16a34a] rounded-full flex items-center justify-center shrink-0">
                  <FaShieldHalved />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 text-sm">
                    Secure Payment
                  </h4>
                  <p className="text-xs text-gray-500">100% Protected</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
