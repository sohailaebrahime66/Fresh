"use client";
import { Product } from "@/api/types/routemisr.type";
import React, { useState } from "react";
import { FaBox, FaCheck, FaStar, FaTruck } from "react-icons/fa";
import ProudectTabReview from "../ProudectTabReview/ProudectTabReview";
import ProudectShipping from "../ProudectShipping/ProudectShipping";

export default function ProudectTabs({
  proudectdataDetail,
}: {
  proudectdataDetail: Product;
}) {
  const [activeTab, setActiveTab] = useState("details");
  return (
    <>
      <section id="product-details-tabs" className="py-8">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="border-b border-gray-200">
              <div className="flex overflow-x-auto scrollbar-hide">
                <button
                  onClick={() => setActiveTab("details")}
                  className={`flex items-center gap-2 px-6 py-4 font-medium whitespace-nowrap transition
              ${
                activeTab === "details"
                  ? "text-green-600 border-b-2 border-green-600 bg-green-50"
                  : "text-gray-600 hover:text-green-600"
              }`}
                >
                  <FaBox className="text-sm" />
                  Product Details
                </button>
                <button
                  onClick={() => setActiveTab("reviews")}
                  className={`flex items-center gap-2 px-6 py-4 font-medium whitespace-nowrap transition
              ${
                activeTab === "reviews"
                  ? "text-green-600 border-b-2 border-green-600 bg-green-50"
                  : "text-gray-600 hover:text-green-600"
              }`}
                >
                  <FaStar className="text-sm" />
                  Reviews ({proudectdataDetail?.ratingsQuantity})
                </button>
                <button
                  onClick={() => setActiveTab("shipping")}
                  className={`flex items-center gap-2 px-6 py-4 font-medium whitespace-nowrap transition
              ${
                activeTab === "shipping"
                  ? "text-green-600 border-b-2 border-green-600 bg-green-50"
                  : "text-gray-600 hover:text-green-600"
              }`}
                >
                  <FaTruck className="text-sm" />
                  Shipping &amp; Returns
                </button>
              </div>
            </div>
            <div className="p-6">
              {activeTab === "details" && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      About this Product
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {proudectdataDetail?.description}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-medium text-gray-900 mb-3">
                        Product Information
                      </h4>
                      <ul className="space-y-2">
                        <li className="flex justify-between text-sm">
                          <span className="text-gray-500">Category</span>
                          <span className="text-gray-900 font-medium">
                            {proudectdataDetail?.category.name}
                          </span>
                        </li>
                        <li className="flex justify-between text-sm">
                          <span className="text-gray-500">Subcategory</span>
                          <span className="text-gray-900 font-medium">
                            {proudectdataDetail?.subcategory.name}
                          </span>
                        </li>
                        <li className="flex justify-between text-sm">
                          <span className="text-gray-500">Brand</span>
                          <span className="text-gray-900 font-medium">
                            {proudectdataDetail?.brand.name}
                          </span>
                        </li>
                        <li className="flex justify-between text-sm">
                          <span className="text-gray-500">Items Sold</span>
                          <span className="text-gray-900 font-medium">
                            {proudectdataDetail?.sold}+ sold
                          </span>
                        </li>
                      </ul>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-medium text-gray-900 mb-3">
                        Key Features
                      </h4>
                      <ul className="space-y-2">
                        <li className="flex items-center text-sm text-gray-600">
                          <FaCheck className="text-[#16a34a] mr-2 w-4" />
                          Premium Quality Product
                        </li>
                        <li className="flex items-center text-sm text-gray-600">
                          <FaCheck className="text-[#16a34a] mr-2 w-4" />
                          100% Authentic Guarantee
                        </li>
                        <li className="flex items-center text-sm text-gray-600">
                          <FaCheck className="text-[#16a34a] mr-2 w-4" />
                          Fast &amp; Secure Packaging
                        </li>
                        <li className="flex items-center text-sm text-gray-600">
                          <FaCheck className="text-[#16a34a] mr-2 w-4" />
                          Quality Tested
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
              {activeTab === "reviews" && (
                <ProudectTabReview proudectdataDetail={proudectdataDetail} />
              )}
              {activeTab === "shipping" && (
                <ProudectShipping  />
              )}
              
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
