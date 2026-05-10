"use client";

import { addCartList } from "@/api/services/routemisr.service";
import React, { useState } from "react";
import { FaSpinner } from "react-icons/fa";
import { FaCartShopping, FaCheck } from "react-icons/fa6";
export default function AddButtonWish({ proudectId }: { proudectId: string }) {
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
      onClick={() => RunCartFunction(proudectId)}
      disabled={loading || added}
      className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all bg-[#16a34a] text-white hover:bg-[#15803d]"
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
          <FaCartShopping className="text-xs" />
          <span className="md:hidden lg:inline">Add to Cart</span>
        </>
      )}
    </button>
  );
}
