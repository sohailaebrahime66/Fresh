import { AddressData } from "@/api/types/routemisr.type";
import { AddAdressSchema, AddAdressSchemaType } from "@/Schemas/auth.schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { FaXmark } from "react-icons/fa6";

export default function EditAdress({
  onClose,
  onSuccess,
  token,
  addressID,
  address,
}: {
  onClose: () => void;
  onSuccess: () => void;
  addressID: string;
  token?: string;
  address: AddressData;
}) {
  const form = useForm<AddAdressSchemaType>({
    defaultValues: {
      name: address?.name || "",
      details: address?.details || "",
      phone: address?.phone || "",
      city: address?.city || "",
    },
    resolver: zodResolver(AddAdressSchema),
  });
  const { handleSubmit, control } = form;
  async function updateAdress(data: AddAdressSchemaType) {
    try {
      const res = await fetch(
        `https://ecommerce.routemisr.com/api/v1/addresses/${addressID}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            ...(token && { token }),
          },
          body: JSON.stringify(data),
        },
      );
      if (res.ok) {
        onSuccess();
        onClose();
      }
    } catch (error) {
      console.error("Error fetching user addresses:", error);
      return null;
    }
  }

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
        <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg p-6 sm:p-8 animate-in zoom-in-95 duration-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Edit Address</h2>
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 flex items-center justify-center transition-colors"
            >
              <FaXmark />
            </button>
          </div>
          <form className="space-y-5" onSubmit={handleSubmit(updateAdress)}>
            <div>
              <Controller
                name="name"
                control={control}
                render={({ field, fieldState }) => (
                  <>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Address Name
                    </label>
                    <input
                      type="text"
                      
                      className={`w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#22c55e] focus:ring-2 focus:ring-[#22c55e]/20 outline-none transition-all ${
                        fieldState.error
                          ? "border-red-500"
                          : "border-gray-400/40"
                      }`}
                      placeholder="e.g. Home, Office"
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
            </div>
            <div>
              <Controller
                name="details"
                control={control}
                render={({ field, fieldState }) => (
                  <>
                    <label
                      htmlFor="details"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Full Address
                    </label>
                    <textarea
                      placeholder="Street, building, apartment..."
                      rows={3}
                      required
                      
                      className={`w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#22c55e] focus:ring-2 focus:ring-[#22c55e]/20 outline-none transition-all resize-none ${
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
            <div className="grid grid-cols-2 gap-4">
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
                        required
                      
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
                  name="city"
                  control={control}
                  render={({ field, fieldState }) => (
                    <>
                      <label
                        htmlFor="city"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        City
                      </label>
                      <input
                        placeholder="Cairo"
                        type="text"
                        required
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
                Update
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
