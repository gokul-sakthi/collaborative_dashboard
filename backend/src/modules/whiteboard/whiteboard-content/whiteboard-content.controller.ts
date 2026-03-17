import { FastifyReply, FastifyRequest } from "fastify";
import * as whiteboardContentService from "./whiteboard-content.service.js";
import { CreateWhiteboardContentDto, UpdateWhiteboardContentDto, createWhiteboardContentSchema, updateWhiteboardContentSchema } from "./whiteboard-content.dto.js";

export async function getContentByWhiteboardIdHandler(
    request: FastifyRequest<{ Params: { whiteboardId: string } }>,
    reply: FastifyReply
) {
    const content = await whiteboardContentService.getContentByWhiteboardId(request.params.whiteboardId);
    if (!content) {
        return reply.status(500).send({ message: "Error fetching whiteboard content" });
    }
    return reply.status(200).send(content);
}

export async function getContentHandler(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
) {
    const content = await whiteboardContentService.getContent(request.params.id);
    if (!content) {
        return reply.status(404).send({ message: "Whiteboard content not found" });
    }
    return reply.status(200).send(content);
}

export async function createContentHandler(
    request: FastifyRequest<{ Body: CreateWhiteboardContentDto }>,
    reply: FastifyReply
) {
    try {
        const validatedBody = createWhiteboardContentSchema.parse(request.body);
        const content = await whiteboardContentService.createContent(validatedBody);
        if (!content) {
            return reply.status(500).send({ message: "Error creating whiteboard content" });
        }
        return reply.status(201).send(content);
    } catch (error: any) {
        if (error.issues) {
            return reply.status(400).send({ message: "Validation error", errors: error.issues });
        }
        return reply.status(500).send({ message: "Error creating whiteboard content" });
    }
}

export async function updateContentHandler(
    request: FastifyRequest<{ Params: { id: string }; Body: UpdateWhiteboardContentDto }>,
    reply: FastifyReply
) {
    try {
        const validatedBody = updateWhiteboardContentSchema.parse(request.body);
        const content = await whiteboardContentService.updateContent(request.params.id, validatedBody);
        if (!content) {
            return reply.status(404).send({ message: "Whiteboard content not found or error updating" });
        }
        return reply.status(200).send(content);
    } catch (error: any) {
        if (error.issues) {
            return reply.status(400).send({ message: "Validation error", errors: error.issues });
        }
        return reply.status(500).send({ message: "Error updating whiteboard content" });
    }
}

export async function deleteContentHandler(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
) {
    const success = await whiteboardContentService.deleteContent(request.params.id);
    if (!success) {
        return reply.status(404).send({ message: "Whiteboard content not found or error deleting" });
    }
    return reply.status(200).send({ message: "Whiteboard content deleted successfully" });
}
