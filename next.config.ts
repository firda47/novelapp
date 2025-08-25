import type { NextConfig } from "next";
//  experimental: {
//     ppr: "incremental",
//     useCache: true,
//   },
const nextConfig: NextConfig = {
  output: "standalone",
  experimental: {
    ppr: "incremental",
    useCache: true,
  },

  turbopack: {
    rules: {
      "*.svg": {
        loaders: ["@svgr/webpack"],
        as: "*.js",
      },
    },
  },

  env: {
    NEXT_PUBLIC_FIREBASE_PRIVATE_KEY:
      process.env.NEXT_PUBLIC_FIREBASE_PRIVATE_KEY,
    NEXT_PUBLIC_FIREBASE_API_KEY: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN:
      process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    NEXT_PUBLIC_FIREBASE_PROJECT_ID:
      process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET:
      process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID:
      process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    NEXT_PUBLIC_FIREBASE_APP_ID: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    NEXT_PUBLIC_FIREBASE_ADMIN_SDK_CLIENT_EMAIL:
      process.env.NEXT_PUBLIC_FIREBASE_ADMIN_SDK_CLIENT_EMAIL,
    NEXT_PUBLIC_FIREBASE_PROJECT_ADMIN_ID:
      process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ADMIN_ID,

    // FOR MOBILE
    NEXT_PUBLIC_FIREBASE_API_KEY_MOBILE:
      process.env.NEXT_PUBLIC_FIREBASE_API_KEY_MOBILE,
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN_MOBILE:
      process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN_MOBILE,
    NEXT_PUBLIC_FIREBASE_PROJECT_ID_MOBILE:
      process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID_MOBILE,
    NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET_MOBILE:
      process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET_MOBILE,
    NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID_MOBILE:
      process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID_MOBILE,
    NEXT_PUBLIC_FIREBASE_APP_ID_MOBILE:
      process.env.NEXT_PUBLIC_FIREBASE_APP_ID_MOBILE,
    NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID_MOBILE:
      process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID_MOBILE,
    NEXT_PUBLIC_FIREBASE_PROJECT_ADMIN_ID_MOBILE:
      process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ADMIN_ID_MOBILE,
    NEXT_PUBLIC_FIREBASE_PRIVATE_KEY_ADMIN_MOBILE:
      process.env.NEXT_PUBLIC_FIREBASE_PRIVATE_KEY_ADMIN_MOBILE,
    NEXT_PUBLIC_FIREBASE_ADMIN_SDK_CLIENT_EMAIL_MOBILE:
      process.env.NEXT_PUBLIC_FIREBASE_ADMIN_SDK_CLIENT_EMAIL_MOBILE,
    NEXT_PUBLIC_SEAWEEDFS_ENDPOINT: process.env.SEAWEEDFS_ENDPOINT,
    NEXT_PUBLIC_SEAWEEDFS_ACCESS_KEY: process.env.SEAWEEDFS_ACCESS_KEY,
    NEXT_PUBLIC_SEAWEEDFS_SECRET_KEY: process.env.SEAWEEDFS_SECRET_KEY,
    NEXT_PUBLIC_BASE_API_URL: process.env.BASE_API_URL,
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    NEXT_PUBLIC_CONSUME_RESOURCE_TYPE:
      process.env.BASE_API_URL_CONSUME_RESOURCE_TYPE,
  },
  reactStrictMode: false,
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "bhmwtcjjxszpncvimmnr.supabase.co",
      },
      {
        protocol: "https",
        hostname: "wqgqemtxsjdswlmhhjpj.supabase.co",
      },
      {
        protocol: "https",
        hostname: "via.placeholder.com",
      },
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "fiksiplus.com",
      },
      {
        protocol: "https",
        hostname: "logoipsum.com",
      },
      {
        protocol: "https",
        hostname: "firebasestorage.googleapis.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "storage.fiksiplus.com",
      },
    ],
  },
};

export default nextConfig;
