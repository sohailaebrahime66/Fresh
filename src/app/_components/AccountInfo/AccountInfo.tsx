"use client";

import {
  UserDataUpdateSchema,
  UserDataUpdateSchemaType,
} from "@/Schemas/auth.schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSession } from "next-auth/react";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { FaUser } from "react-icons/fa";
import { FaFloppyDisk } from "react-icons/fa6";
import { getToken } from 'next-auth/jwt';

export default function AccountInfo() {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  // Update profile
  const { data } = useSession();
  const UserData = data?.user;
  console.log("UserData", data);

  const form = useForm({
    values: {
      name: UserData?.name ?? "",
      email: "",
      phone: "",
    },
    resolver: zodResolver(UserDataUpdateSchema),
  });

  const { handleSubmit, control } = form;
  async function updateUserData(UserUpdated: UserDataUpdateSchemaType) {
    const token = data?.token;
    try {
      const res = await fetch(
        "https://ecommerce.routemisr.com/api/v1/users/updateMe/",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            ...(token && {token }),

          },
          body: JSON.stringify(UserUpdated),
        },
      );
      const dataRes = await res.json();
      if (!res.ok) {
        console.log(" Error Response:", dataRes);
        setErrorMessage(dataRes?.errors?.msg || "Failed to update profile");
        return;
      }
      setErrorMessage(null);
      setSuccessMessage("Profile updated successfully");

      console.log("UpdateeeeeeeDataaaa", dataRes);
    } catch (error: any) {
      console.error("🔥 Catch Error:", error.message || error);
    }
  }

  return (
    <>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">Account Settings</h2>
        <p className="text-gray-500 text-sm mt-1">
          Update your profile information and change your password
        </p>
      </div>
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-gray-100">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl bg-[#dcfce7] flex items-center justify-center">
              <FaUser className="text-2xl text-[#16a34a]" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Profile Information</h3>
              <p className="text-sm text-gray-500">
                Update your personal details
              </p>
            </div>
          </div>

          {errorMessage && (
            <div className="mb-6 p-4 rounded-xl text-sm font-medium bg-red-50 text-red-700 border border-red-200">
              {errorMessage}
            </div>
          )}
          {successMessage && (
            <div className="mb-6 p-4 rounded-xl text-sm font-medium bg-green-50 text-green-700 border border-green-200">
              {successMessage}
            </div>
          )}

          <form className="space-y-5" onSubmit={handleSubmit(updateUserData)}>
            <div>
              <Controller
                name="name"
                control={control}
                render={({ field, fieldState }) => (
                  <>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700 mb-2 "
                    >
                      Full Name
                    </label>
                    <input
                      placeholder="Enter your name"
                      type="text"
                      className={`w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#22c55e] focus:ring-2 focus:ring-[#22c55e]/20 outline-none transition-all ${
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
            <div>
              <Controller
                name="email"
                control={control}
                render={({ field, fieldState }) => (
                  <>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      placeholder="Enter your email"
                      type="email"
                      className={`w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#22c55e] focus:ring-2 focus:ring-[#22c55e]/20 outline-none transition-all ${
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
            {/* <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#22c55e] focus:ring-2 focus:ring-[#22c55e]/20 outline-none transition-all"
                
                type="email"
              />
            </div> */}
            <div>
              <Controller
                name="phone"
                control={control}
                render={({ field, fieldState }) => (
                  <>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Phone Number
                    </label>
                    <input
                      placeholder="01xxxxxxxxx"
                      type="tel"
                      className={`w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#22c55e] focus:ring-2 focus:ring-[#22c55e]/20 outline-none transition-all ${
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
            <div className="pt-4">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#16a34a] text-white font-semibold hover:bg-[#15803d] transition-colors disabled:opacity-50 shadow-lg shadow-[#16a34a]/25"
              >
                <FaFloppyDisk />
                Save Changes
              </button>
            </div>
          </form>
        </div>
        <div className="p-6 sm:p-8 bg-gray-50">
          <h3 className="font-bold text-gray-900 mb-4">Account Information</h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-gray-500">User ID</span>
              <span className="font-mono text-gray-700">
                {data?.id || ""}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-500">Role</span>
              <span className="px-3 py-1 rounded-lg bg-[#dcfce7] text-[#15803d] font-medium capitalize">
                user
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
