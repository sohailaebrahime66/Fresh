export interface Category {
  _id: string;
  name: string;
  slug: string;
  image: string;
  createdAt: string;
  updatedAt: string;
}

export interface SpecificCategory {
  _id: string;
  name: string;
  slug: string;
  image: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface Product {
  _id: string;
  id: string;
  title: string;
  slug: string;
  description: string;
  quantity: number;
  price: number;
  priceAfterDiscount: number;
  sold: number;
  ratingsAverage: number;
  ratingsQuantity: number;
  imageCover: string;
  images: string[];
  createdAt: string;
  updatedAt: string;
  category: Category;
  brand: Brand;
  reviews: ProudectReview[];
  subcategory: SubCategory;
}
export interface ProductsResponseFilter  {
  data: Product[];
  metadata: {
    currentPage: number;
    numberOfPages: number;
    limit: number;
    nextPage?: number;
  };
};

export interface Brand {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

export interface User {
  _id: string;
  name: string;
}

export interface ProudectReview {
  _id: string;
  product: string;
  rating: number;
  review: string;
  createdAt: string;
  updatedAt: string;
  user: User;
  __v: number;
}

export interface SubCategory {
  _id: string;
  name: string;
  slug: string;
  category: string;
}
export interface AddressData {
  _id: string;
  name: string;
  details: string;
  phone: string;
  city: string;
}
export interface AddressesResponse {
  results: number;
  status: string;
  data: AddressData[];
}
export interface UserData {
  name: string;
  email: string;
  phone: string;
}

export interface WishListData {
  count: number;
  status: string;
  data: Product[];
}
export interface CartDataItem {
  cartOwner: string;
  createdAt: string;
  totalCartPrice: number;
  updatedAt: string;
  _id: string;
  products: CartProudects[];
}
export interface CartProudects {
  count: number;
  price: number;
  product: Product;
}
export interface CartData {
  cartId: string;
  numOfCartItems: number;
  status: string;
  data: CartDataItem;
}
export type OrdersResponse = Order[];

export interface Order {
  shippingAddress: ShippingAddress;
  taxPrice: number;
  shippingPrice: number;
  totalOrderPrice: number;
  paymentMethodType: string;
  isPaid: boolean;
  isDelivered: boolean;
  _id: string;
  user: User;
  cartItems: CartItem[];
  createdAt: string;
  updatedAt: string;
  id: number;
  __v: number;
}

export interface ShippingAddress {
  details: string;
  phone: string;
  city: string;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  phone: string;
}

export interface CartItem {
  count: number;
  _id: string;
  product: Product;
  price: number;
}
export interface ProductFilters {
  brand?: string[];
  categories?: string[];
  sort?: string;
  minPrice?: string;
  maxPrice?: string;
  search?: string;
  page?:number;
  limit?:number
}
