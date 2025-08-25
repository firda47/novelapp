import { z } from "zod";

// Documentation Request and Response
export const DocumentationRequestSchema = z.object({
  title: z.string().min(3).max(255),
  slug: z
    .string()
    .min(3)
    .max(30)
    .regex(/^[a-z0-9-]+$/i, "Slug must be alphanumeric with hyphens"),
  content: z.string().min(1),
  parent_documentation_id: z
    .number()
    .positive()
    .optional()
    .transform((val) => (val === null ? undefined : val)),
  display_order: z.number().min(0),
  is_published: z.boolean(),
  source_category_id: z
    .number()
    .positive()
    .optional()
    .transform((val) => (val === null ? undefined : val)),
});
const slugRegex = /^[a-z]+(-[a-z]+)*$/;
export const SlugSchema = z.string().regex(slugRegex, {
  message:
    "Invalid slug format. Only lowercase letters and hyphens allowed, no consecutive or trailing hyphens.",
});
export const DocumentationResponseSchema: z.ZodType = z.lazy(() =>
  z.object({
    documentation_id: z.number().positive(),
    title: z.string(),
    slug: z.string(),
    content: z.string(),
    parent_documentation_id: z.number().positive().nullable(),
    display_order: z.number(),
    is_published: z.boolean(),
    source_category_id: z.number().positive().nullable(),
    created_at: z.string().datetime(),
    updated_at: z.string().datetime(),
    created_by_id: z.number().positive(),
    updated_by_id: z.number().positive(),
    children: z.array(DocumentationResponseSchema).optional(),
  })
);

export const DocumentationSidebarSchema: z.ZodType = z.lazy(() =>
  z.object({
    documentation_id: z.number().positive(),
    title: z.string(),
    slug: z.string(),
    parent_documentation_id: z.number().positive().nullable(),
    is_published: z.boolean(),
    display_order: z.number(),
    children: z.array(DocumentationSidebarSchema).optional(),
  })
);

export const DocumentationHistoryResponseSchema = z.object({
  history_id: z.number().positive(),
  source_documentation_id: z.number().positive(),
  title: z.string(),
  content: z.string(),
  changed_by_id: z.number().positive(),
  changed_at: z.string().datetime(),
  change_type: z.string(),
});

export const DocumentationApprovalRequestSchema = z.object({
  source_documentation_id: z.number().positive(),
  source_history_id: z.number().positive(),
  comment: z.string().max(1000).optional(),
});

export const DocumentationApprovalResponseSchema = z.object({
  approval_id: z.number().positive(),
  source_documentation_id: z.number().positive().nullable(),
  source_history_id: z.number().positive(),
  requested_by_id: z.number().positive(),
  approved_by_id: z.number().positive().nullable(),
  status: z.string(),
  requested_at: z.string().datetime(),
  resolved_at: z.string().datetime().nullable(),
  comment: z.string(),
});

export const DocumentationApproveActionSchema = z.object({
  action: z.enum(["approved", "rejected"]),
  comment: z.string().max(1000).optional(),
});

// Category Request and Response
export const DocumentationCategoryRequestSchema = z.object({
  name: z.string().min(3).max(255),
  slug: z
    .string()
    .min(3)
    .max(255)
    .regex(/^[a-z0-9-]+$/i, "Slug must be alphanumeric with hyphens"),
});

export const DocumentationCategoryResponseSchema = z.object({
  category_id: z.number().positive(),
  name: z.string(),
  slug: z.string(),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
});
