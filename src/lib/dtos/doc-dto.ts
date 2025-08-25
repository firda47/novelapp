import z from "zod";
import {
  DocumentationCategoryResponseSchema,
  DocumentationCategoryRequestSchema,
  DocumentationApproveActionSchema,
  DocumentationApprovalResponseSchema,
  DocumentationApprovalRequestSchema,
  DocumentationHistoryResponseSchema,
  DocumentationSidebarSchema,
  DocumentationResponseSchema,
  DocumentationRequestSchema,
} from "../validations/doc-validation";

export type DocumentationCategoryResponse = z.infer<
  typeof DocumentationCategoryResponseSchema
>;
export type DocumentationCategoryRequest = z.infer<
  typeof DocumentationCategoryRequestSchema
>;
export type DocumentationApproveAction = z.infer<
  typeof DocumentationApproveActionSchema
>;
export type DocumentationApprovalResponse = z.infer<
  typeof DocumentationApprovalResponseSchema
>;
export type DocumentationApprovalRequest = z.infer<
  typeof DocumentationApprovalRequestSchema
>;
export type DocumentationHistoryResponse = z.infer<
  typeof DocumentationHistoryResponseSchema
>;
export type DocumentationSidebar = z.infer<typeof DocumentationSidebarSchema>;
export type DocumentationResponse = z.infer<typeof DocumentationResponseSchema>;
export type DocumentationRequest = z.infer<typeof DocumentationRequestSchema>;
