"use client";
import { clearCart } from "@/api/services/routemisr.service";
import { useRouter } from "next/navigation";

import React from "react";
import { FaTrash } from "react-icons/fa";

export default function ClearCartItem() {
  const router = useRouter()
    async function clearItemsFromCart() {
         await clearCart()
         router.refresh();

    }
    
  return (
    <>
      <button
      onClick={()=>{
        clearItemsFromCart()

      }}
       className="group flex items-center gap-2 text-sm text-gray-400 hover:text-red-500 transition-colors disabled:opacity-50">
        <FaTrash className="text-xs group-hover:scale-110 transition-transform" />
        <span>Clear all items</span>
      </button>
    </>
  );
}
