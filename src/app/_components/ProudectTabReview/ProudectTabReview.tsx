import { Product } from "@/api/types/routemisr.type";
import React from "react";
import { FaStar, FaStarHalfAlt } from "react-icons/fa";

export default function ProudectTabReview({
  proudectdataDetail,
}: {
  proudectdataDetail: Product;
}) {
  const reviews = proudectdataDetail?.reviews || [];
  const total = reviews.length;
  const ratingCounts = [5, 4, 3, 2, 1].map((star) => {
    const count = reviews.filter((r) => Math.floor(r.rating) === star).length;

    const percentage = total ? (count / total) * 100 : 0;

    return { star, count, percentage };
  });

  return (
    <>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
          <div className="text-center">
            <div className="text-5xl font-bold text-gray-900 mb-2">{proudectdataDetail?.ratingsAverage}</div>
            <div className="text-yellow-400">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) =>
                  i < Math.floor(proudectdataDetail?.ratingsAverage) ? (
                    <FaStar key={i} />
                  ) : i === Math.floor(proudectdataDetail?.ratingsAverage) &&
                    proudectdataDetail?.ratingsAverage % 1 >= 0.5 ? (
                    <FaStarHalfAlt key={i} />
                  ) : (
                    <FaStar key={i} className="text-gray-300" />
                  ),
                )}
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-2">
              Based on {proudectdataDetail?.ratingsQuantity} reviews
            </p>
          </div>
          <div className="flex-1 w-full">
            {ratingCounts.map(({ star, percentage }) => (
              <div key={star} className="flex items-center gap-3 mb-2">
                <span className="text-sm text-gray-600 w-8">{star} star</span>

                <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-yellow-400 rounded-full transition-all duration-300"
                    style={{ width: `${percentage}%` }}
                  />
                </div>

                <span className="text-sm text-gray-500 w-10">
                  {percentage.toFixed(0)}%
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="border-t border-gray-200 pt-6">
          <div className="text-center py-8">
            <div className="flex justify-center">
              <FaStar className="text-4xl text-gray-300 mb-3" />
            </div>
            <p className="text-gray-500">
              Customer reviews will be displayed here.
            </p>
            <button className="mt-4 text-primary-600 hover:text-primary-700 font-medium">
              Write a Review
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
