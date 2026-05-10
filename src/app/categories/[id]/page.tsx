import React from "react";
import Image from "next/image";
import Link from "next/link";
import SubCategories from "./../../_components/SubCategories/SubCategories";
import { SpecificCategory } from "@/api/types/routemisr.type";
// CatiegoriesDetailes
export default async function CatDetailes(props:any) {
  const getId = await props.params;
  const catId = getId.id;

  async function getspacificCatiegory(): Promise<SpecificCategory | null> {
    try {
      const res = await fetch(
        `https://ecommerce.routemisr.com/api/v1/categories/${catId}`,
      );
      const data = await res.json();
      console.log(data);
      return data.data;
    } catch (error) {
      console.error("Error fetching categories:", error);
      return null;
    }
  }

  const SpacificCatiegory = await getspacificCatiegory();
  console.log("SpacificCatiegory", SpacificCatiegory);

  return (
    <>
      <div className="min-h-screen bg-gray-50/50">
        <div className="bg-gradient-to-br from-[#16a34a] via-[#22c55e] to-[#4ade80] text-white">
          <div className="container mx-auto px-4 py-12 sm:py-16">
            <nav className="flex items-center gap-2 text-sm text-white/70 mb-6">
              <Link className="hover:text-white transition-colors" href="/">
                Home
              </Link>
              <span className="text-white/40">/</span>
              <Link
                className="hover:text-white transition-colors"
                href="/categories"
              >
                Categories
              </Link>
              <span className="text-white/40">/</span>
              <span className="text-white font-medium">
                {SpacificCatiegory?.name}
              </span>
            </nav>
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-xl ring-1 ring-white/30 overflow-hidden">
                {SpacificCatiegory && (
                  <Image
                    alt={SpacificCatiegory.name}
                    src={SpacificCatiegory.image}
                    width={300}
                    height={300}
                    className="w-12 h-12 object-contain"
                  />
                )}
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                  {SpacificCatiegory?.name}
                </h1>
                <p className="text-white/80 mt-1">
                  Choose a subcategory to browse products
                </p>
              </div>
            </div>
          </div>
        </div>
        <SubCategories catId={catId} catName={SpacificCatiegory?.name} />
      </div>
    </>
  );
}
