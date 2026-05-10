import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import {jwtDecode} from "jwt-decode";

export const authOptions: NextAuthOptions = {
  providers: [
    Credentials({
      name: "myLogin",
      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "Enter your email",
        },
        password: {
          label: "Password",
          type: "password",
          placeholder: "*******",
        },
      },

      async authorize(credentials) {
        try {
          const res = await fetch(
            "https://ecommerce.routemisr.com/api/v1/auth/signin",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(credentials),
            }
          );

          const result = await res.json();
          console.log("Login response:", result);

         const jwt:{id: string} = jwtDecode(result.token);
         console.log();
         

          if (res.ok) {
            return {
              id: jwt.id,
              name: result.user.name,
              email: result.user.email,
              accessToken: result.token,
            };
          } else {
            throw new Error(result.message || "Login failed");
          }
        } catch (error) {

          console.error("Login failed:", error);
          throw new Error((error as Error).message || "Login failed");
         
        }
      },
    }),
  ],



  callbacks:{
    jwt(param){
      if(param.user){
        param.token.routeToken = param.user.accessToken;
        param.token.id = param.user.id;

    }
    return param.token;
    },
    session({token ,session}){
      session.id =token.id
      session.token = token.routeToken;

      return  session;
    }
  },


  pages:{
    signIn:"/login"

  }
};