import React from "react";
import { FaDatabase } from "react-icons/fa";

export default function ArticalOne() {
  return (
    <>
      <section className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-sm hover:shadow-lg hover:border-[#dcfce7] transition-all duration-300 group">
        <div className="flex items-start gap-4 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#dcfce7] to-[#f0fdf4] flex items-center justify-center shrink-0 group-hover:from-[#22c55e] group-hover:to-[#4ade80] transition-all duration-300">
            <FaDatabase className="text-xl text-[#16a34a] group-hover:text-white transition-colors duration-300" />
          </div>
          <div>
            <span className="text-xs font-bold text-[#16a34a] uppercase tracking-wider">
              Article 1
            </span>
            <h2 className="text-xl font-bold text-gray-900">
              Information We Collect
            </h2>
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex items-start gap-3 text-gray-600 leading-relaxed">
            <span className="text-xs font-bold text-[#22c55e] bg-[#f0fdf4] px-2 py-0.5 rounded-md mt-0.5 shrink-0">
              1.1
            </span>
            <p className="text-sm">
              <strong className="text-gray-800">Personal Data: </strong>
              Name, email address, phone number, and shipping address.
            </p>
          </div>
          <div className="flex items-start gap-3 text-gray-600 leading-relaxed">
            <span className="text-xs font-bold text-[#22c55e] bg-[#f0fdf4] px-2 py-0.5 rounded-md mt-0.5 shrink-0">
              1.2
            </span>
            <p className="text-sm">
              <strong className="text-gray-800">Payment Data: </strong>
              Credit card information processed securely through our payment
              providers.
            </p>
          </div>
          <div className="flex items-start gap-3 text-gray-600 leading-relaxed">
            <span className="text-xs font-bold text-[#22c55e] bg-[#f0fdf4] px-2 py-0.5 rounded-md mt-0.5 shrink-0">
              1.3
            </span>
            <p className="text-sm">
              <strong className="text-gray-800">Technical Data: </strong>
              IP address, browser type, device information, and access times.
            </p>
          </div>
          <div className="flex items-start gap-3 text-gray-600 leading-relaxed">
            <span className="text-xs font-bold text-[#22c55e] bg-[#f0fdf4] px-2 py-0.5 rounded-md mt-0.5 shrink-0">
              1.4
            </span>
            <p className="text-sm">
              <strong className="text-gray-800">Usage Data: </strong>Pages
              viewed, products browsed, and actions taken within our platform.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
