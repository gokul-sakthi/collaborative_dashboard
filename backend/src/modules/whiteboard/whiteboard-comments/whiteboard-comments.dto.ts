import { z } from "zod";

export const getCommentByIdSchema = z.object({
    id: z.uuid("Invalid comment ID"),
});

export type GetCommentByIdDto = z.infer<typeof getCommentByIdSchema>;

export const getCommentsByWhiteboardIdSchema = z.object({
    whiteboardId: z.uuid("Invalid whiteboard ID"),
});

export type GetCommentsByWhiteboardIdDto = z.infer<typeof getCommentsByWhiteboardIdSchema>;

export const createWhiteboardCommentSchema = z.object({
    whiteboardId: z.uuid("Invalid whiteboard ID"),
    userId: z.uuid("Invalid user ID"),
    comment: z.string().min(1, "Comment is required"),
});

export type CreateWhiteboardCommentDto = z.infer<typeof createWhiteboardCommentSchema>;

export const updateWhiteboardCommentSchema = z.object({
    comment: z.string().min(1, "Comment is required"),
});

export type UpdateWhiteboardCommentDto = z.infer<typeof updateWhiteboardCommentSchema>;

// ---------- Responses

export const whiteboardCommentResponseSchema = z.object({
    id: z.uuid(),
    whiteboardId: z.string().uuid(),
    userId: z.string().uuid(),
    comment: z.string(),
    createdAt: z.date(),
    updatedAt: z.date(),
});

export type WhiteboardCommentResponseDto = z.infer<typeof whiteboardCommentResponseSchema>;
