import { getCatigries } from "@/api/services/routemisr.service";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";

export default async function AllCatiegories() {
  const catgegories = await getCatigries();
  return (
    <>
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
          {catgegories.map((category) => (
            <Link
              key={category._id}
              className="group bg-white rounded-2xl border border-gray-100 p-4 sm:p-6 shadow-sm hover:shadow-xl hover:border-[#bbf7d0] transition-all duration-300 hover:-translate-y-1"
              href={`/categories/${category._id}`}
            >
              <div className="aspect-square rounded-xl overflow-hidden bg-gray-50 mb-4">
                <Image
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src={category.image}
                  width={300}
                  height={300}
                />
              </div>
              <h3 className="font-bold text-gray-900 text-center group-hover:text-[#16a34a] transition-colors">
                {category.name}
              </h3>
              <div className="flex justify-center mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-xs text-[#16a34a] flex items-center gap-1">
                  View Subcategories
                  <FaArrowRightLong className="text-[10px]" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
