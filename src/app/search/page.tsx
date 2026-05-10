import React, { Suspense } from "react";
import SearchBody from "./../_components/SearchBody/SearchBody";
import { FaSpinner } from "react-icons/fa";

export default async function page() {
  return (
    <>
      <Suspense
        fallback={
          <div className="flex items-center justify-center py-20">
            <FaSpinner className="text-[#16a34a]  animate-spin w-9 h-9" />
          </div>
        }
      >
        <div className="min-h-screen bg-gray-50/50">
          <SearchBody />
        </div>
      </Suspense>
    </>
  );
}
