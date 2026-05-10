import React from "react";
import { FaShieldHalved } from "react-icons/fa6";
import Link from "next/link";
import ArticalOne from "../_components/Articals/ArticalOne/ArticalOne";
import ArticalTwo from "../_components/Articals/ArticalTwo/ArticalTwo";
import ArticalThree from "../_components/Articals/ArticalThree/ArticalThree";
import ArticalFour from "../_components/Articals/ArticalFour/ArticalFour";
import ArticalFiveSix from "../_components/Articals/ArticalFiveSix/ArticalFiveSix";
import ArticalSeven8 from "../_components/Articals/ArticalSeven8/ArticalSeven8";
import { FaArrowLeft } from "react-icons/fa";

export default function page() {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        <div className="bg-gradient-to-br from-[#16a34a] via-[#22c55e] to-[#4ade80] text-white">
          <div className="container mx-auto px-4 py-12 sm:py-16">
            <nav className="flex items-center gap-2 text-sm text-white/70 mb-8">
              <Link
                className="hover:text-white transition-colors duration-200"
                href="/"
              >
                Home
              </Link>
              <span className="text-white/40">/</span>
              <span className="text-white font-medium">Privacy Policy</span>
            </nav>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div className="w-20 h-20 rounded-3xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-2xl shadow-[#134e28]/30 ring-1 ring-white/30">
                <FaShieldHalved className="text-4xl" />
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                  Privacy Policy
                </h1>
                <p className="text-white/80 mt-2 text-lg">
                  Last updated: February 2026
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-4 py-12">
          <div className="bg-gradient-to-r from-[#f0fdf4] to-[#dcfce7]/50 border border-[#bbf7d0] rounded-3xl p-6 sm:p-8 mb-12 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#22c55e] flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#22c55e]/25">
                <FaShieldHalved className="text-xl text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#134e28] mb-2">
                  Your Privacy Matters
                </h2>
                <p className="text-[#14532d] leading-relaxed">
                  This Privacy Policy describes how FreshCart collects, uses,
                  and protects your personal information when you use our
                  services. We are committed to ensuring that your privacy is
                  protected.
                </p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <ArticalOne />
            <ArticalTwo />
            <ArticalThree />
            <ArticalFour />
            <ArticalFiveSix />
            <ArticalSeven8 />
          </div>
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <Link
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200 font-medium transition-all duration-200"
                href="/"
              >
                <FaArrowLeft  className="text-sm" />

                Back to Home
              </Link>
              <Link
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#22c55e] text-white hover:bg-[#16a34a] font-medium shadow-lg shadow-[#22c55e]/25 transition-all duration-200"
                href="/terms"
              >
                View Terms of Service<span className="text-lg">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
