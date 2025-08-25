// types/next-auth.d.ts
import NextAuth, { DefaultSession, DefaultUser } from "next-auth";
import { JWT } from "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
    } & DefaultSession["user"] &
      UserDynamicResponse;
    accessToken?: string;
    refreshToken?: string;
    deviceID?: string;
    error?: string;
  }

  interface User extends DefaultUser {
    id?: string;
    accessToken?: string;
    refreshToken?: string;
    deviceID?: string;
    user?: UserDynamicResponse; // Custom user data from API
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    accessToken?: string;
    refreshToken?: string;
    deviceID?: string;
    error?: string;
    user?: UserDynamicResponse; // Custom user data from API
  }
}
