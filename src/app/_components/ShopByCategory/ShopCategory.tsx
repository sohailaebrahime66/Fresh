import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import { getCatigries } from "@/api/services/routemisr.service";

export default async function ShopCategory() {

  const catgegories = await getCatigries();
  return (
    <>
      <section id="categories" className="py-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-8">
            <div className="flex  items-center gap-3 my-8">
              <div className="h-8 w-1.5 bg-linear-to-b from-emerald-500 to-emerald-700 rounded-full"></div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
                Shop By
                <span className="text-emerald-600">Category</span>
              </h2>
            </div>
            <Link
              className="text-[#16a34a] self-end sm:self-auto hover:text-[#15803d] font-medium flex items-center cursor-pointer"
              href="categories"
            >
              View All Categories
              <FaArrowRightLong className="ml-2" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {catgegories.map((category) => (
              <Link
              key={category._id}
                className="bg-white rounded-lg p-4 text-center shadow-sm hover:shadow-md transition group cursor-pointer"
                href={`/categories/${category._id}`}
              >
                <div className="h-20 w-20 overflow-hidden bg-[#dcfce7] rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-[#bbf7d0] transition">
                  <Image
                    alt={category.name}
                    src={category.image}
                    // loading="lazy"
                    width={300}
                    height={300}
                    className="w-full h-full object-cover text-transparent"
                  />
                </div>
                <h3 className="font-medium">{category.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
