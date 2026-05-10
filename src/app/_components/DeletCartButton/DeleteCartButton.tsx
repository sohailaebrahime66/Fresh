"use client"
import { removeFromCart } from "@/api/services/routemisr.service";
import { useRouter } from "next/navigation";

import React from "react";
import { FaTrash } from "react-icons/fa";

export default function DeletCartButton({proudectIdNumber}:{proudectIdNumber:string}) {
    const router = useRouter();

  const handleDelete = async () => {
    await removeFromCart({ proudectIdNumber });
    router.refresh(); 
  };
  return (
    <button
      onClick={handleDelete }
       className="h-10 w-10 rounded-xl border border-red-200 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white hover:border-red-500 flex items-center justify-center disabled:opacity-40 transition-all duration-200"
      title="Remove"
    >
      <FaTrash className="text-sm" />
    </button>
  );
}