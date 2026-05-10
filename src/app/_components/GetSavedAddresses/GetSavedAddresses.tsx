import { getUserAddresses } from "@/api/services/routemisr.service";
import { AddressData } from "@/api/types/routemisr.type";
import React from "react";
import {
  FaBookmark,
  FaCheck,
  FaCity,
  FaPhoneAlt,
  FaPlus,
} from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";

export default function GetSavedAddresses({
  selectedAddress,
  setSelectedAddress,
}: {
  selectedAddress: AddressData | null;
  setSelectedAddress: React.Dispatch<React.SetStateAction<AddressData | null>>;
}) {
  const savedaddress = {
    data: [
      {
        _id: "1",
        name: "Home",
        details: "306 st-maadi-saqur",
        phone: "01098285305",
        city: "Cairo",
      },
    ],
  };
  return (
    <>
      {savedaddress?.data.length > 0 && (
        <div className="pb-5 border-b border-gray-100">
          <div className="flex items-center gap-2 mb-3">
            <FaBookmark className="text-[#22c55e] text-sm" />
            <span className="font-semibold text-gray-800">Saved Addresses</span>
          </div>
          <div className="space-y-3">
            <p className="text-sm font-medium text-gray-600">
              Select a saved address or enter a new one below
            </p>
            {savedaddress?.data.map((address) => (
              <button
                key={address._id}
                type="button"
                onClick={() => setSelectedAddress(address)}
                className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-200 
              ${
                selectedAddress?._id === address._id
                  ? "border-[#22c55e] bg-[#f0fdf4] ring-2 ring-[#22c55e]/20"
                  : "border-gray-200 hover:border-[#bbf7d0] hover:bg-gray-50"
              }
            `}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors
                    ${
                      selectedAddress?._id === address._id
                        ? "bg-[#22c55e] text-white"
                        : "bg-gray-100 text-gray-500"
                    }
                  `}
                  >
                    {selectedAddress?._id === address._id ? (
                      <FaCheck />
                    ) : (
                      <FaLocationDot />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900">
                      {address.name}
                    </p>
                    <p className="text-sm text-gray-600 mt-0.5 line-clamp-1">
                      {address.details}
                    </p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <FaPhoneAlt className="text-[10px]" />
                        {address.phone}
                      </span>
                      <span className="flex items-center gap-1">
                        <FaCity className="text-[10px]" />
                        {address.city}
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
            <button
              type="button"
              onClick={() => setSelectedAddress(null)}
              //  border-gray-300 hover:border-primary-300 hover:bg-gray-50
              className={`w-full p-4 rounded-xl border-2 text-left border-dashed transition-all duration-200
              ${
                selectedAddress === null
                  ? "border-[#22c55e] bg-[#f0fdf4]"
                  : "border-gray-300 hover:border-primary-300 hover:bg-gray-50"
              }
            `}
            >
              <div className="flex items-center gap-3">
                {/* bg-gray-100 text-gray-500 */}
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center ${selectedAddress === null ? "bg-[#22c55e] text-white" : "bg-gray-100 text-gray-500"} `}
                >
                  <FaPlus className="" />
                </div>
                <div>
                  <p
                    className={`font-semibold    ${selectedAddress === null ? "text-[#15803d]" : "text-gray-700 "} `}
                  >
                    Use a different address
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Enter a new shipping address manually
                  </p>
                </div>
              </div>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
