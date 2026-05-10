"use client";
import {
  ReastPasswordSchema,
  ReastPasswordSchemaType,
} from "@/Schemas/auth.schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/router";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import {
  FaCheck,
  FaCheckCircle,
  FaEnvelope,
  FaEye,
  FaLock,
} from "react-icons/fa";
import { MdError } from "react-icons/md";
import { toast } from "sonner";

export default function CreatePassword() {
  const router = useRouter();
  const form = useForm({
    defaultValues: {
      email: "",
      newPassword: "",
    },
    resolver: zodResolver(ReastPasswordSchema),
  });
  const { control, handleSubmit } = form;

  async function ChangeUserPassword(data: ReastPasswordSchemaType) {
    try {
      const res = await fetch(
        "https://ecommerce.routemisr.com/api/v1/auth/resetPassword",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        },
      );
      const dataRes = await res.json();
      if (res.ok) {
        toast.custom(
          (t) => (
            <div
              className={`relative bg-white shadow-xl rounded-xl px-4 py-3 flex items-center gap-3 w-[320px]
      ${t ? "animate-enter" : "animate-leave"}`}
            >
              <div className="text-green-600 text-xl">
                <FaCheckCircle />
              </div>
              <div className="flex-1 text-sm font-medium text-gray-800">
                Password reset successfully!
              </div>

              <div className="absolute bottom-0 left-0 h-1 bg-green-600 animate-progress w-full"></div>
            </div>
          ),
          {
            duration: 3000,
            position: "top-right",
          },
        );
        router.push("/login");
      } else {
        toast.custom(
          (t) => (
            <div className="relative bg-white shadow-xl rounded-xl px-4 py-3 flex items-center gap-3 w-[320px]">
              <div className="text-red-600 text-xl">
                <MdError />
              </div>

              <div className="flex-1 text-sm font-medium text-gray-800">
                Validation Error
              </div>

              <div className="absolute bottom-0 left-0 h-1 bg-red-600 animate-progress w-full"></div>
            </div>
          ),
          {
            duration: 3000,
            position: "top-right",
          },
        );
        // toast error
      }
    } catch (error: any) {
      console.error(" Catch Error:", error.message || error);
    }
  }

  return (
    <>
      <div className="w-full">
        <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <span className="text-3xl font-bold text-[#16a34a]">
                Fresh
                <span className="text-gray-800">Cart</span>
              </span>
            </div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">
              Create New Password
            </h1>
            <p className="text-gray-600">
              Your new password must be different from previous passwords
            </p>
          </div>
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 bg-[#16a34a] text-white">
                <FaCheck />
              </div>
              <div className="w-16 h-0.5 mx-2 transition-all duration-300 bg-[#16a34a]" />
            </div>
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 bg-[#16a34a] text-white">
                <FaCheck />
              </div>
              <div className="w-16 h-0.5 mx-2 transition-all duration-300 bg-[#16a34a]" />
            </div>
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 bg-[#16a34a] text-white ring-4 ring-[#dcfce7]">
                <FaLock className="text-xs" />
              </div>
            </div>
          </div>
          <form
            className="space-y-6"
            onSubmit={handleSubmit(ChangeUserPassword)}
          >
            <div>
              <Controller
                name="email"
                control={control}
                render={({ field, fieldState }) => (
                  <>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      Email Address
                    </label>
                    <div className="relative">
                      <input
                        className={`w-full px-4 py-3 pl-12 border-2 rounded-xl focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 transition-all fieldState.error
                                      ${
                                        fieldState.error
                                          ? "border-red-500"
                                          : "border-gray-200"
                                      }`}
                        placeholder="Enter your email"
                        {...field}
                        type="email"
                      />
                      <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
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
                name="newPassword"
                control={control}
                render={({ field, fieldState }) => (
                  <>
                    <div className="flex items-center justify-between mb-2">
                      <label
                        htmlFor="newPassword"
                        className="block text-sm font-semibold text-gray-700 mb-2"
                      >
                        New Password
                      </label>
                    </div>

                    <div className="relative">
                      <input
                        className={`w-full px-4 py-3 pl-12 border-2 rounded-xl focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 transition-all fieldState.error
                                      ${
                                        fieldState.error
                                          ? "border-red-500"
                                          : "border-gray-200"
                                      }`}
                        placeholder="Enter your new password"
                        {...field}
                        type="password"
                      />

                      <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <button
                        type="button"
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        <FaEye />
                      </button>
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
            <button
              type="submit"
              className="w-full bg-[#16a34a] text-white py-3 px-4 rounded-xl hover:bg-[#15803d] transition-all duration-200 font-semibold text-lg shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Reset Password
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
