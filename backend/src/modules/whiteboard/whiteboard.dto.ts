import { z } from "zod";
import { paginationMetaSchema } from "../../utils/global-dto.js";

export const createWhiteboardSchema = z.object({
    title: z.string().min(1, "Title is required"),
});

export type CreateWhiteboardDto = z.infer<typeof createWhiteboardSchema>;

export const updateWhiteboardSchema = z.object({
    title: z.string().min(1, "Title is required").optional(),
});

export type UpdateWhiteboardDto = z.infer<typeof updateWhiteboardSchema>;

export const listWhiteboardsQuerySchema = z.object({
    page: z.coerce.number().optional().default(1),
    limit: z.coerce.number().optional().default(100),
});

export type ListWhiteboardsQueryDto = z.infer<typeof listWhiteboardsQuerySchema>;

// ---------- Responses

export const whiteboardResponseSchema = z.object({
    id: z.string().uuid(),
    title: z.string(),
    createdAt: z.date(),
    updatedAt: z.date(),
});

export type WhiteboardResponseDto = z.infer<typeof whiteboardResponseSchema>;

export const listWhiteboardsResponseSchema = z.object({
    data: z.array(whiteboardResponseSchema),
    meta: paginationMetaSchema,
});

export type ListWhiteboardsResponseDto = z.infer<typeof listWhiteboardsResponseSchema>;
