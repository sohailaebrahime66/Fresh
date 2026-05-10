"use client"
import { removeFromWishlist } from "@/api/services/routemisr.service";
import { useRouter } from "next/navigation";

import React from "react";
import { FaTrash } from "react-icons/fa";

export default function DeletWishButton({proudectId}:{proudectId:string}) {
    const router = useRouter();

  const handleDelete = async () => {
    await removeFromWishlist({ proudectId });
    router.refresh(); 
  };
  return (
    <button
      onClick={handleDelete }
      className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-200 hover:bg-red-50 transition-all disabled:opacity-50"
      title="Remove"
    >
      <FaTrash className="text-sm" />
    </button>
  );
}
