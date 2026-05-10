import Image from "next/image";
import Link from "next/link";
import React from "react";
import {
  FaArrowLeft,

  FaReceipt,

} from "react-icons/fa";

import AllCheckOut from "../_components/AllCheckout/AllCheckOut";
import { getDataCart } from "@/api/services/routemisr.service";

export default async function page() {
  const cartItems = await getDataCart();
    console.log("cartItems", cartItems);


  return (
    <div className="bg-gradient-to-b from-gray-50 to-white min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Link className="hover:text-[#16a34a] transition" href="/">
              Home
            </Link>
            <span className="text-gray-300">/</span>
            <Link className="hover:text-[#16a34a] transition" href="/cart">
              Cart
            </Link>
            <span className="text-gray-300">/</span>
            <span className="text-gray-900 font-medium">Checkout</span>
          </nav>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                <span className="bg-gradient-to-br from-[#16a34a] to-[#15803d] text-white w-12 h-12 rounded-xl flex items-center justify-center shadow-lg shadow-[#16a34a]/20">
                  <FaReceipt />
                </span>
                Complete Your Order
              </h1>
              <p className="text-gray-500 mt-2">
                Review your items and complete your purchase
              </p>
            </div>
            <Link
              className="text-[#16a34a] hover:text-[#15803d] font-medium flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-[#f0fdf4] transition-all"
              href="/cart"
            >
              <FaArrowLeft />
              Back to Cart
            </Link>
          </div>
        </div>
        <AllCheckOut  cartItems={cartItems}/>
        
      </div>
    </div>
  );
}
