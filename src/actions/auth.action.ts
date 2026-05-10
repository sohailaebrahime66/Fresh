"use server";
import { WishListData } from "@/api/types/routemisr.type";
import { authOptions } from "@/next-auth/authOptions";
import { ForgetPasswordSchemaType, LoginSchemaType, RegisterSchemaType, VerfiyCodeSchemaType } from "@/Schemas/auth.schemas";
// import { cookies } from "next/headers";
export async function UserRegister(data: RegisterSchemaType) {
  try {
    // API call

    const res = await fetch(
      "https://ecommerce.routemisr.com/api/v1/auth/signup",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
    );

    const result = await res.json();
    return res.ok;

    console.log("result", result);

    // if (!res.ok) {
    //   const errorData = await res.json();
    //   throw new Error(errorData.message || "Registration failed");
    // }
  } catch (error) {
    console.error("Registration failed:", error);
  }
  console.log(data);
}

export async function UserLogin(data: LoginSchemaType) {
  try {
  } catch (error) {
    console.error("Registration failed:", error);
  }
  console.log(data);
}



export async function UserForgetPassword(data: ForgetPasswordSchemaType) {
  try {
    // API call

    const res = await fetch(
      "https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
    );

    const result = await res.json();
    console.log("result of ForgetPassword", result);
    return result;

  } catch (error) {
    console.error("Registration failed:", error);
  }
  console.log(data);
}


export async function VerfiyUserCode(data: VerfiyCodeSchemaType) {
  try {
    // API call

    const res = await fetch(
      "https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
    );

    const result = await res.json();
    console.log("verfy code ", result);
    return result;

  } catch (error) {
    console.error("Registration failed:", error);
  }
  console.log(data);
}


import { getServerSession } from "next-auth";


export async function getToken() {
  const session = await getServerSession(authOptions);
  return session?.token || null;
}
export async function getUserId() {
  const session = await getServerSession(authOptions);
  return session?.id || null;
}


export async function getAuthStatus() {
  const session = await getServerSession(authOptions);

  if (session) return "authenticated";
  return "unauthenticated";
}
 
