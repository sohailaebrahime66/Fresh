"use client";
import { AddressData, AddressesResponse } from "@/api/types/routemisr.type";
import { useSession } from "next-auth/react";

import { useEffect, useState } from "react";
import { FaCity, FaPen, FaPhoneAlt, FaPlus } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import DeleteAdress from "../DeletAdress/DeleteAdress";
import EditAdress from "../EditAddress/EditAdress";

export default function UserAdresses({ refresh }: { refresh: number }) {
  const [showModal, setShowModal] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState<AddressData | null>(
    null,
  );
  const [Update, setUpdate] = useState(0);

  const { data } = useSession();
  const token = data?.token;

  // console.log("tokkkkkken", token);

  const [userDataAdress, setuserDataAdress] = useState<AddressData[] >([]);
  const [AddressData, setAddressData] = useState<AddressesResponse | null>(
    null,
  );

  async function getUserAddresses(): Promise<AddressesResponse > {
    try {
      const response = await fetch(
        "https://ecommerce.routemisr.com/api/v1/addresses",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",

            ...(token && { token }),
          },
        },
      );
      if (!response.ok) {
        throw new Error("Failed to fetch user addresses");
      }
      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching user addresses:", error);
            throw new Error(
         `Error fetching user addresses ${error}`,
      );
      
    }
  }

  useEffect(() => {
    if (!token) return;

    getUserAddresses().then((addresses) => {
      setuserDataAdress(addresses.data);
      setAddressData(addresses);
      console.log("User Addresses:", addresses);
    });
  }, [token, refresh,Update]);

  function handleRemove(id: string) {
    setuserDataAdress((prev) => prev.filter((item) => item._id !== id));
  }

  return (
    <>
      {AddressData?.results === 0 ? (
        <div className="bg-white rounded-3xl border border-gray-100 p-12 text-center">
          <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-5">
            <FaLocationDot className="text-3xl text-gray-400" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">
            No Addresses Yet
          </h3>
          <p className="text-gray-500 mb-6 max-w-sm mx-auto">
            Add your first delivery address to make checkout faster and easier.
          </p>
          <button className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#16a34a] text-white font-semibold hover:bg-[#15803d] transition-colors shadow-lg shadow-[#16a34a]/25">
            <FaPlus />
            Add Your First Address
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {userDataAdress.map((address) => (
            <div
              key={address._id}
              className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md hover:border-[#dcfce7] transition-all duration-200 group"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-11 h-11 rounded-xl bg-[#f0fdf4] flex items-center justify-center shrink-0 group-hover:bg-[#dcfce7] transition-colors">
                    <FaLocationDot className="text-lg text-[#16a34a]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-900 mb-1">
                      {address.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {address.details}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1.5">
                        <FaPhoneAlt className="text-xs" />
                        {address.phone}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <FaCity className="text-xs" />
                        {address.city}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setSelectedAddress(address);
                      setShowModal(true);
                    }}
                    className="w-9 h-9 rounded-lg bg-gray-100 text-gray-600 hover:bg-[#dcfce7] hover:text-[#16a34a] flex items-center justify-center transition-colors"
                    title="Edit address"
                  >
                    <FaPen className="text-sm" />
                  </button>
                  <DeleteAdress
                    addresId={address._id}
                    token={token}
                    onDelete={handleRemove}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    {showModal && selectedAddress && (
  <EditAdress
    addressID={selectedAddress._id}
    address={selectedAddress}
    token={token}
    onClose={() => setShowModal(false)}
    onSuccess={() => setUpdate((prev) => prev + 1)}
  />
)}
    </>
  );
}
