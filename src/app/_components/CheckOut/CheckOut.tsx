"use client";
import { CartData } from "@/api/types/routemisr.type";
import Link from "next/link";
import React, { useState } from "react";
import { FaLock, FaTag, FaTruck } from "react-icons/fa";
import {
  FaArrowLeftLong,
  FaBagShopping,
  FaShieldHalved,
} from "react-icons/fa6";
import ApplayCoupon from "../ApplyCoupon/ApplayCoupon";

export default function CheckOut({ checkOutData }: { checkOutData: CartData }) {
  console.log(checkOutData.numOfCartItems);
  const [openCoupon, setOpenCoupon] = useState(false);
  return (
    <>
      <div className="lg:col-span-1">
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden sticky top-24 shadow-sm">
          <div className="bg-gradient-to-r from-[#16a34a] to-[#15803d] px-6 py-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <FaBagShopping />
              Order Summary
            </h2>
            <p className="text-[#dcfce7] text-sm mt-1">
              {checkOutData?.numOfCartItems} items in your cart
            </p>
          </div>
          <div className="p-6 space-y-5">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <FaTruck className="text-green-600" />
              </div>
              <div>
                <p className="font-semibold text-green-700">Free Shipping!</p>
                <p className="text-sm text-green-600">
                  You qualify for free delivery
                </p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-medium text-gray-900">
                  {(checkOutData?.data.totalCartPrice).toLocaleString()} EGP
                </span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className="font-medium text-green-600">FREE</span>
              </div>
              <div className="border-t border-dashed border-gray-200 pt-3 mt-3">
                <div className="flex justify-between items-baseline">
                  <span className="text-gray-900 font-semibold">Total</span>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-gray-900">
                      {(checkOutData?.data.totalCartPrice).toLocaleString()}
                    </span>
                    <span className="text-sm text-gray-500 ml-1">EGP</span>
                  </div>
                </div>
              </div>
            </div>
            <button
              onClick={() => setOpenCoupon(true)}
              className="w-full flex items-center justify-center gap-2 py-3 border border-dashed border-gray-300 rounded-xl text-gray-600 hover:border-[] hover:text-[#16a34a] hover:bg-[#f0fdf4]/50 transition-all"
            >
              <FaTag />
              <span className="text-sm font-medium">Apply Promo Code</span>
            </button>

            <Link
              className="w-full bg-gradient-to-r from-[#16a34a] to-[#15803d] text-white py-4 px-6 rounded-xl font-semibold hover:from-[#15803d] hover:to-[#14532d] transition-all flex items-center justify-center gap-3 shadow-lg shadow-[#16a34a]/20 active:scale-[0.98]"
              href="/checkout"
            >
              <FaLock />
              <span>Secure Checkout</span>
            </Link>
            <div className="flex items-center justify-center gap-4 py-2">
              <div className="flex items-center gap-1.5 text-xs text-gray-500">
                <FaShieldHalved className="text-green-500" />
                <span>Secure Payment</span>
              </div>
              <div className="w-px h-4 bg-gray-200" />

              <div className="flex items-center gap-1.5 text-xs text-gray-500">
                <FaTruck className="text-blue-500" />

                <span>Fast Delivery</span>
              </div>
            </div>
            <Link
              className="block text-center text-[#16a34a] hover:text-[#15803d] text-sm font-medium py-2"
              href="/"
            >
              <div className="flex gap-3  items-center  justify-center text-center">
                <FaArrowLeftLong />
                Continue Shopping
              </div>
            </Link>
          </div>
        </div>
      </div>
      {openCoupon && <ApplayCoupon onClose={() => setOpenCoupon(false)} />}
    </>
  );
}
