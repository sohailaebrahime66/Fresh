"use client";
import {
  ChangPasswordSchema,
  ChangPasswordSchemaType,
} from "@/Schemas/auth.schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { signOut, useSession } from "next-auth/react";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { FaEye, FaLock } from "react-icons/fa";

export default function ChangePassword() {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const { data } = useSession();
  const token = data?.token;
  console.log("session datan ", data);

  const form = useForm({
    defaultValues: {
      password: "",
      rePassword: "",
      currentPassword: "",
    },
    resolver: zodResolver(ChangPasswordSchema),
  });
  const { handleSubmit, control } = form;

  async function ChangeUserPassword(data: ChangPasswordSchemaType) {
    try {
      const res = await fetch(
        "https://ecommerce.routemisr.com/api/v1/users/changeMyPassword",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            token: token || "",
          },
          body: JSON.stringify(data),
        },
      );
      const dataRes = await res.json();
      if (!res.ok) {
        console.log(" Error Response:", dataRes);
        setErrorMessage(dataRes?.errors?.msg || "Failed to update Password");
        return;
      }
      setErrorMessage(null);
      setSuccessMessage("Password updated successfully");
      await signOut({ redirect: true, callbackUrl: "/login" });
    } catch (error: any) {
      console.error(" Catch Error:", error.message || error);
    }
  }

  return (
    <>
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center">
              <FaLock className="text-2xl text-amber-600" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Change Password</h3>
              <p className="text-sm text-gray-500">
                Update your account password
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
          <form
            className="space-y-5"
            onSubmit={handleSubmit(ChangeUserPassword)}
          >
            <div>
              <Controller
                name="currentPassword"
                control={control}
                render={({ field, fieldState }) => (
                  <>
                    <div className="flex items-center justify-between mb-2">
                      <label
                        htmlFor="currentPassword"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Current Password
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
                        placeholder="Enter your current password"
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
                        placeholder="Enter your New Password"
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
                    <p className="text-xs text-gray-500 mt-1">
                      Must be at least 6 characters
                    </p>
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
                name="rePassword"
                control={control}
                render={({ field, fieldState }) => (
                  <>
                    <div className="flex items-center justify-between mb-2">
                      <label
                        htmlFor="rePassword"
                        className="block text-sm font-semibold text-gray-700 mb-2"
                      >
                        Confirm New Password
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
                        placeholder="Confirm your new password"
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
            <div className="pt-4">
              <button
              
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-600 text-white font-semibold hover:bg-amber-700 transition-colors disabled:opacity-50 shadow-lg shadow-amber-600/25"
              >
                <FaLock />
                Change Password
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
