"use client";
import { useSession } from "next-auth/react";
import React, { useState } from "react";
import { FaRegHeart } from "react-icons/fa";

export default function AddWishProudect({
  proudectId,
}: {
  proudectId?: string;
}) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const { data } = useSession();
  const token = data?.token || "";
//   console.log("wish token", data);

  // Add function

  async function addToWishlist({ proudectId }: { proudectId?: string }) {
    try {
      const response = await fetch(
        `https://ecommerce.routemisr.com/api/v1/wishlist`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            token: token,
          },
          body: JSON.stringify({
            productId: proudectId,
          }),
        },
      );
      if (!response.ok) {
        throw new Error("Failed to add to wishlist");
      }
      const data = await response.json();
      console.log("Added to wishlist:", data);
      setIsWishlisted(true);
    } catch (error) {
      console.error("Error adding to wishlist:", error);
    }
  }

  //   remove function
  async function removeFromWishlist({ proudectId }: { proudectId?: string }) {
    try {
      const response = await fetch(
        `https://ecommerce.routemisr.com/api/v1/wishlist/${proudectId}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            token: token,
          },
        },
      );
      if (!response.ok) {
        throw new Error("Failed to remove from wishlist");
      }
      const data = await response.json();
      console.log("Removed from wishlist:", data);
      setIsWishlisted(false);
    } catch (error) {
      console.error("Error removing from wishlist:", error);
    }
  }

  return (
    <>
      <button
        id="wishlist-button"
        className={`flex-1 border-2 py-3 px-4 rounded-xl font-medium transition flex items-center justify-center gap-2
    ${
      isWishlisted
        ? "border-red-200 text-red-600 bg-red-50"
        : "border-gray-200 text-gray-700 hover:border-[#86efac] hover:text-[#16a34a]"
    }
  `}
        onClick={() =>
          isWishlisted
            ? removeFromWishlist({ proudectId })
            : addToWishlist({ proudectId })
        }
      >
        <FaRegHeart />
        {isWishlisted ? "In Wishlist" : "Add to Wishlist"}
      </button>
    </>
  );
}
