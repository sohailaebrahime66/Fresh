"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { BiEnvelope } from "react-icons/bi";
import { CiHeart, CiUser } from "react-icons/ci";
import {
  FaAddressBook,
  FaBars,
  FaBoxOpen,
  FaChevronDown,
  FaGift,
  FaHeadset,
  FaHeart,
  FaSignOutAlt,
  FaTruck,
  FaUser,
  FaUserPlus,
} from "react-icons/fa";
import {
  FaArrowRightFromBracket,
  FaCartShopping,
  FaGear,
  FaMagnifyingGlass,
  FaRegCircleUser,
  FaRightFromBracket,
  FaXmark,
} from "react-icons/fa6";
import { HiMiniMagnifyingGlass } from "react-icons/hi2";
import { MdLocalPhone } from "react-icons/md";
import logo from "../../_assets/images/freshcart-logo.svg";
import {
  fetchWishlist,
  getCatigries,
  getDataCart,
  getProudects,
} from "@/api/services/routemisr.service";
import { Category, Product } from "@/api/types/routemisr.type";
import { signOut, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openProfile, setOpenProfile] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);

  const [cat, setCat] = useState<Category[]>();
  const session = useSession();
  const [search, setSearch] = useState("");

  const router = useRouter();
  function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    router.push(`/search?q=${search}`);

  }

  
  console.log("session data ", session);
  function goOut() {
    signOut({ redirect: true, callbackUrl: "/login" });
  }


  useEffect(() => {
    async function fetchData() {
      const data = await getProudects();

      const uniqueCategories = data?.data.reduce(
        (acc: Category[], product: Product) => {
          const exists = acc.find((cat) => cat._id === product.category._id);

          if (!exists) {
            acc.push(product.category);
          }

          return acc;
        },
        [],
      );

      setCat(uniqueCategories);
    }

    fetchData();
  }, []);

  useEffect(() => {
    async function fetchCounts() {
      try {
        const cartData = await getDataCart();

        const wishlistData = await fetchWishlist();

        setCartCount(cartData?.numOfCartItems || 0);

        setWishlistCount(wishlistData?.count || 0);
      } catch (error) {
        console.log(error);
      }
    }

    if (session.status === "authenticated") {
      fetchCounts();
    }
  }, [session.status]);

  // console.log(cat);
  useEffect(() => {
    function handleClickOutside(e:any) {
      if (!e.target.closest(".user-menu")) {
        setOpenProfile(false);
      }
    }

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);



  
  

  return (
    <>
      <div className="hidden lg:block text-sm border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-10">
            <div className="flex items-center gap-6 text-gray-500">
              <span className="flex items-center gap-2">
                <FaTruck className="text-[#16a34a] text-xs" />

                <span>Free Shipping on Orders 500 EGP</span>
              </span>
              <span className="flex items-center gap-2">
                <FaGift className="text-[#16a34a] text-xs" />

                <span>New Arrivals Daily</span>
              </span>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-4 text-gray-500">
                <Link
                  href="tel:+18001234567"
                  className="flex items-center gap-1.5 hover:text-[#16a34a] transition-colors"
                >
                  <MdLocalPhone className="text-xs" />
                  <span>+1 (800) 123-4567</span>
                </Link>
                <Link
                  href="mailto:support@freshcart.com"
                  className="flex items-center gap-1.5 hover:text-[#16a34a] transition-colors"
                >
                  <BiEnvelope className="text-xs" />
                  <span>support@freshcart.com</span>
                </Link>
              </div>
              <span className="w-px h-4 bg-gray-200"></span>
              <div className="flex items-center gap-4">
                {session.status === "authenticated" ? (
                  <>
                    {" "}
                    <Link
                      className="flex items-center gap-1.5 text-gray-600 hover:text-[#16a34a] transition-colors"
                      href="/profile"
                    >
                      <CiUser className="text-xs" />
                      <span>{session.data?.user?.name}</span>
                    </Link>
                    <button
                      onClick={goOut}
                      className="flex items-center gap-1.5 text-gray-600 hover:text-[#16a34a] transition-colors"
                    >
                      <FaSignOutAlt className="text-xs" />
                      <span>Sign out</span>
                    </button>
                  </>
                ) : (
                  <>
                    {" "}
                    <Link
                      className="flex items-center gap-1.5 text-gray-600 hover:text-[#16a34a] transition-colors"
                      href="/login"
                    >
                      <CiUser className="text-xs" />
                      <span>Sign In</span>
                    </Link>
                    <Link
                      className="flex items-center gap-1.5 text-gray-600 hover:text-[#16a34a] transition-colors"
                      href="/register"
                    >
                      <FaUserPlus className="text-xs" />
                      <span>Sign Up</span>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <header className="sticky top-0 z-40 bg-white shadow-sm">
        {isOpen && (
          <div
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/50 z-50 lg:hidden transition-opacity duration-300 opacity-100"
          >
            <div className="fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl transition-transform duration-300 overflow-y-auto translate-x-0">
              <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gray-50/50">
                <Image
                  alt="FreshCart"
                  width={160}
                  height={31}
                  className="h-8 w-auto text-transparent"
                  src={logo}
                />
                <button className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
                  <FaXmark className="text-gray-600" />
                </button>
              </div>
              <form
                className="p-4 border-b border-gray-100"
                onSubmit={onSubmit}
              >
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search products..."
                    className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#22c55e]/20 focus:border-[#22c55e] text-sm"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                  <button
                    type="submit"
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-[#16a34a] text-white flex items-center justify-center"
                  >
                    <FaMagnifyingGlass className="text-sm" />
                  </button>
                </div>
              </form>

              <nav className="p-4">
                <div className="space-y-1">
                  <Link
                    className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-gray-700 hover:text-[#16a34a] hover:bg-[#f0fdf4] transition-colors"
                    href="/"
                  >
                    Home
                  </Link>
                  <Link
                    className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-gray-700 hover:text-[#16a34a] hover:bg-[#f0fdf4] transition-colors"
                    href="/products"
                  >
                    Shop
                  </Link>
                  <Link
                    className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-gray-700 hover:text-[#16a34a] hover:bg-[#f0fdf4] transition-colors"
                    href="/categories"
                  >
                    Categories
                  </Link>
                  <Link
                    className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-gray-700 hover:text-[#16a34a] hover:bg-[#f0fdf4] transition-colors"
                    href="/brands"
                  >
                    Brands
                  </Link>
                </div>
              </nav>

              <div className="mx-4 border-t border-gray-100"></div>
              <div className="p-4 space-y-1">
                <Link
                  className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-[#f0fdf4] transition-colors"
                  href="/wishlist"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-red-50 flex items-center justify-center">
                      <CiHeart className="text-red-500" />{" "}
                    </div>
                    <span className="font-medium text-gray-700">Wishlist</span>
                  </div>
                </Link>
                <Link
                  className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-[#f0fdf4] transition-colors"
                  href="/cart"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#f0fdf4] flex items-center justify-center">
                      <FaCartShopping className="text-[#16a34a]" />
                    </div>
                    <span className="font-medium text-gray-700">Cart</span>
                  </div>
                </Link>
              </div>
              <div className="mx-4 border-t border-gray-100"></div>

              <div className="p-4 space-y-1">
                {session.status !== "authenticated" ? (
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <Link
                      className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#16a34a] text-white font-semibold hover:bg-[#15803d] transition-colors"
                      href="/login"
                    >
                      Sign In
                    </Link>
                    <Link
                      className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-[#16a34a] text-[#16a34a] font-semibold hover:bg-[#f0fdf4] transition-colors"
                      href="/register"
                    >
                      Sign Up
                    </Link>
                  </div>
                ) : (
                  <>
                    <Link
                      className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-[#f0fdf4] transition-colors"
                      href="/profile"
                    >
                      <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
                        <FaUser className="text-gray-500" />
                      </div>
                      <span className="font-medium text-gray-700">
                        {session.data?.user?.name}
                      </span>
                    </Link>
                    <button className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-50 transition-colors w-full text-left">
                      <div className="w-9 h-9 rounded-full bg-red-50 flex items-center justify-center">
                        <FaRightFromBracket className="text-red-500" />
                      </div>
                      <span className="font-medium text-red-600">Sign Out</span>
                    </button>
                  </>
                )}
              </div>

              <Link
                className="mx-4 mt-2 p-4 rounded-xl bg-gray-50 border border-gray-100 flex items-center gap-3 hover:bg-[#f0fdf4] transition-colors"
                href="/contact"
              >
                <div className="w-10 h-10 rounded-full bg-[#dcfce7] flex items-center justify-center">
                  <FaHeadset className=" text-[#16a34a]" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-700">
                    Need Help?
                  </div>
                  <div className="text-sm text-[#16a34a]">Contact Support</div>
                </div>
              </Link>
            </div>
          </div>
        )}
        <div className="bg-white">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between h-16 lg:h-18 gap-4 lg:gap-8">
              <Link href="/">
                <Image
                  className="text-transparent h-6 lg:h-8 w-auto "
                  src={logo}
                  alt="FreshCart"
                  width={300}
                  height={300}
                />
              </Link>
              <form
                className="hidden lg:flex flex-1 max-w-2xl"
                onSubmit={onSubmit}
              >
                <div className="relative w-full">
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search for products, brands and more..."
                    className="w-full px-5 py-3 pr-12 rounded-full border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#22c55e]/20 focus:border-[#22c55e] transition-all text-sm"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#16a34a] text-white flex items-center justify-center hover:bg-[#15803d] transition-colors"
                  >
                    <HiMiniMagnifyingGlass className="text-xs" />
                  </button>
                </div>
              </form>
              <nav className="hidden xl:flex items-center gap-6">
                <Link
                  className="text-gray-700 hover:text-[#16a34a] font-medium transition-colors"
                  href="/"
                >
                  Home
                </Link>
                <Link
                  className="text-gray-700 hover:text-[#16a34a] font-medium transition-colors"
                  href="/products"
                >
                  Shop
                </Link>
                <div className="relative group">
                  <button className="flex items-center gap-1.5 text-gray-700 hover:text-[#16a34a] font-medium transition-colors py-2">
                    Categories
                    <FaChevronDown className="text-[10px] transition-transform group-hover:rotate-180" />
                  </button>
                  <div className="absolute top-full left-0 pt-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <div className="bg-white border border-gray-100 rounded-xl shadow-xl py-2 min-w-50">
                      <Link
                        className="block px-4 py-2.5 text-gray-600 hover:text-[#16a34a] hover:bg-[#f0fdf4] transition-colors"
                        href="/categories"
                      >
                        All Categories
                      </Link>
                      {cat &&
                        cat.length > 0 &&
                        cat?.map((cat) => (
                          <Link
                            key={cat._id}
                            className="block px-4 py-2.5 text-gray-600 hover:text-[#16a34a] hover:bg-[#f0fdf4] transition-colors"
                            href={`/products?category=${cat?._id}`}
                          >
                            {cat?.name}
                          </Link>
                        ))}
                    </div>
                  </div>
                </div>
                <Link
                  className="text-gray-700 hover:text-[#16a34a] font-medium transition-colors"
                  href="/brands"
                >
                  Brands
                </Link>
              </nav>
              <div className="flex items-center gap-1 lg:gap-2">
                <Link
                  className="hidden lg:flex items-center gap-2 pr-3 mr-2 border-r border-gray-200 hover:opacity-80 transition-opacity"
                  href="/contact"
                >
                  <div className="w-10 h-10 rounded-full bg-[#f0fdf4] flex items-center justify-center">
                    <FaHeadset className="text-[#16a34a]" />
                  </div>
                  <div className="text-xs">
                    <div className="text-gray-400">Support</div>
                    <div className="font-semibold text-gray-700">24/7 Help</div>
                  </div>
                </Link>
                {/* <WishButton /> */}
                <Link
                  className="relative p-2.5 rounded-full hover:bg-gray-100 transition-colors group"
                  title="Wishlist"
                  href="/wishlist"
                >
                  <CiHeart className="text-xl text-gray-500 group-hover:text-[#16a34a] transition-colors" />
                  {wishlistCount > 0 && (
                    <span className="absolute top-0.5 right-0.5 size-[18px] rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                      {wishlistCount}
                    </span>
                  )}
                </Link>
                <Link
                  className="relative p-2.5 rounded-full hover:bg-gray-100 transition-colors group"
                  title="Cart"
                  href="/cart"
                >
                  <FaCartShopping className="text-xl text-gray-500 group-hover:text-[#16a34a] transition-colors" />
                  {cartCount > 0 && (
                    <span className="absolute top-0.5 right-0.5 size-[18px] rounded-full bg-[#16a34a] text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                      {cartCount}
                    </span>
                  )}
                </Link>
                {session.status !== "authenticated" ? (
                  <Link
                    className="hidden lg:flex items-center gap-2 ml-2 px-5 py-2.5 rounded-full bg-[#16a34a] hover:bg-[#15803d] text-white text-sm font-semibold transition-colors shadow-sm  shadow-[#16a34a33]"
                    href="/login"
                  >
                    <CiUser className="text-xs" />
                    Sign In
                  </Link>
                ) : (
                  <div className="hidden lg:block user-menu relative">
                    <button
                      className="relative p-2.5 rounded-full hover:bg-gray-100 transition-colors group"
                      title="Account"
                      onClick={() => setOpenProfile(!openProfile)}
                    >
                      <FaRegCircleUser className="text-xl text-gray-500 group-hover:text-[#16a34a] transition-colors" />
                    </button>
                    <div
                      className={`absolute right-0 top-full mt-2 w-64 bg-white border border-gray-100 rounded-2xl shadow-xl transition-all duration-200 origin-top-right ${openProfile ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible"}`}
                    >
                      <div className="p-4 border-b border-gray-100">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-[#dcfce7] flex items-center justify-center">
                            <FaRegCircleUser />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-gray-800 truncate">
                              {session.data?.user?.name}
                            </p>
                            <p className="text-xs text-gray-400 truncate">
                              {session.data?.user?.email}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="py-2">
                        <Link
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:text-[#16a34a] hover:bg-[#f0fdf4] transition-colors"
                          href="/profile/addresses"
                        >
                          <FaUser className="w-4 text-gray-400" />
                          My Profile
                        </Link>
                        <Link
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:text-[#16a34a] hover:bg-[#f0fdf4] transition-colors"
                          href="/orders"
                        >
                          <FaBoxOpen className="w-4 text-gray-400" />
                          My Orders
                        </Link>
                        <Link
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:text-[#16a34a] hover:bg-[#f0fdf4] transition-colors"
                          href="/wishlist"
                        >
                          <FaHeart className=" w-4 text-gray-400" />
                          My Wishlist
                        </Link>
                        <Link
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:text-[#16a34a] hover:bg-[#f0fdf4] transition-colors"
                          href="/profile/addresses"
                        >
                          <FaAddressBook className="w-4 text-gray-400" />
                          Addresses
                        </Link>
                        <Link
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:text-[#16a34a] hover:bg-[#f0fdf4] transition-colors"
                          href="/profile/settings"
                        >
                          <FaGear className="w-4 text-gray-400" />
                          Settings
                        </Link>
                      </div>
                      <div className="border-t border-gray-100 py-2">
                        <button
                          onClick={goOut}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors w-full text-left"
                        >
                          <FaArrowRightFromBracket className="w-4" />
                          Sign Out
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="lg:hidden ml-1 w-10 h-10 rounded-full bg-[#16a34a] hover:bg-[#15803d] text-white flex items-center justify-center transition-colors"
                >
                  <FaBars />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
