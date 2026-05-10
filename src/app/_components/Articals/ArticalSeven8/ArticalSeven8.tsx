import React from "react";
import { FaClock, FaEnvelope } from "react-icons/fa";

export default function ArticalSeven8() {
  return (
    <>
      {" "}
      <section className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-sm hover:shadow-lg hover:border-[#dcfce7] transition-all duration-300 group">
        <div className="flex items-start gap-4 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#dcfce7] to-[#f0fdf4] flex items-center justify-center flex-shrink-0 group-hover:from-[#22c55e] group-hover:to-[#4ade80] transition-all duration-300">
            <FaClock className=" text-xl text-[#16a34a] group-hover:text-white transition-colors duration-300" /> 
          </div>
          <div>
            <span className="text-xs font-bold text-[#16a34a] uppercase tracking-wider">
              Article 7
            </span>
            <h2 className="text-xl font-bold text-gray-900">Data Retention</h2>
          </div>
        </div>
        <p className="text-sm text-gray-600 leading-relaxed">
          We retain your personal information only for as long as necessary to
          fulfill the purposes outlined in this policy, or as required by law.
          Account data is deleted within 30 days of account closure upon
          request.
        </p>
      </section>
      <section className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-sm hover:shadow-lg hover:border-[#dcfce7] transition-all duration-300 group">
        <div className="flex items-start gap-4 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#dcfce7] to-[#f0fdf4] flex items-center justify-center flex-shrink-0 group-hover:from-[#22c55e] group-hover:to-[#4ade80] transition-all duration-300">
            <FaEnvelope  className=" text-xl text-[#16a34a] group-hover:text-white transition-colors duration-300" />
          </div>
          <div>
            <span className="text-xs font-bold text-[#16a34a] uppercase tracking-wider">
              Article 8
            </span>
            <h2 className="text-xl font-bold text-gray-900">Contact Us</h2>
          </div>
        </div>
        <p className="text-sm text-gray-600 leading-relaxed">
          For questions about this Privacy Policy or to exercise your rights,
          contact our Data Protection Officer at{" "}
          <a
            href="mailto:privacy@freshcart.com"
            className="text-[#16a34a] hover:text-[#15803d] font-semibold hover:underline"
          >
            privacy@freshcart.com
          </a>
        </p>
      </section>
    </>
  );
}
