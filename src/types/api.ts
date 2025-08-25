export interface CursorPagination {
  has_next: boolean;
  next_id: number | null;
  limit: number;
}
export interface ErrorDetail {
  field: string;
  message: string;
}
export type IPagination = {
  has_next_page: boolean;
  next_page?: number;
  current_page: number;
  total_pages: number;
  total_items: number;
};
export interface Payload<T = any> {
  data: T;
  pagination?: IPagination | CursorPagination;
  errors: ErrorDetail[];
}

export interface APIResponse<T = any> {
  status: "success" | "error" | "fail";
  status_code: number;
  message: string;
  payload: Payload<T>;
}
export const mapSupabaseError = (
  error: any,
  message: string
): APIResponse<any> => {
  console.log({ error, message });
  return {
    message,
    payload: {
      data: null,
      errors: [
        {
          message,
          field: error?.message || "Unknown error",
        },
      ],
    },
    status: "error",
    status_code: 500,
  };
};

export const NOT_FOUND_ERR = "PGRST116";
export const MISSING_SESSION: APIResponse<null> = {
  message: "Unauthorized",
  payload: {
    data: null,
    errors: [
      {
        message: "Please Sign in to Continue",
        field: "session",
      },
    ],
  },
  status: "error",
  status_code: 403,
};
export type StatusCodeCreated = 201;
