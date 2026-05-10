import { getToken, getUserId } from "@/actions/auth.action";
import {
  AddressesResponse,
  Brand,
  CartData,
  Category,
  OrdersResponse,
  Product,
  ProductFilters,
  ProductsResponseFilter,
  WishListData,
} from "../types/routemisr.type";
import {
  AddAdressSchemaType,
  ApplyUserCouponType,
  CheckOutAddressSchemaType,
} from "@/Schemas/auth.schemas";

export async function getCatigries(): Promise<Category[]> {
  try {
    const res = await fetch(
      "https://ecommerce.routemisr.com/api/v1/categories",
    );
    const data = await res.json();
    // console.log(data);
    return data.data;
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
}

// export async function getHomeProudects(): Promise<Product[] | null> {
//   try {
//     const res = await fetch("https://ecommerce.routemisr.com/api/v1/products");
//     if (!res.ok) {
//       throw new Error("Failed to fetch products");
//     }
//     const data = await res.json();
//     return data.data;
//   } catch (error) {
//     console.error("Error fetching products:", error);
//     return null;
//   }
// }

// export async function getProudects(
//   brandId?: string,
// ): Promise<Product[] | null> {
//   try {
//     let url = "https://ecommerce.routemisr.com/api/v1/products";
//     if (brandId) {
//       url += `?brand=${brandId}`;
//     }
//     // https://ecommerce.routemisr.com/api/v1/products?brand=64089fe824b25627a25315d1

//     const res = await fetch(url);
//     if (!res.ok) {
//       throw new Error("Failed to fetch products");
//     }
//     const data = await res.json();
//     return data.data;
//   } catch (error) {
//     console.error("Error fetching products:", error);
//     return null;
//   }
// }

export async function getProudects(
  filters?: ProductFilters,
): Promise<ProductsResponseFilter | null > {
  try {
    let url = "https://ecommerce.routemisr.com/api/v1/products";

    const searchParams = new URLSearchParams();
    
    if (filters?.limit) searchParams.append("limit", filters.limit.toString());

    filters?.brand?.forEach((brandId) => {
      searchParams.append("brand", brandId);
    });

    filters?.categories?.forEach((categoryId) => {
      searchParams.append("category[in]", categoryId);
    });

    if (filters?.sort) {
      searchParams.append("sort", filters.sort);
    }

    if (filters?.minPrice) {
      searchParams.append("price[gte]", filters.minPrice);
    }

    if (filters?.maxPrice) {
      searchParams.append("price[lte]", filters.maxPrice);
    }
    if (filters?.search) {
  searchParams.append("keyword", filters.search);


}
if (filters?.page) {
  searchParams.append("page", filters.page.toString());
}

    url += `?${searchParams.toString()}`;

    const res = await fetch(url);

    if (!res.ok) {
      throw new Error("Failed to fetch products");
    }

    const data = await res.json();
    console.log("proudectdata",data);
    

    return data;
  } catch (error) {
    console.error("Error fetching products:", error);
    return null;
  }
}

export async function getLimitedProudects(): Promise<Product[] | null> {
  try {
    // let url = "https://ecommerce.routemisr.com/api/v1/products?limit=10";

    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/products?limit=10`,
    );
    if (!res.ok) {
      throw new Error("Failed to fetch products");
    }
    const data = await res.json();
    return data.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    return null;
  }
}

export async function getBrands(): Promise<Brand[] | null> {
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/brands`);
    const data = await res.json();
    return data.data;
  } catch (error) {
    console.error("Error fetching Brands:", error);
    return null;
  }
}

export async function getSubCategories(): Promise<Category[]> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/subcategories`,
    );
    const data = await res.json();
    console.log(data);
    return data.data;
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
}

export async function fetchWishlist(): Promise<WishListData | null> {
  const token = await getToken();
  try {
    const response = await fetch(
      "https://ecommerce.routemisr.com/api/v1/wishlist",
      {
        headers: {
          "Content-Type": "application/json",
          ...(token && { token }),
        },
      },
    );
    if (!response.ok) {
      throw new Error("Failed to fetch wishlist");
    }
    const result = await response.json();
    console.log("Wishlist items:", result);

    return result;
  } catch (error) {
    console.error("Error fetching wishlist:", error);
    return null;
  }
}

export async function removeFromWishlist({
  proudectId,
}: {
  proudectId?: string;
}) {
  const token = await getToken();
  try {
    const response = await fetch(
      `https://ecommerce.routemisr.com/api/v1/wishlist/${proudectId}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          ...(token && { token }),
        },
      },
    );
    if (!response.ok) {
      throw new Error("Failed to remove from wishlist");
    }
    const data = await response.json();
    console.log("Removed from wishlist:", data);
  } catch (error) {
    console.error("Error removing from wishlist:", error);
  }
}

export async function addCartList({ proudectId }: { proudectId: string }) {
  const token = await getToken();
  try {
    const response = await fetch(
      `https://ecommerce.routemisr.com/api/v2/cart`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token && { token }),
        },
        body: JSON.stringify({
          productId: proudectId,
        }),
      },
    );
    const data = await response.json();
    //   if (!response.ok) {
    //     throw new Error("Failed to add to Cart");
    //   }
    //   const data = await response.json();
    //   console.log("Added to Cart:", data);
    //   return response.ok

    // } catch (error) {
    //   console.error("Error adding to Cart:", error);
    // }
    if (!response.ok) {
      console.log(" FULL ERROR FROM API:", data);

      throw new Error(
        data?.message || `Request failed with status ${response.status}`,
      );
    }

    console.log(" Added to Cart:", data);
    return data;
  } catch (error: any) {
    console.error(" Error adding to Cart:", error.message);
  }
}

export async function getDataCart(): Promise<CartData> {
  const token = await getToken();
  try {
    const response = await fetch(
      `https://ecommerce.routemisr.com/api/v1/cart`,
      {
        headers: {
          "Content-Type": "application/json",
          ...(token && { token }),
        },
      },
    );
    const data = await response.json();

    // if (!response.ok) {
    //   console.log(" FULL ERROR FROM API:", data);

    //   throw new Error(
    //     data?.message || `Request failed with status ${response.status}`,
    //   );
    // }

    console.log("  Cart Data:", data);
    return data;
  } catch (error: any) {
    console.error(" Error adding to Cart:", error.message);
    // return null;
      throw new Error(
        error.message || `Request failed with status ${error.message}`,
      );
  }
}

export async function clearCart() {
  const token = await getToken();
  try {
    const response = await fetch(
      `https://ecommerce.routemisr.com/api/v1/cart`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          ...(token && { token }),
        },
      },
    );
    if (!response.ok) {
      throw new Error("Failed to remove Cart");
    }
    const data = await response.json();
    console.log("Removed from Cart:", data);
  } catch (error) {
    console.error("Error removing from Cart:", error);
  }
}

export async function removeFromCart({
  proudectIdNumber,
}: {
  proudectIdNumber?: string;
}) {
  const token = await getToken();
  try {
    const response = await fetch(
      `https://ecommerce.routemisr.com/api/v2/cart/${proudectIdNumber}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          ...(token && { token }),
        },
      },
    );
    if (!response.ok) {
      throw new Error("Failed to remove from Cart");
    }
    const data = await response.json();
    console.log("Removed from Cart:", data);
  } catch (error) {
    console.error("Error removing from Cart:", error);
  }
}

export async function updateCartCount({
  Newcount,
  proudectId,
}: {
  Newcount: number;
  proudectId: string;
}) {
  const token = await getToken();
  try {
    await fetch(`https://ecommerce.routemisr.com/api/v2/cart/${proudectId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
       ...(token && { token }),
      },
      body: JSON.stringify({ count: Newcount }),
    });
  } catch (error) {
    console.log("Error updating cart:", error);
  }
}



export async function addCoupons(data: ApplyUserCouponType) {
  const token = await getToken();

  try {
    const res = await fetch(
      "https://ecommerce.routemisr.com/api/v2/cart/applyCoupon",
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          ...(token && { token }),
        },
        body: JSON.stringify({
          couponName: data.couponName,
        }),
      },
    );

    const result = await res.json();

    console.log("Full Response:", result);

    if (!res.ok) {
      console.error(" Server Error:", result.message || result);
    }

    return result;
  } catch (error) {
    console.error(" Network Error:", error);
    return null;
  }
}

export async function getUserAddresses(): Promise<AddressesResponse | null> {
  const token = await getToken();
  try {
    const response = await fetch(
      "https://ecommerce.routemisr.com/api/v1/addresses",
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",

          ...(token && { token }),
        },
      },
    );
    if (!response.ok) {
      throw new Error("Failed to fetch user addresses");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching user addresses:", error);
    return null;
  }
}

export async function addNewAddress(data: AddAdressSchemaType) {
  const token = await getToken();
  try {
    const res = await fetch(
      "https://ecommerce.routemisr.com/api/v1/addresses",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
         ...(token && { token }),
        },
        body: JSON.stringify(data),
      },
    );
  } catch (error) {
    console.error("Error fetching user addresses:", error);
    return null;
  }
}

export async function ProcessCheckOut(
  data: CheckOutAddressSchemaType,
  cartId: string,
) {
  const token = await getToken();
  console.log(token);

  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/orders/${cartId}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token && { token }),
        },
        body: JSON.stringify({
          shippingAddress: {
            details: data.details,
            phone: data.phone,
            city: data.city,
          },
        }),
      },
    );

    const result = await res.json();
    console.log("result", result);
    return result;
  } catch (error) {
    console.error("Checkout Error:", error);
    return null;
  }
}
export async function OnlinePayment(
  data: CheckOutAddressSchemaType,
  cartId: string,
  url: string = process.env.NEXTAUTH_URL!,
) {
  const token = await getToken();
  console.log(token);

  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=${url}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token && { token }),
        },
        body: JSON.stringify({
          shippingAddress: {
            details: data.details,
            phone: data.phone,
            city: data.city,
          },
        }),
      },
    );

    const result = await res.json();
    console.log("result", result);
    return result;
  } catch (error) {
    console.error("Checkout Error:", error);
    return null;
  }
}

export async function GetOrders(): Promise<OrdersResponse> {
  const UserId = await getUserId();

  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/orders/user/${UserId}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      },
    );

    const result = await res.json();
    console.log("result", result);
    return result;
  } catch (error) {
    console.error("Order Error:", error);
      throw new Error(
         `Request failed with status ${error}`,
      );
    
  }
}
