"use client";

import { addCoupons } from "@/api/services/routemisr.service";
import { ApplyUserCoupon, ApplyUserCouponType } from "@/Schemas/auth.schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { FaXmark } from "react-icons/fa6";

export default function ApplayCoupon({ onClose }: { onClose: () => void }) {
  const [errorMessage, setErrorMessage] = useState("");
  const form = useForm<ApplyUserCouponType>({
    defaultValues: {
      couponName: "",
    },
    resolver: zodResolver(ApplyUserCoupon),
  });

  const { handleSubmit, control } = form;

  const onSubmit = async (data: ApplyUserCouponType) => {
    const res = await addCoupons(data);

    if (res?.statusMsg === "success") {
      setErrorMessage("");
      onClose();
    } else {
      setErrorMessage(res?.message || "Something went wrong");
    }
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
        <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg p-6 sm:p-8 animate-in zoom-in-95 duration-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">
              Have A Coupons ?
            </h2>
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 flex items-center justify-center transition-colors"
            >
              <FaXmark />
            </button>
          </div>
          <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
            <div>
              <Controller
                name="couponName"
                control={control}
                render={({ field, fieldState }) => (
                  <>
                    <label
                      htmlFor="couponName"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Apply Coupon
                    </label>
                    <input
                      type="text"
                      className={`w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#22c55e] focus:ring-2 focus:ring-[#22c55e]/20 outline-none transition-all ${
                        fieldState.error
                          ? "border-red-500"
                          : "border-gray-400/40"
                      }`}
                      placeholder="Apply Your Coupon"
                      {...field}
                      required
                    />
                    {fieldState.error && (
                      <p className="text-red-500 text-sm mt-1">
                        {fieldState.error.message}
                      </p>
                    )}
                  </>
                )}
              />
              {errorMessage && (
                <p className="text-red-500 text-sm mt-2">{errorMessage}</p>
              )}
            </div>

            <div className="flex items-center gap-3 pt-4">
              <button
                onClick={onClose}
                type="button"
                className="flex-1 py-3 px-6 rounded-xl bg-gray-100 text-gray-700 font-semibold hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-3 px-6 rounded-xl bg-[#16a34a] text-white font-semibold hover:bg-[#15803d] transition-colors disabled:opacity-50 shadow-lg shadow-[#16a34a]/25"
              >
                Apply Coupon
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
