import { VerfiyUserCode } from "@/actions/auth.action";
import { VerfiyCodeSchema, VerfiyCodeSchemaType } from "@/Schemas/auth.schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { FaCheck, FaCheckCircle, FaKey, FaLock } from "react-icons/fa";
import { FaArrowLeftLong, FaShieldHalved } from "react-icons/fa6";
import { MdError } from "react-icons/md";
import { toast } from "sonner";
import CreatePassword from "../CreatePassword/CreatePassword";

export default function VerfiyCode() {
  const [verfieyCodeResponse, setverfieyCodeResponse] =useState<any>(null);
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  const router = useRouter();
  const form = useForm<VerfiyCodeSchemaType>({
    defaultValues: {
      resetCode: "",
    },
    resolver: zodResolver(VerfiyCodeSchema),
  });

  const { handleSubmit, control } = form;


  async function VerfyCodePassword(data: VerfiyCodeSchemaType) {
    const response = await VerfiyUserCode(data);
    console.log("VerficationCode", response);
    setverfieyCodeResponse(response);

    if (response.status==="Success") {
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
              code vervied!
            </div>

            <div className="absolute bottom-0 left-0 h-1 bg-green-600 animate-progress w-full"></div>
          </div>
        ),
        {
          duration: 3000,
          position: "top-right",
        },
      );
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
      // toast error
    }
  }

  return (
    <>
      {verfieyCodeResponse?.status==="Success" ? (
        <CreatePassword />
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
                Check Your Email
              </h1>
              <p className="text-gray-600">
                Enter the 6-digit code sent to {email}
              </p>
            </div>
            <div className="flex items-center justify-center mb-8">
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 bg-[#16a34a] text-white">
                  <FaCheck className="text-xs" />
                </div>
                <div className="w-16 h-0.5 mx-2 transition-all duration-300 bg-[#16a34a]" />
              </div>
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 bg-[#16a34a] text-white ring-4 ring-[#dcfce7]">
                  <FaKey className="texr-xs " />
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
              onSubmit={handleSubmit(VerfyCodePassword)}
            >
              <div>
                <Controller
                  name="resetCode"
                  control={control}
                  render={({ field, fieldState }) => (
                    <>
                      <label
                        htmlFor="resetCode"
                        className="block text-sm font-semibold text-gray-700 mb-2"
                      >
                        Verification Code
                      </label>
                      <div className="relative">
                        <input
                          maxLength={6}
                          placeholder="••••••"
                          className={`w-full px-4 py-3 pl-12 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#22c55e] focus:ring-2 focus:ring-[#dcfce7] transition-all text-center text-2xl tracking-[0.5em] font-mono
                          ${
                            fieldState.error
                              ? "border-red-500"
                              : "border-gray-200"
                          }`}
                          {...field}
                          type="text"
                        />
                        <FaShieldHalved className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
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
              <div className="text-center">
                <p className="text-sm text-gray-500">
                  Didn&rsquo;t receive the code?{" "}
                  <button
                  
                    type="button"
                    className="text-[#16a34a] hover:text-[#15803d] font-semibold transition-colors "
                  >
                    Resend Code
                  </button>
                </p>
              </div>
              <button
                type="submit"
                className="w-full bg-[#16a34a] text-white py-3 px-4 rounded-xl hover:bg-[#15803d] transition-all duration-200 font-semibold text-lg shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Verify Code
              </button>
              <div className="text-center">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#16a34a] font-medium transition-colors"
                >
                  <FaArrowLeftLong className="text-xs" />
                  Change email address
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
