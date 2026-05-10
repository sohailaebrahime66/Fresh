"use client";

import { addCartList } from "@/api/services/routemisr.service";
import React, { useState } from "react";
import { FaSpinner } from "react-icons/fa";
import { FaCartShopping, FaCheck } from "react-icons/fa6";

export default function AddProductCart({ productId }: { productId: string }) {
  const [added, setAdded] = useState(false);
  const [loading, setLoading] = useState(false);

  async function RunCartFunction(id: string) {
    try {
      setLoading(true);

      await addCartList({ proudectId: id });

      setAdded(true);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={() => RunCartFunction(productId)}
      disabled={loading || added}
      className="flex-1 text-white py-3.5 px-6 rounded-xl font-medium hover:bg-[#15803d] active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#16a34a]/25 bg-[#16a34a]"
    >
      {added ? (
        <>
          <FaCheck />
          Added to Cart
        </>
      ) : loading ? (
        <>
          <FaSpinner className="animate-spin" />
        </>
      ) : (
        <>
          <FaCartShopping />
          Add to Cart
        </>
      )}
    </button>
  );
}
