import { NextResponse } from "next/server";
import { withAuth } from "next-auth/middleware";
import { type NextRequest } from "next/server";
import { updateSession } from "./src/lib/config/supabase/middleware";

// Ambil mode dari environment variable
const mode = process.env.NEXT_PUBLIC_CONSUME_RESOURCE_TYPE;

// Daftar rute yang dibatasi
const restrictedPaths = ["/dashboard/storages", "/dashboard/docs"];

// Middleware untuk next-auth
const nextAuthMiddleware = withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const url = req.nextUrl;
    const isAuthenticated = !!token;
    const { pathname } = url;

    // 🔒 Jika user sudah login, cegah akses ke signin/signup
    if (isAuthenticated && (pathname === "/signin" || pathname === "/signup")) {
      console.log(
        "Redirecting authenticated user from",
        pathname,
        "to /dashboard"
      );
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    // 🔐 Jika user belum login dan mencoba akses halaman proteksi
    if (!isAuthenticated && pathname.startsWith("/dashboard")) {
      console.log(
        "Redirecting unauthenticated user from",
        pathname,
        "to /signin"
      );
      return NextResponse.redirect(new URL("/signin", req.url));
    }

    // 🔒 Proteksi rute terbatas hanya untuk role tertentu
    const isRestrictedPath = restrictedPaths.some((path) =>
      pathname.includes(path)
    );
    if (isRestrictedPath) {
      if (token?.user?.role === "user" || token?.user?.role === "creator") {
        return NextResponse.redirect(new URL("/dashboard", req.url));
      }
      console.log("Allowing admin role access to", pathname);
    }

    // 🔒 Proteksi rute /dashboard/novels/:userID/repository hanya untuk role 'user'
    if (pathname.match(/^\/dashboard\/novels\/[^/]+\/repository$/)) {
      if (token?.user?.role !== "user" && token?.user?.role !== "creator") {
        console.log(
          "Redirecting non-user role",
          token?.user?.role,
          "from",
          pathname,
          "to /dashboard"
        );
        return NextResponse.redirect(new URL("/dashboard", req.url));
      }
      console.log("Allowing user role access to", pathname);
    }

    console.log("Proceeding to next middleware or page for", pathname);
    return NextResponse.next();
  },
  {
    callbacks: {
      // Jangan otomatiskan autorisasi, kita handle manual di middleware
      authorized: () => true,
    },
  }
);

// Middleware untuk supabase
async function supabaseMiddleware(request: NextRequest) {
  return await updateSession(request);
}

// Ekspor middleware berdasarkan mode
export default mode === "supabase" ? supabaseMiddleware : nextAuthMiddleware;

// Konfigurasi matcher untuk rute yang akan diproses middleware
export const config = {
  matcher: ["/dashboard/:path*", "/signin", "/signup"],
};
