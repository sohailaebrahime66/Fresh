import Link from "next/link";
import React from "react";
import { FaFolderOpen } from "react-icons/fa";
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";
import { getSubCategories } from "@/api/services/routemisr.service";

export default async function SubCategories(props:any) {
  // const subCatogreyId = props.catId;
  const catName = props.catName;

  const subcategories = await getSubCategories();
  console.log(subcategories.length);

  return (
    <>
      <div className="container mx-auto px-4 py-10">
        <Link
          href="/categories"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-[#16a34a] transition-colors mb-6"
        >
          <FaArrowLeftLong />
          Back to Categories
        </Link>
        {subcategories.length > 0 ? (
          <>
            <div className="mb-6">
              <h2 className="text-lg font-bold text-gray-900">
                {subcategories.length} Subcategories in {catName}
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {subcategories.map((subcategory) => (
                <Link
                  key={subcategory._id}
                  className="group bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-xl hover:border-[#bbf7d0] transition-all duration-300 hover:-translate-y-1"
                  href="/products?subcategory=6407f40db575d3b90bf957fa"
                >
                  <div className="w-14 h-14 rounded-xl bg-[#f0fdf4] flex items-center justify-center mb-4 group-hover:bg-[#dcfce7] transition-colors">
                    <FaFolderOpen className="text-2xl text-[#16a34a]" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg group-hover:text-[#16a34a] transition-colors mb-2">
                    {subcategory.name}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-[#16a34a] opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>Browse Products</span>
                    <FaArrowRightLong className="text-xs" />
                  </div>
                </Link>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-20">
            <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-5">
              <FaFolderOpen className="text-3xl text-gray-400" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              No Subcategories Found
            </h3>
            <p className="text-gray-500 mb-6">
              This category doesn&rsquo;t have any subcategories yet.
            </p>
            <Link
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#16a34a] text-white font-semibold hover:bg-[#15803d] transition-colors"
              href="/"
            >
              View All Products in {catName}
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
