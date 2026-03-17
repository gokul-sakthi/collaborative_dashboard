import { db } from "../../db/index.js";
import { whiteboard } from "../../db/schema.js";
import { CreateWhiteboardDto, ListWhiteboardsQueryDto, ListWhiteboardsResponseDto, UpdateWhiteboardDto, WhiteboardResponseDto } from "./whiteboard.dto.js";
import { eq } from "drizzle-orm";

export async function listWhiteboards(filters: ListWhiteboardsQueryDto): Promise<ListWhiteboardsResponseDto | null> {
    try {
        const { page, limit } = filters;
        const offset = (page - 1) * limit;
        const response = await db.select().from(whiteboard).limit(limit).offset(offset);
        const total = await db.$count(whiteboard);

        const dtoData: WhiteboardResponseDto[] = response.map((wb) => ({
            id: wb.whiteboardId,
            title: wb.title,
            createdAt: wb.createdAt,
            updatedAt: wb.updatedAt,
        }));

        return {
            data: dtoData,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
                hasPrevPage: page > 1,
                hasNextPage: page < Math.ceil(total / limit),
            },
        };
    } catch (error) {
        console.error("Error listing whiteboards:", error);
        return null;
    }
}

export async function getWhiteboard(id: string): Promise<WhiteboardResponseDto | null> {
    try {
        const [wb] = await db.select().from(whiteboard).where(eq(whiteboard.whiteboardId, id));
        if (!wb) return null;

        return {
            id: wb.whiteboardId,
            title: wb.title,
            createdAt: wb.createdAt,
            updatedAt: wb.updatedAt,
        };
    } catch (error) {
        console.error("Error fetching whiteboard:", error);
        return null;
    }
}

export async function createWhiteboard(data: CreateWhiteboardDto): Promise<WhiteboardResponseDto | null> {
    try {
        const [wb] = await db.insert(whiteboard).values({
            title: data.title,
        }).returning();

        return {
            id: wb.whiteboardId,
            title: wb.title,
            createdAt: wb.createdAt,
            updatedAt: wb.updatedAt,
        };
    } catch (error) {
        console.error("Error creating whiteboard:", error);
        return null;
    }
}

export async function updateWhiteboard(id: string, data: Partial<UpdateWhiteboardDto>): Promise<WhiteboardResponseDto | null> {
    try {
        const [wb] = await db.update(whiteboard).set({
            ...data,
            updatedAt: new Date(),
        }).where(eq(whiteboard.whiteboardId, id)).returning();

        if (!wb) return null;

        return {
            id: wb.whiteboardId,
            title: wb.title,
            createdAt: wb.createdAt,
            updatedAt: wb.updatedAt,
        };
    } catch (error) {
        console.error("Error updating whiteboard:", error);
        return null;
    }
}

export async function deleteWhiteboard(id: string): Promise<boolean> {
    try {
        const [deleted] = await db.delete(whiteboard).where(eq(whiteboard.whiteboardId, id)).returning({ id: whiteboard.whiteboardId });
        return !!deleted;
    } catch (error) {
        console.error("Error deleting whiteboard:", error);
        return false;
    }
}
