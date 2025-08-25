import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { login, logout } from "@/src/lib/services/server/auth-service";
import { createClient } from "@/src/lib/config/supabase/server";
import { findUserProfileByIDSupabase } from "@/src/lib/services/server/auth-supabase-server-service";
import { MODE } from "@/src/lib/config/config";

// Ambil mode dari environment variable

// Konfigurasi untuk NextAuth dengan backend kustom
const nextAuthConfig: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        deviceID: { label: "DeviceID", type: "deviceID" },
      },
      async authorize(credentials) {
        if (
          !credentials?.email ||
          !credentials?.password ||
          !credentials?.deviceID
        ) {
          return null;
        }

        try {
          const response = await login(
            {
              email: credentials.email,
              password: credentials.password,
            },
            credentials.deviceID
          );

          if (response.status === "success") {
            const { user, access_token, refresh_token } =
              response.payload.data!;
            return {
              id: user?.user_id?.toString(),
              email: user.email,
              name: user.display_name,
              accessToken: access_token,
              accessTokenExpires: Date.now() + 10 * 24 * 60 * 1000, // 10 hari
              refreshToken: refresh_token,
              deviceID: credentials.deviceID,
              user,
            };
          }

          const status = response.status_code || 500;
          const errorPayload = {
            error: true,
            status,
            message: response.message || "Login failed",
          };

          throw new Error(JSON.stringify(errorPayload));
        } catch (err: any) {
          // console.log(
          //   "🚀 ~ REQUEST ON BLOC CATCH API MANUAL DIKK BUKAN SUAPASE ~ err:",
          //   err
          // );
          const defaultMessage = "An unexpected error occurred.";
          let message = defaultMessage;

          try {
            const parsed = JSON.parse(err.message);
            if (parsed.message) {
              message = parsed.message;
            }
          } catch (_) {}

          throw new Error(message);
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, trigger, session }) {
      if (trigger === "update") {
        return { ...token, ...session.user };
      }
      if (user) {
        token.accessToken = user.accessToken;
        token.refreshToken = user.refreshToken;
        token.id = user.id;
        token.user = user.user;
        token.deviceID = user?.deviceID;
      }

      return token;
    },
    async session({ session, token }) {
      session.user = {
        ...session.user,
        ...(token.id ? { id: token.id } : {}),
        ...token.user,
      };
      session.accessToken = token.accessToken;
      session.refreshToken = token.refreshToken;
      session.deviceID = token.deviceID;
      session.error = token.error;

      return session;
    },
  },
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 hari
  },
  events: {
    async signOut({ token }) {
      try {
        const cookie = require("cookie");
        const deviceId = cookie.parse(token?.deviceId || "")?.device_id || "";
        if (!deviceId || !token.accessToken) return;

        await logout(deviceId, token.accessToken);
      } catch (error) {
        console.error("Logout event failed", error);
      }
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: "/signin",
    signOut: "/signin",
    error: "/error",
  },
};

const supabaseConfig: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        deviceID: { label: "DeviceID", type: "deviceID" }, // Opsional
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }
        const supabase = createClient();
        try {
          const resp = (await supabase).auth.signInWithPassword({
            email: credentials.email,
            password: credentials.password,
          });

          const { data, error } = await resp;

          if (error) {
            // console.log("ERROR", error);
            throw new Error(
              error.message.includes("credential")
                ? "Invalid email or password"
                : error.message
            );
          }

          const user = data.user;
          const session = data.session;

          if (!user.email) {
            throw new Error("Email not found");
          }

          const getUserProfile = await findUserProfileByIDSupabase(user.email);
          if (!getUserProfile.data) {
            throw new Error("User Profile not found");
          }

          return {
            id: user.id,
            accessToken: session.access_token,
            refreshToken: session.refresh_token,
            deviceID: credentials.deviceID,
            user: getUserProfile.data,
          };
        } catch (err: any) {
          throw new Error(err.message);
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, trigger, session }) {
      if (trigger === "update") {
        return { ...token, ...session.user };
      }

      if (user) {
        token.accessToken = user.accessToken;
        token.refreshToken = user.refreshToken;
        token.id = user.id;
        token.user = user.user;
        token.deviceID = user?.deviceID;
      }

      return token;
    },
    async session({ session, token }) {
      session.user = {
        ...session.user,
        ...(token.id ? { id: token.id } : {}),
        ...token.user,
      };
      session.accessToken = token.accessToken;
      session.refreshToken = token.refreshToken;
      session.deviceID = token.deviceID;
      session.error = token.error;

      return session;
    },
  },
  events: {
    async signOut({ token }) {
      try {
        const supabase = createClient();
        (await supabase).auth.signOut();
      } catch (error) {
        console.error("Error saat logout:", error);
      }
    },
  },
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 hari
  },
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: "/signin",
    signOut: "/signin",
    error: "/error",
  },
};

// Pilih konfigurasi berdasarkan mode
export const authOptions: NextAuthOptions =
  MODE === "supabase" ? supabaseConfig : nextAuthConfig;

// Ekspor handler NextAuth

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
