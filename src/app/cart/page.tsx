import { getDataCart } from "@/api/services/routemisr.service";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaBoxOpen, FaCheck } from "react-icons/fa";
import {
  FaArrowLeftLong,
  FaArrowRightLong,
  FaCartShopping,
  FaXmark,
} from "react-icons/fa6";
import CartCountButton from "../_components/CartCountButton/CartCountButton";
import ClearCartItem from "../_components/ClearCartItem/ClearCartItem";
import CheckOut from "../_components/CheckOut/CheckOut";

export default async function page() {
  const cartData = await getDataCart();
  // console.log("cartData", cartData.data);

  return (
    <>
      {cartData?.numOfCartItems > 0 ? (
        <div className="bg-gray-50 min-h-screen py-8">
          <div className="container mx-auto px-4">
            <div className="mb-8">
              <nav className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                <Link className="hover:text-[#16a34a] transition" href="/">
                  Home
                </Link>
                <span>/</span>
                <span className="text-gray-900 font-medium">Shopping Cart</span>
              </nav>
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                    <span className="bg-linear-to-r from-[#16a34a] to-[#15803d] text-white w-12 h-12 rounded-xl flex items-center justify-center">
                      <FaCartShopping />
                    </span>
                    Shopping Cart
                  </h1>
                  <p className="text-gray-500 mt-2">
                    You have{" "}
                    <span className="font-semibold text-[#16a34a]">
                      {cartData?.numOfCartItems} items
                    </span>{" "}
                    in your cart
                  </p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="space-y-4">
                  {cartData?.data.products.map((CartProudect) => (
                    <div
                      key={CartProudect.product.id}
                      className="relative bg-white rounded-2xl shadow-sm hover:shadow-md border border-gray-100 transition-all duration-300 "
                    >
                      <div className="p-4 sm:p-5">
                        <div className="flex gap-4 sm:gap-6">
                          <Link
                            className="relative shrink-0 group"
                            href={`/products/${CartProudect.product.id}`}
                          >
                            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-xl bg-gradient-to-br from-gray-50 via-white to-gray-100 p-3 border border-gray-100 overflow-hidden">
                              <Image
                                alt={CartProudect.product.title}
                                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
                                src={CartProudect.product.imageCover}
                                width={300}
                                height={300}
                              />
                            </div>
                            <div className="absolute -bottom-1 -right-1  text-white text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
                              {CartProudect.product?.quantity > 0 ? (
                                <span className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full bg-green-50 text-green-700">
                                  <FaCheck className=" text-xs" />
                                  {/* <span className="w-1.5 h-1.5 rounded-full bg-green-500" /> */}
                                  In Stock
                                </span>
                              ) : (
                                <span className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full bg-red-50 text-red-700">
                                  <FaXmark className="text-xs" />
                                  {/* <span className="w-1.5 h-1.5 rounded-full bg-red-500" /> */}
                                  Out of Stock
                                </span>
                              )}
                            </div>
                          </Link>
                          <div className="flex-1 min-w-0 flex flex-col">
                            <div className="mb-3">
                              <Link
                                className="group/title"
                                href={`/products/${CartProudect.product.id}`}
                              >
                                <h3 className="font-semibold text-gray-900 group-hover/title:text-[#16a34a] transition-colors leading-relaxed text-base sm:text-lg">
                                  {CartProudect.product.title}
                                </h3>
                              </Link>
                              <div className="flex items-center gap-2 mt-2">
                                <span className="inline-block px-2.5 py-1 bg-gradient-to-r from-[#f0fdf4] to-emerald-50 text-[#15803d] text-xs font-medium rounded-full">
                                  {CartProudect.product.category.name}
                                </span>
                              </div>
                            </div>
                            <div className="mb-4">
                              <div className="flex items-baseline gap-2">
                                <span className="text-[#16a34a] font-bold text-lg">
                                  {CartProudect.price.toLocaleString()} EGP
                                </span>
                                <span className="text-xs text-gray-400">
                                  per unit
                                </span>
                              </div>
                            </div>
                            <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
                              <CartCountButton
                                count={CartProudect.count}
                                quantity={CartProudect.product.quantity}
                                price={CartProudect.price}
                                proudectId={CartProudect.product.id}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-6 border-t border-gray-200 flex items-center justify-between">
                  <Link
                    className="text-[#16a34a] hover:text-[#15803d] font-medium text-sm flex items-center gap-2"
                    href="/"
                  >
                    <FaArrowLeftLong />
                    Continue Shopping
                    {/* <span></span> Continue Shopping */}
                  </Link>
                  <ClearCartItem />
                </div>
              </div>
              <CheckOut checkOutData={cartData} />
            </div>
          </div>
        </div>
      ) : (
        <div className="min-h-[60vh] flex items-center justify-center px-4">
          <div className="max-w-md text-center">
            <div className="relative mb-8">
              <div className="w-32 h-32 rounded-full bg-gray-100 flex items-center justify-center mx-auto">
                <FaBoxOpen className="text-5xl text-gray-300" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Your cart is empty
            </h2>
            <p className="text-gray-500 mb-8 leading-relaxed">
              Looks like you haven&rsquo;t added anything to your cart yet.
              <br></br>Start exploring our products!
            </p>
            <Link
              className="inline-flex items-center gap-2 bg-[#16a34a] text-white py-3.5 px-8 rounded-xl font-semibold hover:bg-[#15803d] transition-all shadow-lg active:scale-[0.98]"
              href="/"
            >
              Start Shopping
              <FaArrowRightLong className="text-sm" />
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
