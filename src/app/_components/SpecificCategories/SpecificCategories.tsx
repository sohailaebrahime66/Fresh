import React from "react";
import Link from "next/link";
import {  Category } from "@/api/types/routemisr.type";
import  Image  from 'next/image';

export default async function SpecificCategories({ categoryId }:{ categoryId:string }) {
  async function getSpecificCategories(): Promise<Category | null> {
    try {
      const res = await fetch(
        `https://ecommerce.routemisr.com/api/v1/categories/${categoryId}`,
      );
      const data = await res.json();
      return data.data;
    } catch (error) {
      console.error("Error fetching category:", error);
      return null;
    }
  }
  const  SpecificCatData = await getSpecificCategories();
  console.log("SpecificCatData",  SpecificCatData);

  return (
    <div className="bg-gradient-to-br from-[#16a34a] via-[#22c55e] to-[#4ade80] text-white">
      <div className="container mx-auto px-4 py-10 sm:py-14">
        <nav className="flex items-center gap-2 text-sm text-white/70 mb-6 flex-wrap">
          <Link className="hover:text-white transition-colors" href="/">
            Home
          </Link>
          <span className="text-white/40">/</span>
          <Link className="hover:text-white transition-colors" href="/categories">
          Categories
            
          </Link>
          <span className="text-white/40">/</span>

          <span className="text-white font-medium">{SpecificCatData?.name}</span>
        </nav>
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-xl ring-1 ring-white/30">
                {SpecificCatData && (
                  <Image
                    alt={SpecificCatData.name}
                    src={SpecificCatData.image}
                    width={300}
                    height={300}
                    className="w-12 h-12 object-contain"
                  />
                )}
          </div>
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold">
              {SpecificCatData?.name}
            </h1>
            <p className="text-white/80 mt-1">
              EShop {SpecificCatData?.name} products
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
