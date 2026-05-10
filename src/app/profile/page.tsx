"use client";
import AddAdresse from "@/app/_components/AddAdresse/AddAdresse";
import EditAdress from "@/app/_components/EditAddress/EditAdress";
import UserAdresses from "@/app/_components/UserAdresses/UserAdresses";
import Link from "next/link";
import React, { useState } from "react";
import { FaChevronRight, FaPlus, FaUser } from "react-icons/fa";
import { FaGear, FaLocationDot } from "react-icons/fa6";
import ProfileHeading from "../_components/ProfileHeading/ProfileHeading";

export default function UserPrpfile() {
  const [showModal, setShowModal] = useState(false);
  const [refresh, setRefresh] = useState(0);
  return (
    <>
      <div className="min-h-screen bg-gray-50/50">
        <ProfileHeading />
        
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
            <aside className="w-full lg:w-72 shrink-0">
              <nav className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-gray-100">
                  <h2 className="font-bold text-gray-900">My Account</h2>
                </div>
                <ul className="p-2">
                  <li>
                    <Link
                      className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group bg-[#f0fdf4] text-[#15803d]"
                      href="/profile/addresses"
                    >
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors bg-[#22c55e] text-white">
                        <FaLocationDot className="text-sm" />
                      </div>
                      <span className="font-medium flex-1">My Addresses</span>
                      <FaChevronRight className="text-xs transition-transform text-[#22c55e]" />
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                      href="/profile/settings"
                    >
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors bg-gray-100 text-gray-500 group-hover:bg-gray-200">
                        <FaGear className="text-sm" />
                      </div>
                      <span className="font-medium flex-1">Settings</span>
                      <FaChevronRight className="text-xs transition-transform text-gray-400" />
                    </Link>
                  </li>
                </ul>
              </nav>
            </aside>
            <main className="flex-1 min-w-0">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">
                      My Addresses
                    </h2>
                    <p className="text-gray-500 text-sm mt-1">
                      Manage your saved delivery addresses
                    </p>
                  </div>
                  <button
                    onClick={() => setShowModal(true)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#16a34a] text-white font-semibold hover:bg-[#15803d] transition-colors shadow-lg shadow-[#16a34a]/25"
                  >
                    <FaPlus className="text-xs" />
                    Add Address
                  </button>
                </div>
                <UserAdresses refresh={refresh} />
                
                {showModal && (
                  <AddAdresse
                    onClose={() => setShowModal(false)}
                    onSuccess={() => setRefresh((prev) => prev + 1)}
                  />
                )}
                
              </div>
            </main>
          </div>
        </div>
      </div>
    </>
  );
}
