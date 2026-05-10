"use client";
import Image from "next/image";
import React from "react";
import { FaCheck, FaCreditCard, FaMoneyBill, FaWallet } from "react-icons/fa";
import { FaShieldHalved } from "react-icons/fa6";
import visa from "../../_assets/images/visa.png";
import amex from "../../_assets/images/amex.png";
import mastercard from "../../_assets/images/mastercard.png";

export default function CheckOutPayment({
  paymentMethod,
  setPaymentMethod,
}: {
  paymentMethod: string;
  setPaymentMethod: React.Dispatch<React.SetStateAction<string>>;
}) {
  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
        <div className="bg-gradient-to-r from-[#16a34a] to-[#15803d] px-6 py-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <FaWallet />
            Payment Method
          </h2>
          <p className="text-[#dcfce7] text-sm mt-1">
            Choose how you&rsquo;d like to pay
          </p>
        </div>
        <div className="p-6 space-y-4">
          <button
            type="button"
            onClick={() => setPaymentMethod("cash")}
            className={`w-full p-5 rounded-xl border-2 transition-all flex items-center gap-4 group
               ${paymentMethod === "cash" ? "border-[#22c55e] bg-gradient-to-r from-[#f0fdf4] to-emerald-50 shadow-sm" : "border-gray-200 hover:border-[#bbf7d0] hover:bg-gray-50"} `}
          >
            <div
              className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all

                ${paymentMethod === "cash" ? "bg-gradient-to-br from-[#22c55e] to-[#16a34a] text-white shadow-lg shadow-[#22c55e]/30" : "bg-gray-100 text-gray-400 group-hover:bg-gray-200"}


               `}
            >
              <FaMoneyBill className="text-xl" />
            </div>
            <div className="flex-1 text-left">
              <h3
                className={`font-bold   ${paymentMethod === "cash" ? "text-[#15803d]" : "text-gray-900"} `}
              >
                Cash on Delivery
              </h3>
              <p className="text-sm text-gray-500 mt-0.5">
                Pay when your order arrives at your doorstep
              </p>
            </div>
            {paymentMethod === "cash" ? (
              <div className="w-7 h-7 rounded-full flex items-center justify-center bg-[#16a34a] text-white">
                <FaCheck className="text-xs" />
              </div>
            ) : (
              <div className="w-7 h-7 rounded-full border-2 border-gray-200" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setPaymentMethod("card")}
            className={`w-full p-5 rounded-xl border-2 transition-all flex items-center gap-4 group
               ${paymentMethod === "card" ? "border-[#22c55e] bg-gradient-to-r from-[#f0fdf4] to-emerald-50 shadow-sm" : "border-gray-200 hover:border-[#bbf7d0] hover:bg-gray-50"} `}
          >
            <div
              className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all

                ${paymentMethod === "card" ? "bg-gradient-to-br from-[#22c55e] to-[#16a34a] text-white shadow-lg shadow-[#22c55e]/30" : "bg-gray-100 text-gray-400 group-hover:bg-gray-200"}


               `}
            >
              <FaCreditCard className="text-xl" />
            </div>
            <div className="flex-1 text-left">
              <h3
                className={`font-bold   ${paymentMethod === "card" ? "text-[#15803d]" : "text-gray-900"} `}
              >
                Pay Online
              </h3>
              <p className="text-sm text-gray-500 mt-0.5">
                Secure payment with Credit/Debit Card via Stripe
              </p>
              <div className="flex items-center gap-2 mt-2">
                <Image
                  alt="Visa"
                  className="h-5"
                  src={visa}
                  width={20}
                  height={20}
                />
                <Image
                  alt="Mastercard"
                  className="h-5"
                  src={mastercard}
                  width={20}
                  height={20}
                />
                <Image
                  alt="Amex"
                  className="h-5"
                  src={amex}
                  width={20}
                  height={20}
                />
              </div>
            </div>
            {paymentMethod === "card" ? (
              <div className="w-7 h-7 rounded-full flex items-center justify-center bg-[#16a34a] text-white">
                <FaCheck className="text-xs" />
              </div>
            ) : (
              <div className="w-7 h-7 rounded-full border-2 border-gray-200" />
            )}
          </button>
          <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100 mt-4">
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center shrink-0">
              ,<FaShieldHalved className="text-green-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-green-800">
                Secure &amp; Encrypted
              </p>
              <p className="text-xs text-green-600 mt-0.5">
                Your payment info is protected with 256-bit SSL encryption
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
