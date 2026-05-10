import Link from "next/link";
import React from "react";
import { FaBox } from "react-icons/fa";
import { FaBagShopping } from "react-icons/fa6";

export default function OrderHeading({UserOrderLength}:{UserOrderLength:number}) {
  return (
    <>
      <div className="mb-8">
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link className="hover:text-[#16a34a] transition" href="/">
            Home
          </Link>
          <span className="text-gray-300">/</span>
          <span className="text-gray-900 font-medium">My Orders</span>
        </nav>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#22c55e] to-[#16a34a] flex items-center justify-center shadow-lg shadow-[#22c55e]/25">
              <FaBox className ="text-2xl text-white"/>
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                My Orders
              </h1>
              <p className="text-gray-500 text-sm mt-0.5">
                Track and manage your {UserOrderLength} orders
              </p>
            </div>
          </div>
          <Link
            className="self-start sm:self-auto text-[#16a34a] hover:text-[#15803d] font-medium flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-[#f0fdf4] transition-all text-sm"
            href="/"
          >
            <FaBagShopping className="text-xs" />
            Continue Shopping
          </Link>
        </div>
      </div>
    </>
  );
}
