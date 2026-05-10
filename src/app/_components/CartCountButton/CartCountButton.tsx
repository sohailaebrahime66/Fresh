"use client";
import React, { useState } from "react";
import { FaMinus, FaPlus } from "react-icons/fa";
import DeletCartButton from "../DeletCartButton/DeleteCartButton";
import { updateCartCount } from "@/api/services/routemisr.service";
import { useRouter } from "next/navigation";

export default function CartCountButton({
  count,
  quantity,
  price,
  proudectId,
}: {
  count: number;
  quantity: number;
  price: number;
  proudectId: string;
}) {
  const [Newcount, setNewCount] = useState(count);
const router =useRouter()
  // async function setUpdateNewCount(proudectId: string) {
  //   await updateCartCount({
  //     Newcount,
  //     proudectId,
  //   });
  //   router.refresh()


  // }

  return (
    <>
      <div className="flex items-center">
        <div className="flex items-center bg-gray-50 rounded-xl p-1 border border-gray-200">
          <button
            disabled={Newcount === 1}
            onClick={async () => {
              const updated = Math.max(1, Newcount - 1);
              setNewCount(updated);

              await updateCartCount({
                proudectId: proudectId!,
                Newcount: updated,
              });

              router.refresh()
            }}
            className="h-8 w-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-gray-500 hover:text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none transition-all"
          >
            <FaMinus className="text-xs" />
          </button>
          <span className="w-12 text-center font-bold text-gray-900">
            {Newcount}
          </span>
          <button
            onClick={async () => {
              const updated = Newcount + 1;
              setNewCount(updated);

             await  updateCartCount({
                proudectId: proudectId!,
                Newcount: updated,
              });
              router.refresh()
            }}
            disabled={Newcount >= quantity}
            className="h-8 w-8 rounded-lg bg-[#16a34a] shadow-sm shadow-[#16a34a]/30 flex items-center justify-center text-white hover:bg-[#15803d] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            <FaPlus className="text-xs" />
          </button>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-xs text-gray-400 mb-0.5">Total</p>
          <p className="text-xl font-bold text-gray-900">
            {(price * Newcount).toLocaleString()}
            <span className="text-sm font-medium text-gray-400">EGP</span>
          </p>
        </div>
        <DeletCartButton proudectIdNumber={proudectId} />
      </div>
    </>
  );
}
