"use client";
import React, { useState } from "react";
import CheckOutAdresses from "../CheckOutAdresses/CheckOutAdresses";
import OrderSummery from "../OrderSummery/OrderSummery";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CheckOutAddressSchema,
  CheckOutAddressSchemaType,
} from "@/Schemas/auth.schemas";
import { OnlinePayment, ProcessCheckOut } from "@/api/services/routemisr.service";
import { toast } from "sonner";
import { FaCheckCircle } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { MdError } from "react-icons/md";
import { CartData } from "@/api/types/routemisr.type";

export default function AllCheckOut({ cartItems }:{cartItems:CartData}) {
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const form = useForm<CheckOutAddressSchemaType>({
    defaultValues: {
      details: "",
      phone: "",
      city: "",
    },
    resolver: zodResolver(CheckOutAddressSchema),
  });
  const { handleSubmit } = form;

  // console.log("cartItemsjhdfhfbjABJF",cartItems?.cartId);

  const cartId = cartItems?.cartId;
  const router = useRouter();

  // const onSubmit = async (data: CheckOutAddressSchemaType) => {
  //   const res = await ProcessCheckOut(data, cartId);
  //   console.log("ressssssssssssssssssssss",res);
    
  //   if (res?.status ==='success') {
  //     toast.custom(
  //       (t) => (
  //         <div
  //           className={`relative bg-white shadow-xl rounded-xl px-4 py-3 flex items-center gap-3 w-[320px]
  //           ${t.visible ? "animate-enter" : "animate-leave"}`}
  //         >
  //           <div className="text-green-600 text-xl">
  //             <FaCheckCircle />
  //           </div>
  //           <div className="flex-1 text-sm font-medium text-gray-800">
  //             Order Placed successfully!
  //           </div>

  //           <div className="absolute bottom-0 left-0 h-1 bg-green-600 animate-progress w-full"></div>
  //         </div>
  //       ),
  //       {
  //         duration: 3000,
  //         position: "top-right",
  //       },
  //     );
  //     router.push("/orders");
  //     // toast success
  //     // to login
  //   } else {
  //     toast.custom(
  //       (t) => (
  //         <div className="relative bg-white shadow-xl rounded-xl px-4 py-3 flex items-center gap-3 w-[320px]">
  //           <div className="text-red-600 text-xl">
  //             <MdError />
  //           </div>

  //           <div className="flex-1 text-sm font-medium text-gray-800">
  //             {res?.error || "Failed To CheckOut."}
  //           </div>

  //           <div className="absolute bottom-0 left-0 h-1 bg-red-600 animate-progress w-full"></div>
  //         </div>
  //       ),
  //       {
  //         duration: 3000,
  //         position: "top-right",
  //       },
  //     );
  //     // toast error
  //   }
  // };







  const onSubmit = async (data: CheckOutAddressSchemaType) => {

  // CASH ORDER
  if (paymentMethod === "cash") {

    const res = await ProcessCheckOut(data, cartId);

   if (res?.status ==='success') {
      toast.custom(
        (t) => (
          <div
            className={`relative bg-white shadow-xl rounded-xl px-4 py-3 flex items-center gap-3 w-[320px]
            ${t ? "animate-enter" : "animate-leave"}`}
          >
            <div className="text-green-600 text-xl">
              <FaCheckCircle />
            </div>
            <div className="flex-1 text-sm font-medium text-gray-800">
              Order Placed successfully!
            </div>

            <div className="absolute bottom-0 left-0 h-1 bg-green-600 animate-progress w-full"></div>
          </div>
        ),
        {
          duration: 3000,
          position: "top-right",
        },
      );
      router.push("/orders");
      // toast success
      // to login
    } else {
      toast.custom(
        (t) => (
          <div className="relative bg-white shadow-xl rounded-xl px-4 py-3 flex items-center gap-3 w-[320px]">
            <div className="text-red-600 text-xl">
              <MdError />
            </div>

            <div className="flex-1 text-sm font-medium text-gray-800">
              {res?.error || "Failed To CheckOut."}
            </div>

            <div className="absolute bottom-0 left-0 h-1 bg-red-600 animate-progress w-full"></div>
          </div>
        ),
        {
          duration: 3000,
          position: "top-right",
        },
      );
      // toast error
    }

    return;
  }

  // ONLINE PAYMENT
  if (paymentMethod === "card") {

    const res = await OnlinePayment(data, cartId ,"");

    console.log("stripe response", res);

    if (res?.status === "success") {

      window.location.href = res.session.url;
    }
  }
};
  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <CheckOutAdresses
            paymentMethod={paymentMethod}
            setPaymentMethod={setPaymentMethod}
            form={form}
          />
          <OrderSummery paymentMethod={paymentMethod} cartItems={cartItems} />
        </div>
      </form>
    </>
  );
}
