"use client";
import { UserForgetPassword } from "@/actions/auth.action";
import {
  ForgetPasswordSchema,
  ForgetPasswordSchemaType,
} from "@/Schemas/auth.schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { FaCheckCircle, FaEnvelope, FaKey, FaLock } from "react-icons/fa";
import { FaArrowLeftLong, FaShieldHalved } from "react-icons/fa6";
import { MdError } from "react-icons/md";
import { toast } from "sonner";
import VerfiyCode from "../_components/VerfiyCode/VerfiyCode";

export default function ForgetPassword() {
  const [forgetOldPassword, setForgetOldPassword] = React.useState<any>(null);

  const router = useRouter();
  const form = useForm<ForgetPasswordSchemaType>({
    defaultValues: {
      email: "",
    },
    resolver: zodResolver(ForgetPasswordSchema),
  });

  const { handleSubmit, control } = form;

  async function createforgetPassword(data: ForgetPasswordSchemaType) {
    const response = await UserForgetPassword(data);
    console.log("response ", response);
    setForgetOldPassword(response);
    if (response.statusMsg === "success") {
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
              {response.message}
            </div>

            <div className="absolute bottom-0 left-0 h-1 bg-green-600 animate-progress w-full"></div>
          </div>
        ),
        {
          duration: 3000,
          position: "top-right",
        },
      );
      router.push(`/forget-password?email=${data.email}`);
      // router.push("/login");
      // toast success
      // to login
    } else {
      toast.custom(
        (t) => (
          <div className="relative bg-white shadow-xl rounded-xl px-4 py-3 flex items-center gap-3 w-[320px]">
            <div className="text-red-600 text-xl">
              <MdError />
            </div>

            <div className="flex-1 text-sm font-medium text-gray-800">
              {response.message}
            </div>

            <div className="absolute bottom-0 left-0 h-1 bg-red-600 animate-progress w-full"></div>
          </div>
        ),
        {
          duration: 3000,
          position: "top-right",
        },
      );
    }
  }

  return (
    <div className="container py-16 mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
        <div className="hidden lg:block">
          <div className="text-center space-y-6">
            <div className="w-full h-96 bg-gradient-to-br from-[#f0fdf4] via-green-50 to-emerald-50 rounded-2xl shadow-lg flex items-center justify-center relative overflow-hidden">
              <div className="absolute top-8 left-8 w-24 h-24 rounded-full bg-[#dcfce7]/50"></div>
              <div className="absolute bottom-12 right-10 w-32 h-32 rounded-full bg-green-100/50"></div>
              <div className="absolute top-20 right-20 w-16 h-16 rounded-full bg-emerald-100/50"></div>
              <div className="relative flex flex-col items-center gap-6 z-10">
                <div className="w-28 h-28 rounded-3xl bg-white shadow-xl flex items-center justify-center rotate-3 hover:rotate-0 transition-transform duration-300">
                  <div className="w-20 h-20 rounded-2xl bg-[#dcfce7] flex items-center justify-center">
                    <FaLock className="text-[#16a34a] text-4xl" />
                  </div>
                </div>
                <div className="absolute -left-16 top-4 w-14 h-14 rounded-xl bg-white shadow-lg flex items-center justify-center -rotate-12">
                  <FaEnvelope className="text-[#22c55e] text-xl" />
                </div>
                <div className="absolute -right-16 top-8 w-14 h-14 rounded-xl bg-white shadow-lg flex items-center justify-center rotate-12">
                  <FaShieldHalved className="text-green-500 text-xl" />
                </div>
                <div className="flex gap-3">
                  <div className="w-3 h-3 rounded-full bg-[#4ade80] animate-pulse"></div>
                  <div className="w-3 h-3 rounded-full bg-[#22c55e] animate-pulse [animation-delay:150ms]"></div>
                  <div className="w-3 h-3 rounded-full bg-[#16a34a] animate-pulse [animation-delay:300ms]"></div>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-gray-800">
                Reset Your Password
              </h2>
              <p className="text-lg text-gray-600">
                Don&rsquo;t worry, it happens to the best of us. We&rsquo;ll
                help you get back into your account in no time.
              </p>
              <div className="flex items-center justify-center space-x-8 text-sm text-gray-500">
                <div className="flex items-center">
                  <FaEnvelope className="text-[#16a34a] mr-2" />
                  Email Verification
                </div>
                <div className="flex items-center">
                  <FaShieldHalved className="text-[#16a34a] mr-2" />
                  Secure Reset
                </div>
                <div className="flex items-center">
                  <FaLock className="text-[#16a34a] mr-2" />
                  Encrypted
                </div>
              </div>
            </div>
          </div>
        </div>

        {forgetOldPassword?.statusMsg === "success" ? (
          <VerfiyCode />
        ) : (
          <div className="w-full">
            <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
              <div className="text-center mb-8">
                <div className="flex items-center justify-center mb-4">
                  <span className="text-3xl font-bold text-[#16a34a]">
                    Fresh<span className="text-gray-800">Cart</span>
                  </span>
                </div>
                <h1 className="text-2xl font-bold text-gray-800 mb-2">
                  Forgot Password?
                </h1>
                <p className="text-gray-600">
                  No worries, we&rsquo;ll send you a reset code
                </p>
              </div>
              <div className="flex items-center justify-center mb-8">
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 bg-[#16a34a] text-white ring-4 ring-[#dcfce7]">
                    <FaEnvelope className="text-xs" />
                  </div>
                  <div className="w-16 h-0.5 mx-2 transition-all duration-300 bg-gray-200" />
                </div>
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 bg-gray-100 text-gray-400">
                    <FaKey className="text-xs" />
                  </div>
                  <div className="w-16 h-0.5 mx-2 transition-all duration-300 bg-gray-200" />
                </div>
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 bg-gray-100 text-gray-400">
                    <FaLock className="text-xs" />
                  </div>
                </div>
              </div>
              <form
                className="space-y-6"
                onSubmit={handleSubmit(createforgetPassword)}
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
                <button
                  type="submit"
                  className="w-full bg-[#16a34a] text-white py-3 px-4 rounded-xl hover:bg-[#15803d] transition-all duration-200 font-semibold text-lg shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Send Reset Code
                </button>
                <div className="text-center">
                  <a
                    className="inline-flex items-center gap-2 text-sm text-[#16a34a] hover:text-[#15803d] font-medium transition-colors"
                    href="/login"
                  >
                    <FaArrowLeftLong className="text-xs" />
                    Back to Sign In
                  </a>
                </div>
              </form>
              <div className="text-center mt-8 pt-6 border-t border-gray-100">
                <p className="text-gray-600">
                  Remember your password?{" "}
                  <Link
                    className="text-[#16a34a] hover:text-[#15803d] font-semibold transition-colors"
                    href="/login"
                  >
                    Sign In
                  </Link>
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
