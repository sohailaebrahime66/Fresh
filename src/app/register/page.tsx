"use client";

import Image from "next/image";
import React from "react";
import {
  FaCheckCircle,
  FaFacebookF,
  FaGoogle,
  FaStar,
  FaUserPlus,
} from "react-icons/fa";
import { FaShieldHalved, FaTruckFast } from "react-icons/fa6";
import reviewauthor from "../../app/_assets/images/review-author.png";
import Link from "next/link";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RegisterSchema, RegisterSchemaType } from "@/Schemas/auth.schemas";
import { UserRegister } from "@/actions/auth.action";
import { toast } from "sonner";
import { MdError } from "react-icons/md";
import { useRouter } from "next/navigation";

export default function Register() {
  const router = useRouter();
  const form = useForm<RegisterSchemaType>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
      terms: false,
    },
    resolver: zodResolver(RegisterSchema),
  });

  const { handleSubmit, control, watch } = form;
  const passwordValue = watch("password");
  function getPasswordStrength(password: string) {
    let score = 0;

    if (!password) return { text: "", width: "0%", color: "bg-gray-300" };

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[@$!%*?&]/.test(password)) score++;

    if (score <= 2) return { text: "Weak", width: "33%", color: "bg-red-500" };

    if (score === 3 || score === 4)
      return { text: "Medium", width: "66%", color: "bg-yellow-500" };

    return { text: "Strong", width: "100%", color: "bg-green-500" };
  }
  const strength = getPasswordStrength(passwordValue);

  async function registerSubmit(data: RegisterSchemaType) {
    const isRegisterSuccessfully = await UserRegister(data);
    if (isRegisterSuccessfully) {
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
              Account created successfully!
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
  }

  return (
    <main className="py-10">
      <div className="container max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 p-4">
        <div>
          <h1 className="text-4xl font-bold">
            Welcome to
            <span className="text-[#16a34a]">FreshCart</span>
          </h1>
          <p className="text-xl mt-2 mb-4">
            Join thousands of happy customers who enjoy fresh groceries
            delivered right to their doorstep.
          </p>
          <ul className="*:flex *:items-start *:gap-4 space-y-6 my-8">
            <li>
              <div className="icon size-12 text-lg bg-[#bbf7d0] text-[#16a34a] rounded-full flex justify-center items-center">
                <FaStar />
              </div>
              <div className="content">
                <h2 className="text-lg font-semibold">Premium Quality</h2>
                <p className="text-gray-600">
                  Premium quality products sourced from trusted suppliers.
                </p>
              </div>
            </li>
            <li>
              <div className="icon size-12 text-lg bg-[#bbf7d0] text-[#16a34a] rounded-full flex justify-center items-center">
                <FaTruckFast />
              </div>
              <div className="content">
                <h2 className="text-lg font-semibold">Fast Delivery</h2>
                <p className="text-gray-600">
                  Same-day delivery available in most areas
                </p>
              </div>
            </li>
            <li>
              <div className="icon size-12 text-lg bg-[#bbf7d0] text-[#16a34a] rounded-full flex justify-center items-center">
                <FaShieldHalved />
              </div>
              <div className="content">
                <h2 className="text-lg font-semibold">Secure Shopping</h2>
                <p className="text-gray-600">
                  Your data and payments are completely secure
                </p>
              </div>
            </li>
          </ul>
          <div className="review bg-white shadow-sm p-4 rounded-md">
            <div className="author flex items-center gap-4 mb-4">
              <Image
                alt="Review author"
                width={300}
                height={300}
                className="size-12 rounded-full text-transparent"
                src={reviewauthor}
              />
              <div>
                <h3>Sarah Johnson</h3>
                <div className="flex gap-1 *:text-yellow-300">
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                </div>
              </div>
            </div>
            <blockquote>
              <p className="italic text-gray-600">
                &rdquo; FreshCart has transformed my shopping experience. The
                quality of the products is outstanding, and the delivery is
                always on time. Highly recommend! &ldquo;
              </p>
            </blockquote>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-lg px-6 py-10">
          <h2 className="text-center text-3xl font-semibold mb-2">
            Create Your Account
          </h2>
          <p className="text-center">Start your fresh journey with us today</p>
          <div className="register-options flex gap-2 *:grow my-10">
            <button
              type="button"
              className="rounded-lg  px-4 py-2 font-semibold text-gray-900 transition duration-200 bg-transparent border border-gray-300 hover:bg-gray-100 flex justify-center items-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <FaGoogle className="me-2 text-red-600" />
              <span>Google</span>
            </button>
            <button
              type="button"
              className="rounded-lg  px-4 py-2 font-semibold text-gray-900 transition duration-200 bg-transparent border border-gray-300 hover:bg-gray-100 flex justify-center items-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <FaFacebookF className="me-2 text-blue-600" />
              <span>Facebook</span>
            </button>
          </div>
          <div className="divider relative w-full h-0.5 bg-gray-300/30 my-4 flex items-center before:content-['or'] before:absolute before:top-1/2 before:left-1/2 before:-translate-1/2 before:bg-white before:px-4">
            <span className="sr-only">or</span>
          </div>
          <form
            className="space-y-7"
            noValidate
            onSubmit={handleSubmit(registerSubmit)}
          >
            <div className="flex flex-col gap-2">
              <Controller
                name="name"
                control={control}
                render={({ field, fieldState }) => (
                  <>
                    <label htmlFor="name">Name*</label>
                    <input
                      type="text"
                      className={`rounded-md border px-3 py-2 ${
                        fieldState.error
                          ? "border-red-500"
                          : "border-gray-400/40"
                      }`}
                      placeholder="Ali"
                      {...field}
                    />
                    {fieldState.error && (
                      <p className="text-red-500 text-sm mt-1">
                        {fieldState.error.message}
                      </p>
                    )}
                  </>
                )}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Controller
                name="email"
                control={control}
                render={({ field, fieldState }) => (
                  <>
                    <label htmlFor="email">Email*</label>
                    <input
                      type="email"
                      className={`rounded-md border px-3 py-2 ${
                        fieldState.error
                          ? "border-red-500"
                          : "border-gray-400/40"
                      }`}
                      placeholder="ali@example.com"
                      {...field}
                    />
                    {fieldState.error && (
                      <p className="text-red-500 text-sm mt-1">
                        {fieldState.error.message}
                      </p>
                    )}
                  </>
                )}
              />
              {/* <label htmlFor="email">Email*</label>
              <input
                type="email"
                {...register("email")}
                className="rounded-md border border-gray-400/40 px-3 py-2"
                placeholder="ali@example.com"
              /> */}
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex flex-col gap-2">
                <Controller
                  name="password"
                  control={control}
                  render={({ field, fieldState }) => (
                    <>
                      <label htmlFor="password">Password*</label>
                      <input
                        type="password"
                        className={`rounded-md border px-3 py-2 ${
                          fieldState.error
                            ? "border-red-500"
                            : "border-gray-400/40"
                        }`}
                        placeholder="create a strong password"
                        {...field}
                      />
                      {fieldState.error && (
                        <p className="text-red-500 text-sm mt-1">
                          {fieldState.error.message}
                        </p>
                      )}
                    </>
                  )}
                />
                <div className="password-requirements">
                  <div className="flex items-center gap-2">
                    <div className="bar grow h-1 bg-gray-200 rounded-md overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ease-out ${strength.color}`}
                        style={{ width: strength.width }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium min-w-12.5">
                      {strength.text}
                    </span>
                  </div>
                </div>
                <p className="text-gray-500 -mt-2 text-xs">
                  Must be at least 8 characters with numbers and symbols
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Controller
                name="rePassword"
                control={control}
                render={({ field, fieldState }) => (
                  <>
                    <label htmlFor="rePassword">Confirm Password*</label>
                    <input
                      type="password"
                      placeholder="confirm your password"
                      className={`rounded-md border px-3 py-2 ${
                        fieldState.error
                          ? "border-red-500"
                          : "border-gray-400/40"
                      }`}
                      {...field}
                    />
                    {fieldState.error && (
                      <p className="text-red-500 text-sm mt-1">
                        {fieldState.error.message}
                      </p>
                    )}
                  </>
                )}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Controller
                name="phone"
                control={control}
                render={({ field, fieldState }) => (
                  <>
                    <label htmlFor="phone">Phone Number*</label>
                    <input
                      type="tel"
                      className={`rounded-md border px-3 py-2 ${
                        fieldState.error
                          ? "border-red-500"
                          : "border-gray-400/40"
                      }`}
                      placeholder="+20 123 456 7890"
                      {...field}
                    />
                    {fieldState.error && (
                      <p className="text-red-500 text-sm mt-1">
                        {fieldState.error.message}
                      </p>
                    )}
                  </>
                )}
              />

              {/* <label htmlFor="phone">Phone Number*</label>
              <input
                type="tel"
                {...register("phone")}
                className="rounded-md border border-gray-400/40 px-3 py-2"
                placeholder="+1 234 567 8900"
              /> */}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <Controller
                  name="terms"
                  control={control}
                  render={({ field, fieldState }) => (
                    <>
                      <input
                        type="checkbox"
                        checked={field.value}
                        onChange={(e) => field.onChange(e.target.checked)}
                        onBlur={field.onBlur}
                        name={field.name}
                        ref={field.ref}
                        className="size-4 accent-[#16a34a]"
                      />
                      <label htmlFor="terms" className="ms-2">
                        I agree to the{" "}
                        <Link
                          className="text-[#16a34a] hover:underline"
                          href="/terms"
                        >
                          Terms of Service
                        </Link>{" "}
                        and{" "}
                        <Link
                          className="text-[#16a34a] hover:underline"
                          href="/privacy-policy"
                        >
                          Privacy Policy
                        </Link>{" "}
                        *
                      </label>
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
            <button
              type="submit"
              className="w-full flex items-center justify-center bg-[#16a34a] text-white py-3 px-4 rounded-xl hover:bg-[#15803d] transition-all duration-200 font-semibold text-lg shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <FaUserPlus className="me-2" />
              Create My Account
            </button>
          </form>
          <p className="border-t pt-10 border-gray-300/30 my-4 text-center">
            Already have an account?{" "}
            <Link
              className="text-[#16a34a] hover:underline font-medium"
              href="/login"
            >
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
