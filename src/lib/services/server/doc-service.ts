"use server";
import {
  DocumentationRequestSchema,
  DocumentationApprovalRequestSchema,
  DocumentationApproveActionSchema,
  DocumentationCategoryRequestSchema,
  SlugSchema,
} from "@/src/lib/validations/doc-validation";
import { APIResponse } from "@/src/types/api";
import {
  DocumentationApprovalRequest,
  DocumentationApprovalResponse,
  DocumentationApproveAction,
  DocumentationCategoryRequest,
  DocumentationCategoryResponse,
  DocumentationHistoryResponse,
  DocumentationRequest,
  DocumentationResponse,
  DocumentationSidebar,
} from "../../dtos/doc-dto";
import { apiFetch, handleZodError } from "./config-service";
import { revalidateTag } from "next/cache";
import { defaultText } from "@/src/utils/text";
const API_BASE_URL = defaultText(
  process.env.NEXT_PUBLIC_BASE_API_URL as string,
  ""
);
// Public Documentation Endpoints
export async function getDocumentationTree(): Promise<
  APIResponse<DocumentationResponse[] | null>
> {
  try {
    // const resp = await apiFetch<DocumentationResponse[]>(
    //   `/documentations/tree`,
    //   "GET",
    //   undefined,
    //   undefined,
    //   undefined,
    //   "default",
    //   ["documentations-tree"]
    // );
    const req = await fetch(`${API_BASE_URL}/documentations/tree`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    const resp = await req.json();
    return resp;
  } catch (error) {
    return handleZodError<DocumentationResponse[]>(error);
  }
}

export async function getDocumentationSidebarTree(): Promise<
  APIResponse<DocumentationSidebar[] | null>
> {
  try {
    return await apiFetch<DocumentationSidebar[]>(
      `/documentations/sidebar-tree`,
      "GET"
    );
  } catch (error) {
    console.log("ERROR MESSAGE", error);
    return handleZodError<DocumentationSidebar[]>(error);
  }
}

export async function getDocumentationBySlug(
  slug: string
): Promise<APIResponse<DocumentationResponse | null>> {
  try {
    const validate = SlugSchema.parse(slug);
    return await apiFetch<DocumentationResponse>(
      `/documentations/slug/${validate}`,
      "GET"
    );
  } catch (error) {
    return handleZodError<DocumentationResponse>(error);
  }
}

export async function getDocumentationById(
  documentationId: number
): Promise<APIResponse<DocumentationResponse>> {
  try {
    return await apiFetch<DocumentationResponse>(
      `/documentations/${documentationId}`,
      "GET"
    );
  } catch (error) {
    return handleZodError<DocumentationResponse>(error);
  }
}

// Authenticated Documentation Endpoints
export async function createDocumentation(
  data: DocumentationRequest,
  token: string
): Promise<APIResponse<DocumentationResponse>> {
  try {
    const validatedData = DocumentationRequestSchema.parse(data);
    const resp = await apiFetch<DocumentationResponse>(
      `/documentations/private`,
      "POST",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      validatedData,
      undefined,
      "no-cache",
      ["documentation-create"]
    );

    if (resp.status_code === 201) {
      revalidateTag("documentations-tree");
    }
    return resp;
  } catch (error) {
    return handleZodError<DocumentationResponse>(error);
  }
}

export async function updateDocumentation(
  documentationId: number,
  data: DocumentationRequest,
  token: string
): Promise<APIResponse<DocumentationResponse>> {
  console.log("UPDATE DOCUMENTATION", documentationId, data, token);

  try {
    const validatedData = DocumentationRequestSchema.parse(data);
    const resp = await apiFetch<DocumentationResponse>(
      `/documentations/private/${documentationId}`,
      "PUT",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      validatedData,
      undefined,
      "no-cache",
      ["documentation-update"]
    );

    if (resp.status_code === 200) {
      revalidateTag("documentations-tree");
    }
    return resp;
  } catch (error) {
    return handleZodError<DocumentationResponse>(error);
  }
}

export async function deleteDocumentation(
  documentationId: number,
  token: string
): Promise<APIResponse<null>> {
  try {
    const resp = await apiFetch<null>(
      `/documentations/private/${documentationId}`,
      "DELETE",
      {
        Authorization: `Bearer ${token}`,
      },
      undefined,
      undefined,
      "no-cache",
      ["documentation-create"]
    );
    if (resp.status_code === 200) {
      revalidateTag("documentations-tree");
    }
    return resp;
  } catch (error) {
    return handleZodError<null>(error);
  }
}

export async function getDocumentationHistory(
  documentationId: number,
  token: string
): Promise<APIResponse<DocumentationHistoryResponse[] | null>> {
  try {
    return await apiFetch<DocumentationHistoryResponse[]>(
      `/documentations/private/history/${documentationId}`,
      "GET",
      {
        Authorization: `Bearer ${token}`,
      }
    );
  } catch (error) {
    return handleZodError<DocumentationHistoryResponse[]>(error);
  }
}

export async function requestApproval(
  data: DocumentationApprovalRequest,
  token: string
): Promise<APIResponse<DocumentationApprovalResponse | null>> {
  try {
    const validatedData = DocumentationApprovalRequestSchema.parse(data);
    return await apiFetch<DocumentationApprovalResponse>(
      `/documentations/private/approvals`,
      "POST",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      validatedData
    );
  } catch (error) {
    return handleZodError<DocumentationApprovalResponse>(error);
  }
}

export async function approveOrReject(
  approvalId: number,
  data: DocumentationApproveAction,
  token: string
): Promise<APIResponse<DocumentationApprovalResponse | null>> {
  try {
    const validatedData = DocumentationApproveActionSchema.parse(data);
    return await apiFetch<DocumentationApprovalResponse>(
      `/documentations/private/approvals/${approvalId}`,
      "PUT",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      validatedData
    );
  } catch (error) {
    return handleZodError<DocumentationApprovalResponse>(error);
  }
}

export async function getPendingApprovals(
  token: string
): Promise<APIResponse<DocumentationApprovalResponse[] | null>> {
  try {
    return await apiFetch<DocumentationApprovalResponse[]>(
      `/documentations/private/approvals`,
      "GET",
      {
        Authorization: `Bearer ${token}`,
      }
    );
  } catch (error) {
    return handleZodError<DocumentationApprovalResponse[]>(error);
  }
}

// Public Category Endpoints
export async function getAllCategories(): Promise<
  APIResponse<DocumentationCategoryResponse[] | null>
> {
  try {
    // return await apiFetch<DocumentationCategoryResponse[]>(
    //   `/documentations-categories`,
    //   "GET",
    //   undefined,
    //   undefined,
    //   undefined,
    //   "default",
    //   ["documentations-categories"]
    // );

    const req = await fetch(`${API_BASE_URL}/documentations-categories`, {
      method: "GET",
      cache: "default",
      next: {
        tags: ["documentations-categories"],
      },
    });

    const resp = await req.json();
    return resp;
  } catch (error) {
    return handleZodError<DocumentationCategoryResponse[]>(error);
  }
}

/**
 * Retrieves a documentation category by its slug.
 *
 * @param slug - The slug of the category to retrieve.
 * @returns A promise that resolves to an API response containing the documentation category
 *          response object or null if not found.
 */

export async function getCategoryBySlug(
  slug: string
): Promise<APIResponse<DocumentationCategoryResponse | null>> {
  try {
    return await apiFetch<DocumentationCategoryResponse>(
      `/documentations-categories/slug/${slug}`,
      "GET"
    );
  } catch (error) {
    return handleZodError<DocumentationCategoryResponse>(error);
  }
}

export async function getCategoryById(
  categoryId: number
): Promise<APIResponse<DocumentationCategoryResponse | null>> {
  try {
    return await apiFetch<DocumentationCategoryResponse>(
      `/documentations-categories/${categoryId}`,
      "GET"
    );
  } catch (error) {
    return handleZodError<DocumentationCategoryResponse>(error);
  }
}

// Authenticated Category Endpoints
export async function createCategory(
  data: DocumentationCategoryRequest,
  token: string
): Promise<APIResponse<DocumentationCategoryResponse | null>> {
  try {
    const validatedData = DocumentationCategoryRequestSchema.parse(data);
    const resp = await apiFetch<DocumentationCategoryResponse>(
      `/documentations-categories/private`,
      "POST",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      validatedData,
      undefined,
      "no-cache",
      ["create-category"]
    );

    if (resp.status_code === 201) {
      revalidateTag("documentations-categories");
    }
    return resp;
  } catch (error) {
    return handleZodError<DocumentationCategoryResponse>(error);
  }
}

export async function updateCategory(
  categoryId: number,
  data: DocumentationCategoryRequest,
  token: string
): Promise<APIResponse<DocumentationCategoryResponse | null>> {
  try {
    const validatedData = DocumentationCategoryRequestSchema.parse(data);
    return await apiFetch<DocumentationCategoryResponse>(
      `/documentations-categories/private/${categoryId}`,
      "PUT",
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      validatedData
    );
  } catch (error) {
    return handleZodError<DocumentationCategoryResponse>(error);
  }
}

export async function deleteCategory(
  categoryId: number,
  token: string
): Promise<APIResponse<null>> {
  try {
    return await apiFetch<null>(
      `/documentations-categories/private/${categoryId}`,
      "DELETE",
      {
        Authorization: `Bearer ${token}`,
      }
    );
  } catch (error) {
    return handleZodError<null>(error);
  }
}
