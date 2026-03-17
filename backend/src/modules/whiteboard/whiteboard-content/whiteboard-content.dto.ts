import { z } from "zod";

export const createWhiteboardContentSchema = z.object({
    whiteboardId: z.string().uuid("Invalid whiteboard ID"),
    content: z.string().min(1, "Content is required"),
});

export type CreateWhiteboardContentDto = z.infer<typeof createWhiteboardContentSchema>;

export const updateWhiteboardContentSchema = z.object({
    content: z.string().min(1, "Content is required"),
});

export type UpdateWhiteboardContentDto = z.infer<typeof updateWhiteboardContentSchema>;

// ---------- Responses

export const whiteboardContentResponseSchema = z.object({
    id: z.string().uuid(),
    whiteboardId: z.string().uuid(),
    content: z.string(),
    createdAt: z.date(),
    updatedAt: z.date(),
});

export type WhiteboardContentResponseDto = z.infer<typeof whiteboardContentResponseSchema>;
