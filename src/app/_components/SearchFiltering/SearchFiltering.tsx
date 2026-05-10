"use client"
import { Brand, Category } from "@/api/types/routemisr.type";
import { useRouter } from "next/navigation";
import React from "react";
import { FaFilter } from "react-icons/fa";
import { FaXmark } from "react-icons/fa6";

export default function SearchFiltering({
  CatCount,
  BrandCount,
  selectedCategories,
  selectedBrands,
  setSelectedCategories,
  setSelectedBrands,
  minPrice,
  maxPrice,
  setMinPrice,
  setMaxPrice,
  sort,
  setSort,
  clearFilters,
  search,
}: {
  CatCount: Category[] | null;
  BrandCount: Brand[] | null;

  selectedCategories: string[];
  selectedBrands: string[];

  setSelectedCategories: React.Dispatch<React.SetStateAction<string[]>>;
  setSelectedBrands: React.Dispatch<React.SetStateAction<string[]>>;

  minPrice: string;
  maxPrice: string;

  setMinPrice: React.Dispatch<React.SetStateAction<string>>;
  setMaxPrice: React.Dispatch<React.SetStateAction<string>>;

  sort: string;
  setSort: React.Dispatch<React.SetStateAction<string>>;

  clearFilters: () => void;
  search?: string | null;
}) {



  const router = useRouter()
  return (
    <>
      <div className="mb-6 flex items-center gap-2 flex-wrap">
        <span className="text-sm text-gray-500 flex items-center gap-1">
          <FaFilter className="text-xs" />
          Active:
        </span>

        {selectedCategories.map((id: string) => {
          const category = CatCount?.find((cat) => cat._id === id);

          return (
            <span
              key={id}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[#dcfce7] text-[#15803d] text-xs"
            >
              {category?.name}

              <button
                onClick={() =>
                  setSelectedCategories((prev) =>
                    prev.filter((catId: string) => catId !== id),
                  )
                }
                className="hover:text-red-500"
              >
                <FaXmark />
              </button>
            </span>
          );
        })}

        {selectedBrands.map((id: string) => {
          const brand = BrandCount?.find((brand) => brand._id === id);

          return (
            <span
              key={id}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-blue-100 text-blue-700 text-xs"
            >
              {brand?.name}

              <button
                onClick={() =>
                  setSelectedBrands((prev) =>
                    prev.filter((brandId: string) => brandId !== id),
                  )
                }
                className="hover:text-red-500"
              >
                <FaXmark />
              </button>
            </span>
          );
        })}

        {(minPrice || maxPrice) && (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-amber-100 text-amber-700 text-xs">
            {minPrice || 0} - {maxPrice || "∞"} EGP
            <button
              onClick={() => {
                setMinPrice("");
                setMaxPrice("");
              }}
              className="hover:text-red-500"
            >
              <FaXmark />
            </button>
          </span>
        )}

        {sort && (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-purple-100 text-purple-700 text-xs">
            {sort}

            <button onClick={() => setSort("")} className="hover:text-red-500">
              <FaXmark />
            </button>
          </span>
        )}
        {search && (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-gray-200 text-gray-700 text-xs">
             {search}
            <button
              onClick={() => {
                
                router.push("/search");
              }}
              className="hover:text-red-500"
            >
              <FaXmark />
            </button>
          </span>
        )}

        <button
          onClick={clearFilters}
          className="text-xs text-gray-500 hover:text-gray-700 underline ml-2"
        >
          Clear all
        </button>
      </div>
    </>
  );
}
