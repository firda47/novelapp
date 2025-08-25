import { SupabaseClient } from "@supabase/supabase-js";
import { Session } from "next-auth";
import { cookies } from "next/headers";
export type GenreSearchParams = {
  name?: string;
  gender?: "male" | "female" | "neutral";
  country_code?: string;
  sort_by?: "name" | "gender" | "country_code";
  sort_order?: "asc" | "desc";
  page?: number;
  limit?: number;
};

export type Country = {
  code: string;
  label: string;
  flag: string;
  languages: string[];
};
export type NavItem = {
  name: string;
  icon: React.ReactNode;
  path?: string;
  subItems?: { name: string; path: string; pro?: boolean; new?: boolean }[];
};
export type SessionProps = {
  session: Session;
};

export type PendingProps = {
  isPending?: boolean;
};

export type ChildrenProps = {
  children: React.ReactNode;
};

export type SupabaseServerInstance = Promise<
  SupabaseClient<any, "public", any>
>;
export type SupabaseClientInstance = SupabaseClient<any, "public", any>;

export type Platform = "web" | "mobile";

export type CookiesInstance = ReturnType<typeof cookies>;
export type MenuItemType =
  | "edit"
  | "archive"
  | "delete"
  | "attempt"
  | "unarchive"
  | "unpublish"
  | "republish"
  | "continuing_chapter";
