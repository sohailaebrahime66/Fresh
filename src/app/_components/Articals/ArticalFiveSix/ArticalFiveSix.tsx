import React from "react";
import { FaCookie, FaUserCheck } from "react-icons/fa";

export default function ArticalFiveSix() {
  return (
    <>
      <section className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-sm hover:shadow-lg hover:border-[#dcfce7] transition-all duration-300 group">
        <div className="flex items-start gap-4 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#dcfce7] to-[#f0fdf4] flex items-center justify-center flex-shrink-0 group-hover:from-[#22c55e] group-hover:to-[#4ade80] transition-all duration-300">
            <FaUserCheck  className="text-xl text-[#16a34a] group-hover:text-white transition-colors duration-300"/>
            
          </div>
          <div>
            <span className="text-xs font-bold text-[#16a34a] uppercase tracking-wider">
              Article 5
            </span>
            <h2 className="text-xl font-bold text-gray-900">Your Rights</h2>
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex items-start gap-3 text-gray-600 leading-relaxed">
            <span className="text-xs font-bold text-[#22c55e] bg-[#f0fdf4] px-2 py-0.5 rounded-md mt-0.5 flex-shrink-0">
              5.1
            </span>
            <p className="text-sm">
              <strong className="text-gray-800">Access: </strong>Request a copy
              of your personal data.
            </p>
          </div>
          <div className="flex items-start gap-3 text-gray-600 leading-relaxed">
            <span className="text-xs font-bold text-[#22c55e] bg-[#f0fdf4] px-2 py-0.5 rounded-md mt-0.5 flex-shrink-0">
              5.2
            </span>
            <p className="text-sm">
              <strong className="text-gray-800">Rectification: </strong>Request
              correction of inaccurate data.
            </p>
          </div>
          <div className="flex items-start gap-3 text-gray-600 leading-relaxed">
            <span className="text-xs font-bold text-[#22c55e] bg-[#f0fdf4] px-2 py-0.5 rounded-md mt-0.5 flex-shrink-0">
              5.3
            </span>
            <p className="text-sm">
              <strong className="text-gray-800">Erasure: </strong>Request
              deletion of your personal data.
            </p>
          </div>
          <div className="flex items-start gap-3 text-gray-600 leading-relaxed">
            <span className="text-xs font-bold text-[#22c55e] bg-[#f0fdf4] px-2 py-0.5 rounded-md mt-0.5 flex-shrink-0">
              5.4
            </span>
            <p className="text-sm">
              <strong className="text-gray-800">Portability: </strong>Request
              your data in a portable format.
            </p>
          </div>
          <div className="flex items-start gap-3 text-gray-600 leading-relaxed">
            <span className="text-xs font-bold text-[#22c55e] bg-[#f0fdf4] px-2 py-0.5 rounded-md mt-0.5 flex-shrink-0">
              5.5
            </span>
            <p className="text-sm">
              <strong className="text-gray-800">Opt-out: </strong>Unsubscribe
              from marketing communications at any time.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-sm hover:shadow-lg hover:border-[#dcfce7] transition-all duration-300 group">
        <div className="flex items-start gap-4 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#dcfce7] to-[#f0fdf4] flex items-center justify-center flex-shrink-0 group-hover:from-[#22c55e] group-hover:to-[#4ade80] transition-all duration-300">
            <FaCookie className=" text-xl text-[#16a34a] group-hover:text-white transition-colors duration-300" />
          </div>
          <div>
            <span className="text-xs font-bold text-[#16a34a] uppercase tracking-wider">
              Article 6
            </span>
            <h2 className="text-xl font-bold text-gray-900">Cookies</h2>
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex items-start gap-3 text-gray-600 leading-relaxed">
            <span className="text-xs font-bold text-[#22c55e] bg-[#f0fdf4] px-2 py-0.5 rounded-md mt-0.5 flex-shrink-0">
              6.1
            </span>
            <p className="text-sm">
              We use cookies to enhance your browsing experience and remember
              preferences.
            </p>
          </div>
          <div className="flex items-start gap-3 text-gray-600 leading-relaxed">
            <span className="text-xs font-bold text-[#22c55e] bg-[#f0fdf4] px-2 py-0.5 rounded-md mt-0.5 flex-shrink-0">
              6.2
            </span>
            <p className="text-sm">
              You can control cookie settings through your browser preferences.
            </p>
          </div>
          <div className="flex items-start gap-3 text-gray-600 leading-relaxed">
            <span className="text-xs font-bold text-[#22c55e] bg-[#f0fdf4] px-2 py-0.5 rounded-md mt-0.5 flex-shrink-0">
              6.3
            </span>
            <p className="text-sm">
              Disabling cookies may affect the functionality of certain
              features.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
