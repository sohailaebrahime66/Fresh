import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export async function proxy(request: NextRequest) {
  const protectedRoutes = ["/profile","/orders","/checkout"];
  const authRoutes = ["/login", "/register"];

  const currentPath = request.nextUrl.pathname;

  const userLoginToken = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
    secureCookie: process.env.NODE_ENV === "production",
  });

  const token = userLoginToken;

  console.log(token,"dergyuijolpgtkoijhufy");
  

  if (
    !token &&
    protectedRoutes.some((path) => currentPath.startsWith(path))
  ) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  
  if (
    token &&
    authRoutes.some((path) => currentPath.startsWith(path))
  ) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/login", "/register", "/profile/:path*","/orders","/checkout"],
};