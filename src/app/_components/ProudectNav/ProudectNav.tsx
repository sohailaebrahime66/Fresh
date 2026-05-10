import { Product } from "@/api/types/routemisr.type";
import Link from "next/link";
import React from "react";
import { FaChevronRight } from "react-icons/fa";
import { FaHouse } from "react-icons/fa6";

export default function ProudectNav({ proudectdataDetail }: { proudectdataDetail: Product | null }) {

    // console.log("ProudectNav", proudectdataDetail);

  return (
    <>
      <nav  className="py-4">
        <div className="container mx-auto px-4">
          <ol className="flex items-center flex-wrap gap-1 text-sm">
            <li className="flex items-center">
              <Link
                className="text-gray-500 hover:text-primary-600 transition flex items-center gap-1.5"
                href="/"
              >
                <FaHouse className="text-xs" />
                Home
              </Link>
              <FaChevronRight className="text-gray-400 text-xs mx-2" />
            </li>
            <li className="flex items-center">
              <Link
                className="text-gray-500 hover:text-primary-600 transition flex items-center gap-1.5"
                href="/categories/6439d58a0049ad0b52b9003f"
              >
                {proudectdataDetail?.category.name || "Category"}
              </Link>
              <FaChevronRight className="text-gray-400 text-xs mx-2" />
            </li>
            <li className="flex items-center">
              <Link
                className="text-gray-500 hover:text-primary-600 transition flex items-center gap-1.5"
                href="/categories/6439d58a0049ad0b52b9003f/6407f1bcb575d3b90bf95797"
              >
                {proudectdataDetail?.subcategory.name || "Subcategory"}
              </Link>
              <FaChevronRight className="text-gray-400 text-xs mx-2" />
            </li>
            <li className="text-gray-900 font-medium truncate max-w-xs">
              {proudectdataDetail?.title || "Product"}
            </li>
          </ol>
        </div>
      </nav>
    </>
  );
}
