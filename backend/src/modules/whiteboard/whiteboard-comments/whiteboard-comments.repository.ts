import { db } from "../../../db/index.js";
import { whiteboardComments } from "../../../db/schema.js";
import { CreateWhiteboardCommentDto, UpdateWhiteboardCommentDto, WhiteboardCommentResponseDto } from "./whiteboard-comments.dto.js";
import { eq } from "drizzle-orm";

export async function getCommentsByWhiteboardId(whiteboardId: string): Promise<WhiteboardCommentResponseDto[]> {
    try {
        const response = await db.select().from(whiteboardComments).where(eq(whiteboardComments.whiteboardId, whiteboardId));

        return response.map((comment) => ({
            id: comment.commentId,
            whiteboardId: comment.whiteboardId,
            userId: comment.userId,
            comment: comment.comment,
            createdAt: comment.createdAt,
            updatedAt: comment.updatedAt,
        }));
    } catch (error) {
        console.error("Error fetching whiteboard comments list:", error);
        return [];
    }
}

export async function getComment(id: string): Promise<WhiteboardCommentResponseDto | null> {
    try {
        const [comment] = await db.select().from(whiteboardComments).where(eq(whiteboardComments.commentId, id));
        if (!comment) return null;

        return {
            id: comment.commentId,
            whiteboardId: comment.whiteboardId,
            userId: comment.userId,
            comment: comment.comment,
            createdAt: comment.createdAt,
            updatedAt: comment.updatedAt,
        };
    } catch (error) {
        console.error("Error fetching whiteboard comment:", error);
        return null;
    }
}

export async function createComment(data: CreateWhiteboardCommentDto): Promise<WhiteboardCommentResponseDto | null> {
    try {
        const [comment] = await db.insert(whiteboardComments).values({
            whiteboardId: data.whiteboardId,
            userId: data.userId,
            comment: data.comment,
        }).returning();

        return {
            id: comment.commentId,
            whiteboardId: comment.whiteboardId,
            userId: comment.userId,
            comment: comment.comment,
            createdAt: comment.createdAt,
            updatedAt: comment.updatedAt,
        };
    } catch (error) {
        console.error("Error creating whiteboard comment:", error);
        return null;
    }
}

export async function updateComment(id: string, data: UpdateWhiteboardCommentDto): Promise<WhiteboardCommentResponseDto | null> {
    try {
        const [comment] = await db.update(whiteboardComments).set({
            comment: data.comment,
            updatedAt: new Date(),
        }).where(eq(whiteboardComments.commentId, id)).returning();

        if (!comment) return null;

        return {
            id: comment.commentId,
            whiteboardId: comment.whiteboardId,
            userId: comment.userId,
            comment: comment.comment,
            createdAt: comment.createdAt,
            updatedAt: comment.updatedAt,
        };
    } catch (error) {
        console.error("Error updating whiteboard comment:", error);
        return null;
    }
}

export async function deleteComment(id: string): Promise<boolean> {
    try {
        const [deleted] = await db.delete(whiteboardComments).where(eq(whiteboardComments.commentId, id)).returning({ id: whiteboardComments.commentId });
        return !!deleted;
    } catch (error) {
        console.error("Error deleting whiteboard comment:", error);
        return false;
    }
}
