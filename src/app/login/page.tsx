"use client";

import Image from "next/image";
import React, { useState } from "react";
import {
  FaCheckCircle,
  FaClock,
  FaEnvelope,
  FaEye,
  FaEyeSlash,
  FaFacebookF,
  FaGoogle,
  FaLock,
  FaStar,
  FaTruck,
  FaUsers,
} from "react-icons/fa";
import { FaShieldHalved } from "react-icons/fa6";
import signinBg from "../_assets/images/singinBg.png";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { LoginSchema, LoginSchemaType } from "@/Schemas/auth.schemas";
import { UserLogin } from "@/actions/auth.action";
import { MdError } from "react-icons/md";
import { toast } from "sonner";
import Link from "next/link";
import { signIn } from "next-auth/react";

export default function Login() {
  const router = useRouter();
  const form = useForm<LoginSchemaType>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(LoginSchema),
  });
  const { handleSubmit, control, watch } = form;
   const [showPassword, setShowPassword] = useState(false);

  async function loginSubmit(data: LoginSchemaType) {


   const response = await signIn("credentials", { ...data, redirect: false , callbackUrl: "/" })
  //  console.log("response",response);
   
      
      
      // const isLoginSussessfully = await UserLogin(data);
    if (response?.ok) {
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
              Login successfully!
            </div>

            <div className="absolute bottom-0 left-0 h-1 bg-green-600 animate-progress w-full"></div>
          </div>
        ),
        {
          duration: 3000,
          position: "top-right",
        },
      );
      router.push("/");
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
              {response?.error || "Login failed. Please try again."}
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
  }

  return (
    <>
      <div className="container py-16 mx-auto px-4" id="login-section">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          <div className="hidden lg:block">
            <div className="text-center space-y-6">
              <Image
                width={300}
                height={300}
                className="w-full h-96 object-cover rounded-2xl shadow-lg"
                alt="fresh vegetables and fruits shopping cart illustration, modern clean style, green theme"
                src={signinBg.src}
              />
              <div className="space-y-4">
                <h2 className="text-3xl font-bold text-gray-800">
                  FreshCart - Your One-Stop Shop for Fresh Products
                </h2>
                <p className="text-lg text-gray-600">
                  Join thousands of happy customers who trust FreshCart for
                  their daily grocery needs
                </p>
                <div className="flex items-center justify-center space-x-8 text-sm text-gray-500">
                  <div className="flex items-center">
                    <FaTruck className="text-[#16a34a] mr-2" />
                    Free Delivery
                  </div>
                  <div className="flex items-center">
                    <FaShieldHalved className="text-[#16a34a] mr-2" />
                    Secure Payment
                  </div>
                  <div className="flex items-center">
                    <FaClock className="text-[#16a34a] mr-2" />
                    24/7 Support
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full">
            <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
              <div className="text-center mb-8">
                <div className="flex items-center justify-center mb-4">
                  <span className="text-3xl font-bold text-[#16a34a]">
                    Fresh<span className="text-gray-800">Cart</span>
                  </span>
                </div>
                <h1 className="text-2xl font-bold text-gray-800 mb-2">
                  Welcome Back!
                </h1>
                <p className="text-gray-600">
                  Sign in to continue your fresh shopping experience
                </p>
              </div>
              <div className="space-y-3 mb-6">
                <button
                  type="button"
                  className="w-full flex items-center justify-center gap-3 py-3 px-4 border-2 border-gray-200 rounded-xl hover:border-[#86efac] hover:bg-[#f0fdf4] transition-all duration-200"
                >
                  <FaGoogle className="text-red-500 text-lg" />

                  <span className="font-medium text-gray-700">
                    Continue with Google
                  </span>
                </button>
                <button
                  type="button"
                  className="w-full flex items-center justify-center gap-3 py-3 px-4 border-2 border-gray-200 rounded-xl hover:border-[#86efac] hover:bg-[#f0fdf4] transition-all duration-200"
                >
                  <FaFacebookF className="text-blue-600 text-lg" />

                  <span className="font-medium text-gray-700">
                    Continue with Facebook
                  </span>
                </button>
              </div>
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500 font-medium">
                    OR CONTINUE WITH EMAIL
                  </span>
                </div>
              </div>
              <form className="space-y-6" onSubmit={handleSubmit(loginSubmit)}>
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
                    name="password"
                    control={control}
                    render={({ field, fieldState }) => (
                      <>
                        <div className="flex items-center justify-between mb-2">
                          <label
                            htmlFor="password"
                            className="block text-sm font-semibold text-gray-700 mb-2"
                          >
                            Password
                          </label>
                          <Link
                            className="text-sm text-[#16a34a] hover:text-[#15803d] cursor-pointer font-medium"
                            href="/forget-password"
                          >
                            Forgot Password?
                          </Link>
                        </div>

                        <div className="relative">
                          <input
                            className={`w-full px-4 py-3 pl-12 border-2 rounded-xl focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 transition-all fieldState.error
                          ${
                            fieldState.error
                              ? "border-red-500"
                              : "border-gray-200"
                          }`}
                            placeholder="Enter your password"
                            {...field}
                            type={showPassword ? "text" : "password"}
                          />

                          <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                          <button
                          onClick={() => setShowPassword(!showPassword)}
                            type="button"
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                          >
                            {showPassword ? <FaEyeSlash /> : <FaEye />}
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

                <div className="flex items-center justify-between">
                  <label className="flex items-center">
                    <input
                      className="h-4 w-4 text-[#16a34a] accent-[#16a34a] border-2 border-gray-300 rounded focus:ring-[#f0fdf4]0"
                      type="checkbox"
                      name="rememberMe"
                    />
                    <span className="ml-3 text-sm text-gray-700">
                      Keep me signed in
                    </span>
                  </label>
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#16a34a] text-white py-3 px-4 rounded-xl hover:bg-[#15803d] transition-all duration-200 font-semibold text-lg shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Sign In
                </button>
              </form>
              <div className="text-center mt-8 pt-6 border-t border-gray-100">
                <p className="text-gray-600">
                  New to FreshCart?
                  <Link
                    className="text-[#16a34a] hover:text-[#15803d] ms-2 font-semibold cursor-pointer"
                    href="/register"
                  >
                    Create an account
                  </Link>
                </p>
              </div>
              <div className="flex items-center justify-center space-x-6 mt-6 text-xs text-gray-500">
                <div className="flex items-center">
                  <FaLock className="mr-1" />
                  SSL Secured
                </div>
                <div className="flex items-center">
                  <FaUsers className="mr-1" />
                  50K+ Users
                </div>
                <div className="flex items-center">
                  <FaStar className="mr-1" />
                  4.9 Rating
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
