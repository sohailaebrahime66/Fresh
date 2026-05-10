"use client";
import { OrdersResponse } from "@/api/types/routemisr.type";
import Image from "next/image";
import React, { useState } from "react";
import {
  FaCheckCircle,
  FaChevronDown,
  FaClock,
  FaHashtag,
  FaMoneyBill,
  FaPhoneAlt,
  FaReceipt,
} from "react-icons/fa";
import { FaBox, FaCalendarDays, FaLocationDot } from "react-icons/fa6";

export default function OrderDetailes({
  UserOrders,
}: {
  UserOrders: OrdersResponse;
}) {
  const [openedId, setOpenedId] = useState<string | null>(null);

  return (
    <>
      <div className="space-y-4">
        {UserOrders.map((order) => (
          <div
            key={order?._id}
            className="bg-white rounded-2xl border transition-all duration-300 overflow-hidden border-[#bbf7d0] shadow-lg shadow-[#dcfce7]/50"
          >
            <div className="p-5 sm:p-6">
              <div className="flex gap-5">
                <div className="relative shrink-0">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 p-2.5 overflow-hidden">
                    <Image
                      alt={order.cartItems[0].product.title}
                      className="w-full h-full object-contain"
                      src={order.cartItems[0].product.imageCover}
                      width={300}
                      height={300}
                    />
                  </div>
                  {order.cartItems.length - 1 > 0 && (
                    <div className="absolute -top-2 -right-2 w-7 h-7 bg-gray-900 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-lg">
                      +{order.cartItems.length - 1}
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <div
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg mb-2 ${
                          order.isDelivered ? "bg-green-100" : "bg-amber-100"
                        }`}
                      >
                        {order.isDelivered ? (
                          <FaCheckCircle className="text-xs text-green-600" />
                        ) : (
                          <FaClock className="text-xs text-amber-600" />
                        )}

                        <span
                          className={`text-xs font-semibold ${
                            order.isDelivered
                              ? "text-green-600"
                              : "text-amber-600"
                          }`}
                        >
                          {order.isDelivered ? "Delivered" : "Processing"}
                        </span>
                      </div>
                      {/* <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-amber-100 rounded-lg mb-2">
                        <FaClock className="text-xs text-amber-600"/>
                        <span className="text-xs font-semibold text-amber-600">
                          Processing
                        </span>
                      </div> */}
                      <h3 className="font-bold text-gray-900 text-lg flex items-center gap-2">
                        <FaHashtag className="text-xs text-gray-400" />

                        {order.id}
                      </h3>
                    </div>
                    <div className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center bg-gray-100">
                      <FaMoneyBill className="text-gray-600" />
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 mb-4">
                    <span className="flex items-center gap-1.5">
                      <FaCalendarDays className="text-xs text-gray-400" />
                      {new Date(order.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-gray-300" />
                    <span className="flex items-center gap-1.5">
                      <FaBox className="text-xs text-gray-400" />
                      {order.cartItems[0].count} items
                    </span>
                    <span className="w-1 h-1 rounded-full bg-gray-300" />
                    <span className="flex items-center gap-1.5">
                      <FaLocationDot className="text-xs text-gray-400" />
                      {order.shippingAddress.city}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <span className="text-2xl font-bold text-gray-900">
                        {order.totalOrderPrice.toLocaleString()}
                      </span>
                      <span className="text-sm font-medium text-gray-400 ml-1">
                        EGP
                      </span>
                    </div>
                    {/* <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all bg-gray-100 text-gray-700 hover:bg-gray-200">
                      Details
                      <FaChevronDown  className="text-xs transition-transform duration-300"/>
                    </button> */}
                    <button
                      onClick={() =>
                        setOpenedId(openedId === order._id ? null : order._id)
                      }
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all
                        ${openedId === order._id ? "bg-[#16a34a] text-white shadow-lg shadow-[#16a34a]/25" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
                    >
                      {openedId === order._id ? "Hide" : "Details"}

                      <FaChevronDown
                        className={`text-xs transition-transform duration-300 ${
                          openedId === order._id ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {/* <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all bg-[#16a34a] text-white shadow-lg shadow-[#16a34a]/25">
                      Hide
                      <FaChevronDown className="text-xs transition-transform duration-300 rotate-180" />
                    </button> */}
                  </div>
                </div>
              </div>
            </div>
            {openedId === order._id && (
              <div className="border-t border-gray-100 bg-gray-50/50">
                <div className="p-5 sm:p-6">
                  <h4 className="font-semibold text-gray-900 text-sm flex items-center gap-2 mb-4">
                    <div className="w-6 h-6 rounded-lg bg-[#dcfce7] flex items-center justify-center">
                      <FaReceipt className="text-xs text-[#16a34a]" />
                    </div>
                    Order Items
                  </h4>
                  <div className="space-y-3">
                    {order.cartItems.map((proudect) => (
                      <div
                        key={proudect._id}
                        className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100"
                      >
                        <div className="w-16 h-16 rounded-xl bg-gray-50 p-2 shrink-0">
                          <Image
                            alt={proudect.product.title}
                            className="w-full h-full object-contain"
                            src={proudect.product.imageCover}
                            width={300}
                            height={300}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-gray-900 truncate">
                            {proudect.product.title}
                          </p>
                          <p className="text-sm text-gray-500 mt-1">
                            <span className="font-medium text-gray-700">3</span>{" "}
                            ×{proudect.price} EGP
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-lg font-bold text-gray-900">
                            {(proudect.price * proudect.count).toLocaleString()}
                          </p>
                          <p className="text-xs text-gray-400">EGP</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="px-5 sm:px-6 pb-5 sm:pb-6 grid sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-white rounded-xl border border-gray-100">
                    <h4 className="font-semibold text-gray-900 text-sm flex items-center gap-2 mb-3">
                      <div className="w-6 h-6 rounded-lg bg-blue-100 flex items-center justify-center">
                        <FaLocationDot className="text-xs text-blue-600" />
                      </div>
                      Delivery Address
                    </h4>
                    <div className="space-y-2">
                      <p className="font-medium text-gray-900">maadi</p>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {order.shippingAddress.details}
                      </p>
                      <p className="text-sm text-gray-600 flex items-center gap-2 pt-1">
                        <FaPhoneAlt className="text-xs text-gray-400" />

                        {order.shippingAddress.phone}
                      </p>
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-amber-100 border border-amber-200">
                    <h4 className="font-semibold text-gray-900 text-sm flex items-center gap-2 mb-3">
                      <div className="w-6 h-6 rounded-lg bg-amber-500 flex items-center justify-center">
                        <FaLocationDot className="text-xs text-white" />
                      </div>
                      Order Summary
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between text-gray-600">
                        <span>Subtotal</span>
                        <span className="font-medium">
                          {order.totalOrderPrice.toLocaleString()} EGP
                        </span>
                      </div>
                      <div className="flex justify-between text-gray-600">
                        <span>Shipping</span>
                        <span className="font-medium">Free</span>
                      </div>
                      <hr className="border-gray-200/50 my-2" />
                      <div className="flex justify-between pt-1">
                        <span className="font-semibold text-gray-900">
                          Total
                        </span>
                        <span className="font-bold text-lg text-gray-900">
                          {order.totalOrderPrice.toLocaleString()} EGP
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
