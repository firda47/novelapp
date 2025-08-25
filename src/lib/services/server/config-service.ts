"use server";

import { APIResponse, ErrorDetail } from "@/src/types/api";
import { ZodError } from "zod";
import { defaultText } from "@/src/utils/text";
import { API_BASE_URL } from "../../config/config";

async function apiFetch<T>(
  endpoint: string,
  method: string,
  headers: HeadersInit = {},
  body?: object,
  query?: Record<string, string | boolean>,
  cache: RequestCache = "no-store",
  tags?: string[],
  retries = 2,
  retryDelay = 1000
): Promise<APIResponse<T | null>> {
  const url = new URL(`${API_BASE_URL}${endpoint}`);
  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      url.searchParams.append(key, value.toString());
    });
  }
  const fetchOptions: RequestInit = {
    method,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
    ...(tags ? { next: { tags }, cache: "force-cache" } : { cache }),
  };
  // console.log(
  //   "API Fetch Options:",
  //   url,
  //   fetchOptions,
  //   "AND TAGS FOR CACHEEEEEEEEEEEEEEEEEEEEEEEEEEE",
  //   { tags }
  // );

  // if (tags && cache !== "no-store") {
  //   fetchOptions.next = { tags };
  // }
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await fetch(url.toString(), fetchOptions);

      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        console.error(`Non-JSON response received from ${url}`);
        throw new Error("Server returned non-JSON response");
      }

      const data: APIResponse<T> = await response.json();
      console.log("DataResponse Fetch API:", data);

      console.log("Payload:", data.payload.data);
      console.log("Errors:", data.payload.errors);
      // // Jika Anda ingin menampilkan setiap error secara terpisah
      data.payload.errors.forEach((error) => {
        console.log(`Field: ${error.field}, Message: ${error.message}`);
      });
      if (response.status === 401) {
        return data;
      }

      return data;
    } catch (error) {
      console.error(`API fetch attempt ${attempt} failed:`, error);
      if (attempt === retries) {
        return {
          status: "error",
          status_code: 500,
          message: "Unexpected server error",
          payload: {
            data: null,
            errors: [],
          },
        };
      }
    }
  }

  return {
    status: "error",
    status_code: 500,
    message: "Unexpected server error",
    payload: {
      data: null,
      errors: [],
    },
  };
}

class APIError extends Error {
  status: number;
  errors: ErrorDetail[];

  constructor(message: string, status: number, errors: ErrorDetail[]) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
}
function handleZodError<T>(error: any): APIResponse<T | null> {
  if (error instanceof ZodError) {
    console.error("Zod validation error:", error.flatten());
    return {
      status: "error",
      status_code: 400,
      message: "Validation failed",
      payload: {
        data: null,
        errors: error.errors.map((e) => ({
          field: e.path.join("."),
          message: e.message,
        })),
      },
    };
  }

  return {
    status: "error",
    status_code: 500,
    message: "Unexpected server error",
    payload: {
      data: null,
      errors: [],
    },
  };
}
export { apiFetch, handleZodError };
