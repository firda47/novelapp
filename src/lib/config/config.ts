function getEnv(key: string, fallback = ""): string {
  const isClient = typeof window !== "undefined";
  const nextPublicKey = `NEXT_PUBLIC_${key}`;

  const value = isClient
    ? process.env[nextPublicKey]
    : (process.env[key] ?? process.env[nextPublicKey]);

  return value?.toString() || fallback;
}

export const firebaseConfig = {
  privateKey: getEnv("FIREBASE_PRIVATE_KEY"),
  apiKey: getEnv("FIREBASE_API_KEY"),
  authDomain: getEnv("FIREBASE_AUTH_DOMAIN"),
  projectId: getEnv("FIREBASE_PROJECT_ID"),
  storageBucket: getEnv("FIREBASE_STORAGE_BUCKET"),
  messagingSenderId: getEnv("FIREBASE_MESSAGING_SENDER_ID"),
  appId: getEnv("FIREBASE_APP_ID"),
  adminClientEmail: getEnv("FIREBASE_ADMIN_SDK_CLIENT_EMAIL"),
  adminProjectId: getEnv("FIREBASE_PROJECT_ADMIN_ID"),
};

export const firebaseMobileConfig = {
  apiKey: getEnv("FIREBASE_API_KEY_MOBILE"),
  authDomain: getEnv("FIREBASE_AUTH_DOMAIN_MOBILE"),
  projectId: getEnv("FIREBASE_PROJECT_ID_MOBILE"),
  storageBucket: getEnv("FIREBASE_STORAGE_BUCKET_MOBILE"),
  messagingSenderId: getEnv("FIREBASE_MESSAGING_SENDER_ID_MOBILE"),
  appId: getEnv("FIREBASE_APP_ID_MOBILE"),
  measurementId: getEnv("FIREBASE_MEASUREMENT_ID_MOBILE"),
  adminProjectId: getEnv("FIREBASE_PROJECT_ADMIN_ID_MOBILE"),
  adminPrivateKey: getEnv("FIREBASE_PRIVATE_KEY_ADMIN_MOBILE"),
  adminClientEmail: getEnv("FIREBASE_ADMIN_SDK_CLIENT_EMAIL_MOBILE"),
};

export const seaweedConfig = {
  endpoint: getEnv("SEAWEEDFS_ENDPOINT"),
  accessKey: getEnv("SEAWEEDFS_ACCESS_KEY"),
  secretKey: getEnv("SEAWEEDFS_SECRET_KEY"),
};

export const supabaseConfig = {
  url: process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "",
};

export const API_BASE_URL = getEnv("BASE_API_URL");
export const MODE = getEnv("CONSUME_RESOURCE_TYPE", "rest");
