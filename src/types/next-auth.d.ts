import NextAuth from "next-auth";

declare module "next-auth" {
  /**
   * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
   *
   *
   */

  interface User {
    id: string;
    name: string;
    email: string;
    accessToken: string;
  }
  interface Session {
    user: {
      name: string;
      email: string;
    };
    expires: string;
    id: string;
    token: string;
  }
}


import { JWT } from "next-auth/jwt"

declare module "next-auth/jwt" {
  /** Returned by the `jwt` callback and `getToken`, when using JWT sessions */
  interface JWT {
    /** OpenID ID Token */
    routeToken :string
    id: string
  }
}