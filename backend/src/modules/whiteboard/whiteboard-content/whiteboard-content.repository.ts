import { db } from "../../../db/index.js";
import { whiteboardContent } from "../../../db/schema.js";
import { CreateWhiteboardContentDto, UpdateWhiteboardContentDto, WhiteboardContentResponseDto } from "./whiteboard-content.dto.js";
import { eq } from "drizzle-orm";

export async function getContentByWhiteboardId(whiteboardId: string): Promise<WhiteboardContentResponseDto[]> {
    try {
        const response = await db.select().from(whiteboardContent).where(eq(whiteboardContent.whiteboardId, whiteboardId));

        return response.map((content) => ({
            id: content.contentId,
            whiteboardId: content.whiteboardId,
            content: content.content,
            createdAt: content.createdAt,
            updatedAt: content.updatedAt,
        }));
    } catch (error) {
        console.error("Error fetching whiteboard content list:", error);
        return [];
    }
}

export async function getContent(id: string): Promise<WhiteboardContentResponseDto | null> {
    try {
        const [content] = await db.select().from(whiteboardContent).where(eq(whiteboardContent.contentId, id));
        if (!content) return null;

        return {
            id: content.contentId,
            whiteboardId: content.whiteboardId,
            content: content.content,
            createdAt: content.createdAt,
            updatedAt: content.updatedAt,
        };
    } catch (error) {
        console.error("Error fetching whiteboard content:", error);
        return null;
    }
}

export async function createContent(data: CreateWhiteboardContentDto): Promise<WhiteboardContentResponseDto | null> {
    try {
        const [content] = await db.insert(whiteboardContent).values({
            whiteboardId: data.whiteboardId,
            content: data.content,
        }).returning();

        return {
            id: content.contentId,
            whiteboardId: content.whiteboardId,
            content: content.content,
            createdAt: content.createdAt,
            updatedAt: content.updatedAt,
        };
    } catch (error) {
        console.error("Error creating whiteboard content:", error);
        return null;
    }
}

export async function updateContent(id: string, data: UpdateWhiteboardContentDto): Promise<WhiteboardContentResponseDto | null> {
    try {
        const [content] = await db.update(whiteboardContent).set({
            content: data.content,
            updatedAt: new Date(),
        }).where(eq(whiteboardContent.contentId, id)).returning();

        if (!content) return null;

        return {
            id: content.contentId,
            whiteboardId: content.whiteboardId,
            content: content.content,
            createdAt: content.createdAt,
            updatedAt: content.updatedAt,
        };
    } catch (error) {
        console.error("Error updating whiteboard content:", error);
        return null;
    }
}

export async function deleteContent(id: string): Promise<boolean> {
    try {
        const [deleted] = await db.delete(whiteboardContent).where(eq(whiteboardContent.contentId, id)).returning({ id: whiteboardContent.contentId });
        return !!deleted;
    } catch (error) {
        console.error("Error deleting whiteboard content:", error);
        return false;
    }
}
