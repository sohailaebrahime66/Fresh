"use client";
import {
  getBrands,
  getCatigries,
  getProudects,
} from "@/api/services/routemisr.service";
import { Brand, Category, Product } from "@/api/types/routemisr.type";
import React, { useEffect, useState } from "react";
import {
  FaChevronLeft,
  FaChevronRight,
  FaGripVertical,
  FaList,
  FaSpinner,
} from "react-icons/fa";
import { FaMagnifyingGlass, FaSliders } from "react-icons/fa6";
import SearchFiltering from "../SearchFiltering/SearchFiltering";
import { useSearchParams } from "next/navigation";
import SearchHeading from "../SearchHeading/SearchHeading";
import GridProudects from "../GridProudects/GridProudects";
import ListProudect from "../ListProudect/ListProudect";

export default function SearchBody() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [sort, setSort] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [CatCount, setCatCount] = useState<Category[] | null>(null);
  const [BrandCount, setBrandCount] = useState<Brand[] | null>(null);
  const [products, setProducts] = useState<Product[] >();
  const [loading, setLoading] = useState(false);
  const searchParams = useSearchParams();
  const query = searchParams.get("q");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [page, setPage] = useState(1);
  const limit = 12;
  const [numberOfPages, setNumberOfPages] = useState(1);

  async function Data() {
    const Catigries = await getCatigries();

    const Brands = await getBrands();
    setBrandCount(Brands);
    setCatCount(Catigries);
  }

  useEffect(() => {
    async function filterProducts() {
      setLoading(true);
      // const data = await getProudects({
      //   brand: selectedBrands,
      //   categories: selectedCategories,
      //   sort,
      //   minPrice,
      //   maxPrice,
      //   search: query || "",
      //   page,
      //   limit,
      // });

      // setProducts(data.data);
      // setNumberOfPages(data.metadata.numberOfPages);
      const data = await getProudects({
        brand: selectedBrands,
        categories: selectedCategories,
        sort,
        minPrice,
        maxPrice,
        search: query || "",
        page,
        limit: 12,
      });

      setProducts(data?.data);
      // setNumberOfPages(data?.metadata.numberOfPages);
      setNumberOfPages(data?.metadata?.numberOfPages || 1);
      setLoading(false);
    }

    filterProducts();
  }, [
    query,
    selectedBrands,
    selectedCategories,
    sort,
    minPrice,
    maxPrice,
    page,
  ]);

  function clearFilters() {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setSort("");
    setMinPrice("");
    setMaxPrice("");
  }

  useEffect(() => {
    Data();
  }, []);

  return (
    <>
      <SearchHeading />
      <div className="container mx-auto px-4 py-8">
        <div className="container mx-auto px-4 py-8">
          <div className="flex gap-8">
            <aside className="hidden lg:block w-64 shrink-0">
              <div className="bg-white rounded-2xl border border-gray-100 p-6 sticky top-24">
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-gray-900">Categories</h3>
                    </div>
                    <div className="space-y-2 max-h-52 overflow-y-auto">
                      {CatCount?.map((cat) => (
                        <label
                          key={cat._id}
                          className="flex items-center gap-3 cursor-pointer group"
                        >
                          <input
                            className="w-4 h-4 rounded border-gray-300 text-[#16a34a] focus:ring-[#22c55e]"
                            type="checkbox"
                            checked={selectedCategories.includes(cat._id)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedCategories((prev) => [
                                  ...prev,
                                  cat._id,
                                ]);
                              } else {
                                setSelectedCategories((prev) =>
                                  prev.filter((id) => id !== cat._id),
                                );
                              }
                            }}
                          />
                          <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">
                            {cat.name}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <hr className="border-gray-100" />
                  <div>
                    <h3 className="font-bold text-gray-900 mb-4">
                      Price Range
                    </h3>
                    <div className="grid grid-cols-2 gap-3 mb-3">
                      <div>
                        <label className="text-xs text-gray-500 mb-1 block">
                          Min (EGP)
                        </label>
                        <input
                          placeholder="{0}"
                          className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:border-[#22c55e] focus:ring-1 focus:ring-[#22c55e] outline-none"
                          type="number"
                          onChange={(e) => setMinPrice(e.target.value)}
                          value={minPrice}
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-500 mb-1 block">
                          Max (EGP)
                        </label>
                        <input
                          placeholder="No limit"
                          className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:border-[#22c55e] focus:ring-1 focus:ring-[#22c55e] outline-none"
                          type="number"
                          value={maxPrice}
                          onChange={(e) => setMaxPrice(e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => setMaxPrice("500")}
                        className="px-3 py-1.5 rounded-full text-xs font-medium transition-colors bg-gray-100 text-gray-600 hover:bg-gray-200"
                      >
                        Under 500
                      </button>
                      <button
                        onClick={() => setMaxPrice("1000")}
                        className="px-3 py-1.5 rounded-full text-xs font-medium transition-colors bg-gray-100 text-gray-600 hover:bg-gray-200"
                      >
                        Under 1K
                      </button>
                      <button
                        onClick={() => setMaxPrice("5000")}
                        className="px-3 py-1.5 rounded-full text-xs font-medium transition-colors bg-gray-100 text-gray-600 hover:bg-gray-200"
                      >
                        Under 5K
                      </button>
                      <button
                        onClick={() => setMaxPrice("10000")}
                        className="px-3 py-1.5 rounded-full text-xs font-medium transition-colors bg-gray-100 text-gray-600 hover:bg-gray-200"
                      >
                        Under 10K
                      </button>
                    </div>
                  </div>
                  <hr className="border-gray-100" />
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-gray-900">Brands</h3>
                    </div>
                    <div className="space-y-2 max-h-52 overflow-y-auto">
                      {BrandCount?.map((brand) => (
                        <label
                          key={brand._id}
                          className="flex items-center gap-3 cursor-pointer group"
                        >
                          <input
                            className="w-4 h-4 rounded border-gray-300 text-[#16a34a] focus:ring-[#22c55e]"
                            type="checkbox"
                            checked={selectedBrands.includes(brand._id)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedBrands((prev) => [
                                  ...prev,
                                  brand._id,
                                ]);
                              } else {
                                setSelectedBrands((prev) =>
                                  prev.filter((id) => id !== brand._id),
                                );
                              }
                            }}
                          />
                          <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">
                            {brand.name}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </aside>

            <main className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
                <div className="flex items-center gap-4">
                  <button className="lg:hidden flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-gray-200 text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors">
                    <FaSliders />
                    Filters
                  </button>
                  <div className="flex items-center gap-1 bg-white rounded-lg border border-gray-200 p-1">
                    <button
                      onClick={() => setView("grid")}
                      className={`p-2 rounded-md transition-colors ${
                        view === "grid"
                          ? "bg-[#16a34a] text-white"
                          : "text-gray-500 hover:text-gray-700"
                      }`}
                    >
                      {" "}
                      <FaGripVertical />
                    </button>
                    <button
                      onClick={() => setView("list")}
                      className={`p-2 rounded-md transition-colors ${
                        view === "list"
                          ? "bg-[#16a34a] text-white"
                          : "text-gray-500 hover:text-gray-700"
                      }`}
                    >
                      <FaList />
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500">Sort by:</span>
                  <select
                    onChange={(e) => setSort(e.target.value)}
                    className="px-3 py-2 rounded-lg border border-gray-200 text-sm focus:border-[#22c55e] focus:ring-1 focus:ring-[#22c55e] outline-none bg-white"
                  >
                    <option>Relevance</option>
                    <option value="price">Price: Low to High</option>
                    <option value="-price">Price: High to Low</option>
                    <option value="-ratingsAverage">Rating: High to Low</option>
                    <option value="title">Name: A to Z</option>
                    <option value="-title">Name: Z to A</option>
                  </select>
                </div>
              </div>
              
              <SearchFiltering
                CatCount={CatCount}
                BrandCount={BrandCount}
                selectedCategories={selectedCategories}
                selectedBrands={selectedBrands}
                setSelectedCategories={setSelectedCategories}
                setSelectedBrands={setSelectedBrands}
                minPrice={minPrice}
                maxPrice={maxPrice}
                setMinPrice={setMinPrice}
                setMaxPrice={setMaxPrice}
                sort={sort}
                setSort={setSort}
                clearFilters={clearFilters}
                search={query}
              />

              {loading ? (
                <div className="flex items-center justify-center py-20">
                  <FaSpinner className="text-[#16a34a]  animate-spin w-9 h-9" />
                  {/* <div className="w-8 h-8 border-4 border-gray-300 border-t-[#16a34a] rounded-full animate-spin"></div> */}
                </div>
              ) : products && products.length > 0 ? (
                view === "grid" ? (
                  <GridProudects products={products} />
                ) : (
                  <ListProudect products={products} />
                )
              ) : (
                <div className="text-center py-20">
                  <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-5">
                    <FaMagnifyingGlass className="text-3xl text-gray-400" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    No Products Found
                  </h3>
                  <p className="text-gray-500 mb-6">
                    Try adjusting your search or filters to find what
                    you&apos;re looking for.
                  </p>
                  <button
                    onClick={clearFilters}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#16a34a] text-white font-semibold hover:bg-[#15803d] transition-colors"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
              <div className="flex items-center justify-center gap-2 mt-10">
                <button
                  disabled={page === 1}
                  onClick={() => setPage((prev) => prev - 1)}
                  className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <FaChevronLeft />
                </button>

                {Array.from({ length: numberOfPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setPage(i + 1)}
                    className={`w-10 h-10 rounded-lg ${
                      page === i + 1 ? "bg-green-600 text-white" : "border"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}

                <button
                  disabled={page === numberOfPages}
                  onClick={() => setPage((prev) => prev + 1)}
                  className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <FaChevronRight />
                </button>
              </div>
            </main>
          </div>
        </div>
      </div>
    </>
  );
}
