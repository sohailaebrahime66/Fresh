import Link from "next/link";
import { useRouter } from "next/navigation";

import React, { useState } from "react";
import { FaMagnifyingGlass } from "react-icons/fa6";

export default function SearchHeading() {
  const [search, setSearch] = useState("");


  const router = useRouter();
  function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    router.push(`/search?q=${search}`);
  }
  return (
    <>
      <div className="bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 py-6">
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link className="hover:text-[#16a34a] transition-colors" href="/">
              Home
            </Link>
            <span className="text-gray-300">/</span>
            <span className="text-gray-900 font-medium">Search Results</span>
          </nav>
          <form className="max-w-2xl" onSubmit={onSubmit}>
            <div className="relative">
              <FaMagnifyingGlass className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                placeholder="Search for products..."
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#22c55e] focus:ring-2 focus:ring-[#22c55e]/20 outline-none transition-all text-lg"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
