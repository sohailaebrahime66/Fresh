import AccountInfo from "@/app/_components/AccountInfo/AccountInfo";
import ChangePassword from "@/app/_components/ChangePassword/ChangePassword";
import ProfileHeading from "@/app/_components/UserProfile/ProfileHeading";
import Link from "next/link";
import React from "react";
import { FaChevronRight } from "react-icons/fa";
import { FaGear, FaLocationDot } from "react-icons/fa6";

export default function page() {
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
                      className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                      href="/profile/addresses"
                    >
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors bg-gray-100 text-gray-500 group-hover:bg-gray-200">
                        <FaLocationDot className=" text-sm" />
                      </div>
                      <span className="font-medium flex-1">My Addresses</span>
                      <FaChevronRight className="text-xs transition-transform text-gray-400" />
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group bg-[#f0fdf4] text-[#15803d]"
                      href="/profile/settings"
                    >
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors bg-[#22c55e] text-white">
                        <FaGear className="text-sm" />
                      </div>
                      <span className="font-medium flex-1">Settings</span>
                      <FaChevronRight className=" text-xs transition-transform text-[#22c55e]" />
                    </Link>
                  </li>
                </ul>
              </nav>
            </aside>
            <main className="flex-1 min-w-0">
              <div className="space-y-6">
                <AccountInfo />

                <ChangePassword />
              </div>
            </main>
          </div>
        </div>
      </div>
    </>
  );
}
