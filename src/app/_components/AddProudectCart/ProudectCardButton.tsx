"use client";
import { addCartList } from "@/api/services/routemisr.service";
import React, { useState } from "react";
import { FaCheck, FaPlus, FaSpinner } from "react-icons/fa";

export default function ProudectCardButton({
  productId,
}: {
  productId: string;
}) {
  const [added, setAdded] = useState(false);
  const [loading, setLoading] = useState(false);

  async function RunCartFunction(id: string) {
    try {
      setLoading(true);

      await addCartList({ proudectId: id });

      setAdded(true);
      setTimeout(() => {
        setAdded(false);
      }, 2000);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }
  return (
    <>
      <button
        onClick={() => RunCartFunction(productId)}
        className="h-10 w-10 rounded-full flex items-center cursor-pointer justify-center transition bg-[#16a34a] text-white hover:bg-[#15803d] disabled:opacity-70"
      >
        {added ? (
          <>
            <FaCheck />
          </>
        ) : loading ? (
          <>
            <FaSpinner className="animate-spin" />
          </>
        ) : (
          <>
            <FaPlus />
          </>
        )}
      </button>
    </>
  );
}
