import { getDataCart } from "@/api/services/routemisr.service";
import { CartData } from "@/api/types/routemisr.type";
import Image from "next/image";
import React from "react";
import { FaBox, FaTruck } from "react-icons/fa";
import { FaBagShopping, FaShieldHalved } from "react-icons/fa6";

export default function OrderSummery({ paymentMethod, cartItems }:{paymentMethod :string, cartItems :CartData}) {
  return (
    <>
      <div className="lg:col-span-1">
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm sticky top-4">
          <div className="bg-gradient-to-r from-[#16a34a] to-[#15803d] px-6 py-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <FaBagShopping />
              Order Summary
            </h2>
            <p className="text-[#dcfce7] text-sm mt-1">
              {cartItems.numOfCartItems} item
            </p>
          </div>
          <div className="p-5">
            <div className="space-y-3 max-h-56 overflow-y-auto mb-5 pr-1">
              {cartItems?.data.products.map((item) => (
                <div
                  key={item.product.id}
                  className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
                >
                  <div className="w-14 h-14 rounded-lg bg-white p-1 border border-gray-100 shrink-0">
                    <Image
                      alt={item.product.title}
                      className="w-full h-full object-contain"
                      src={item.product.imageCover}
                      height={300}
                      width={300}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {item.product.title}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {item.count} × {item.price} EGP
                    </p>
                  </div>
                  <p className="text-sm font-bold text-gray-900 shrink-0">
                    {(item.count * item.price).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>

            <hr className="border-gray-100 my-4" />
            <div className="space-y-3">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-medium">
                  {cartItems.data.totalCartPrice.toLocaleString()} EGP
                </span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span className="flex items-center gap-2">
                  <FaTruck className="text-gray-400" />
                  Shipping
                </span>
                <span className="text-green-600 font-semibold">FREE</span>
              </div>
              <hr className="border-gray-100" />
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-gray-900">Total</span>
                <div className="text-right">
                  <span className="text-2xl font-bold text-[#16a34a]">
                    {cartItems.data.totalCartPrice.toLocaleString()}
                  </span>
                  <span className="text-sm text-gray-500 ml-1">EGP</span>
                </div>
              </div>
            </div>
            {paymentMethod === "card" && (
              <button
                type="submit"
                className="w-full mt-6 bg-gradient-to-r from-[#16a34a] to-[#15803d] text-white py-4 rounded-xl font-bold hover:from-[#15803d] hover:to-[#14532d] transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-[#16a34a]/20 active:scale-[0.98]"
              >
                <FaShieldHalved />
                Proceed to Payment
              </button>
            )}

            {paymentMethod === "cash" && (
              <button
                type="submit"
                className="w-full mt-6 bg-gradient-to-r from-[#16a34a] to-[#15803d] text-white py-4 rounded-xl font-bold hover:from-[#15803d] hover:to-[#14532d] transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-[#16a34a]/20 active:scale-[0.98]"
              >
                <FaBox />
                Place Order
              </button>
            )}
            <div className="flex items-center justify-center gap-4 mt-4 py-3 border-t border-gray-100">
              <div className="flex items-center gap-1.5 text-xs text-gray-500">
                <FaShieldHalved className="text-green-500" />
                <span>Secure</span>
              </div>
              <div className="w-px h-4 bg-gray-200" />
              <div className="flex items-center gap-1.5 text-xs text-gray-500">
                <FaTruck className="text-blue-500" />
                <span>Fast Delivery</span>
              </div>
              <div className="w-px h-4 bg-gray-200" />
              <div className="flex items-center gap-1.5 text-xs text-gray-500">
                <FaBox className="text-orange-500" />
                <span>Easy Returns</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
