import { fetchWishlist } from "@/api/services/routemisr.service";
import Image from "next/image";
import Link from "next/link";
import { FaRegHeart } from "react-icons/fa";
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";
import DeletWishButton from "../_components/DeletWishButton/DeletWishButton";
import { getAuthStatus } from "@/actions/auth.action";
import AddButtonWish from "../_components/AddProudectCart/AddButtonWish";

export default async function WishList() {
  const wishList = await fetchWishlist();
  const status = await getAuthStatus();
  console.log("status", status);

  return (
    <>
      {wishList && wishList.count === 0 ? (
        <div className="min-h-screen bg-gray-50/50">
          <div className="container mx-auto px-4 py-20">
            <div className="max-w-sm mx-auto text-center">
              <div className="w-20 h-20 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-6">
                <FaRegHeart className="text-3xl text-gray-400" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Your wishlist is empty
              </h2>
              <p className="text-gray-500 text-sm mb-6">
                Browse products and save your favorites here. Sign in to sync
                your wishlist across devices.
              </p>
              <div className="flex flex-col gap-3">
                <Link
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#16a34a] text-white font-semibold hover:bg-[#15803d] transition-colors"
                  href="/products"
                >
                  Browse Products
                  <FaArrowRightLong className="text-sm" />
                </Link>
                {status !== "authenticated" && (
                  <Link
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white border border-gray-200 text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
                    href="/login"
                  >
                    Sign In
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="min-h-screen bg-gray-50/50">
          <div className="bg-white border-b border-gray-100">
            <div className="container mx-auto px-4 py-8">
              <nav className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                <Link
                  className="hover:text-[#16a34a] transition-colors"
                  href="/"
                >
                  Home
                </Link>
                <span>/</span>
                <span className="text-gray-900 font-medium">Wishlist</span>
              </nav>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center">
                    <FaRegHeart className="text-xl text-red-500" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                      My Wishlist
                    </h1>
                    <p className="text-gray-500 text-sm">
                      {wishList?.count} items saved
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="container mx-auto px-4 py-8">
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 bg-gray-50 border-b border-gray-100 text-sm font-medium text-gray-500">
                <div className="col-span-6">Product</div>
                <div className="col-span-2 text-center">Price</div>
                <div className="col-span-2 text-center">Status</div>
                <div className="col-span-2 text-center">Actions</div>
              </div>
              <div className="divide-y divide-gray-100">
                {wishList?.data.map((proudect) => (
                  <div
                    key={proudect.id}
                    className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 md:px-6 md:py-5 items-center hover:bg-gray-50/50 transition-colors"
                  >
                    <div className="md:col-span-6 flex items-center gap-4">
                      <Link
                        className="w-20 h-20 rounded-xl bg-gray-50 border border-gray-100 overflow-hidden shrink-0"
                        href={`/products/${proudect.id}`}
                      >
                        <Image
                          alt={proudect?.title}
                          className="w-full h-full object-contain p-2"
                          src={proudect?.imageCover}
                          width={300}
                          height={300}
                        />
                      </Link>
                      <div className="min-w-0">
                        <Link
                          className="font-medium text-gray-900 hover:text-[#16a34a] transition-colors line-clamp-2"
                          href={`/products/${proudect.id}`}
                        >
                          {proudect?.title}
                        </Link>
                        <p className="text-sm text-gray-400 mt-1">
                          {proudect?.category.name}
                        </p>
                      </div>
                    </div>
                    <div className="md:col-span-2 flex md:justify-center items-center gap-2">
                      <span className="md:hidden text-sm text-gray-500">
                        Price:
                      </span>
                      <div className="text-right md:text-center">
                        <div className="font-semibold text-gray-900">
                          {proudect.priceAfterDiscount || proudect.price}
                        </div>
                      </div>
                    </div>
                    <div className="md:col-span-2 flex md:justify-center">
                      <span className="md:hidden text-sm text-gray-500 mr-2">
                        Status:
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700">
                        {proudect?.quantity > 0 ? (
                          <span className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full bg-green-50 text-green-700">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                            In Stock
                          </span>
                        ) : (
                          <span className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full bg-red-50 text-red-700">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                            Out of Stock
                          </span>
                        )}
                      </span>
                    </div>
                    <div className="md:col-span-2 flex items-center gap-2 md:justify-center">
                      {/* <button className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all bg-[#16a34a] text-white hover:bg-[#15803d]">
                        <FaCartShopping className="text-xs" />
                        <span className="md:hidden lg:inline">Add to Cart</span>
                      </button> */}
                      <AddButtonWish proudectId={proudect.id} />
                      <DeletWishButton proudectId={proudect.id} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-8 flex items-center justify-between">
              <Link
                className="text-gray-500 hover:text-[#16a34a] text-sm font-medium transition-colors"
                href="/products"
              >
                <div className="flex gap-3 justify-content-center items-center">
                  <FaArrowLeftLong /> Continue Shopping
                </div>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
