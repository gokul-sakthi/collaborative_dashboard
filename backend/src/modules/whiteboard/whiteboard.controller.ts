import { FastifyReply, FastifyRequest } from "fastify";
import * as whiteboardService from "./whiteboard.service.js";
import { CreateWhiteboardDto, ListWhiteboardsQueryDto, UpdateWhiteboardDto, createWhiteboardSchema, listWhiteboardsQuerySchema, updateWhiteboardSchema } from "./whiteboard.dto.js";

export async function listWhiteboardsHandler(
    request: FastifyRequest<{ Querystring: ListWhiteboardsQueryDto }>,
    reply: FastifyReply
) {
    try {
        const validatedQuery = listWhiteboardsQuerySchema.parse(request.query);
        const listResponse = await whiteboardService.listWhiteboards(validatedQuery);
        if (!listResponse) {
            return reply.status(500).send({ message: "Error listing whiteboards" });
        }
        return reply.status(200).send(listResponse);
    } catch (error: any) {
        if (error.issues) {
            return reply.status(400).send({ message: "Validation error", errors: error.issues });
        }
        return reply.status(500).send({ message: "Error listing whiteboards" });
    }
}

export async function getWhiteboardHandler(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
) {
    const wb = await whiteboardService.getWhiteboard(request.params.id);
    if (!wb) {
        return reply.status(404).send({ message: "Whiteboard not found" });
    }
    return reply.status(200).send(wb);
}

export async function createWhiteboardHandler(
    request: FastifyRequest<{ Body: CreateWhiteboardDto }>,
    reply: FastifyReply
) {
    try {
        const validatedBody = createWhiteboardSchema.parse(request.body);
        const wb = await whiteboardService.createWhiteboard(validatedBody);
        if (!wb) {
            return reply.status(500).send({ message: "Error creating whiteboard" });
        }
        return reply.status(201).send(wb);
    } catch (error: any) {
        if (error.issues) {
            return reply.status(400).send({ message: "Validation error", errors: error.issues });
        }
        return reply.status(500).send({ message: "Error creating whiteboard" });
    }
}

export async function updateWhiteboardHandler(
    request: FastifyRequest<{ Params: { id: string }; Body: UpdateWhiteboardDto }>,
    reply: FastifyReply
) {
    try {
        const validatedBody = updateWhiteboardSchema.parse(request.body);
        const wb = await whiteboardService.updateWhiteboard(request.params.id, validatedBody);
        if (!wb) {
            return reply.status(404).send({ message: "Whiteboard not found or error updating" });
        }
        return reply.status(200).send(wb);
    } catch (error: any) {
        if (error.issues) {
            return reply.status(400).send({ message: "Validation error", errors: error.issues });
        }
        return reply.status(500).send({ message: "Error updating whiteboard" });
    }
}

export async function deleteWhiteboardHandler(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
) {
    const success = await whiteboardService.deleteWhiteboard(request.params.id);
    if (!success) {
        return reply.status(404).send({ message: "Whiteboard not found or error deleting" });
    }
    return reply.status(200).send({ message: "Whiteboard deleted successfully" });
}
