"use client";
import React, { useEffect, useState } from "react";
import { FaCircleInfo, FaHouse, FaLocationDot } from "react-icons/fa6";
import CheckOutPayment from "../CheckOutPayment/CheckOutPayment";
import GetSavedAddresses from "../GetSavedAddresses/GetSavedAddresses";
import { FaCity, FaPhone } from "react-icons/fa";
import { AddressData } from "@/api/types/routemisr.type";
import { Controller} from "react-hook-form";

export default function CheckOutAdresses({
  paymentMethod,
  setPaymentMethod,
  form,
}:{
  paymentMethod: string;
  setPaymentMethod: React.Dispatch<React.SetStateAction<string>>;
  form: any;
}) {
  const [selectedAddress, setSelectedAddress] = useState<AddressData | null>(
    null,
  );

  const { control, setValue } = form;

  useEffect(() => {
    if (selectedAddress) {
      setValue("city", selectedAddress.city);
      setValue("details", selectedAddress.details);
      setValue("phone", selectedAddress.phone);
    } else {
      setValue("city", "");
      setValue("details", "");
      setValue("phone", "");
    }
  }, [selectedAddress, setValue]);

  return (
    <>
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
          <div className="bg-gradient-to-r from-[#16a34a] to-[#15803d] px-6 py-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <FaHouse />
              Shipping Address
            </h2>
            <p className="text-[#dcfce7] text-sm mt-1">
              Where should we deliver your order?
            </p>
          </div>
          <div className="p-6 space-y-5">
            <GetSavedAddresses
              selectedAddress={selectedAddress}
              setSelectedAddress={setSelectedAddress}
            />
            <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl border border-blue-100">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                <FaCircleInfo className="text-blue-600 text-sm" />
              </div>
              <div>
                <p className="text-sm text-blue-800 font-medium">
                  Delivery Information
                </p>
                <p className="text-xs text-blue-600 mt-0.5">
                  Please ensure your address is accurate for smooth delivery
                </p>
              </div>
            </div>
            <div>
              <Controller
                name="city"
                control={control}
                render={({ field, fieldState }) => (
                  <>
                    <label
                      htmlFor="city"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      Street Address <span className="text-red-500">*</span>
                    </label>
                    <div>
                      <div className="relative">
                        <div className="absolute left-4 top-4 w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                          <FaCity className="text-gray-500 text-sm" />
                        </div>
                        <input
                          placeholder="e.g. Cairo, Alexandria, Giza"
                          type="text"
                          required
                          id="city"
                          className={` w-full px-4 py-3.5 pl-14 border-2 rounded-xl focus:outline-none transition-all resize-none border-gray-200 focus:border-[#22c55e] focus:ring-2 focus:ring-[#dcfce7] ${
                            fieldState.error
                              ? "border-red-500"
                              : "border-gray-400/40"
                          }`}
                          {...field}
                        />
                      </div>
                    </div>
                    {fieldState.error && (
                      <p className="text-red-500 text-sm mt-1">
                        {fieldState.error.message}
                      </p>
                    )}
                  </>
                )}
              />
            </div>
            <div>
              <Controller
                name="details"
                control={control}
                render={({ field, fieldState }) => (
                  <>
                    <label
                      htmlFor="details"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      Street Address <span className="text-red-500">*</span>
                    </label>
                    <div>
                      <div className="relative">
                        <div className="absolute left-4 top-4 w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                          <FaLocationDot className="text-gray-500 text-sm" />
                        </div>
                        <textarea
                          placeholder="Street name, building number, floor, apartment..."
                          rows={3}
                          required
                          id="details"
                          className={` w-full px-4 py-3.5 pl-14 border-2 rounded-xl focus:outline-none transition-all resize-none border-gray-200 focus:border-[#22c55e] focus:ring-2 focus:ring-[#dcfce7] ${
                            fieldState.error
                              ? "border-red-500"
                              : "border-gray-400/40"
                          }`}
                          {...field}
                        />
                      </div>
                    </div>
                    {fieldState.error && (
                      <p className="text-red-500 text-sm mt-1">
                        {fieldState.error.message}
                      </p>
                    )}
                  </>
                )}
              />
            </div>
            <div>
              <Controller
                name="phone"
                control={control}
                render={({ field, fieldState }) => (
                  <>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <div>
                      <div className="relative">
                        <div className="absolute left-4 top-4 w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                          <FaPhone className="text-gray-500 text-sm" />
                        </div>
                        <input
                          placeholder="01xxxxxxxxx"
                          type="tel"
                          required
                          id="phone"
                          className={` w-full px-4 py-3.5 pl-14 border-2 rounded-xl focus:outline-none transition-all resize-none border-gray-200 focus:border-[#22c55e] focus:ring-2 focus:ring-[#dcfce7] ${
                            fieldState.error
                              ? "border-red-500"
                              : "border-gray-400/40"
                          }`}
                          {...field}
                        />
                      </div>
                    </div>
                    {fieldState.error && (
                      <p className="text-red-500 text-sm mt-1">
                        {fieldState.error.message}
                      </p>
                    )}
                  </>
                )}
              />
            </div>
          </div>
        </div>
        <CheckOutPayment
          paymentMethod={paymentMethod}
          setPaymentMethod={setPaymentMethod}
        />
      </div>
    </>
  );
}
