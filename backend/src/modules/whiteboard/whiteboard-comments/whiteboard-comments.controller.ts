import { FastifyReply, FastifyRequest } from "fastify";
import * as whiteboardCommentsService from "./whiteboard-comments.service.js";
import { CreateWhiteboardCommentDto, UpdateWhiteboardCommentDto, createWhiteboardCommentSchema, getCommentByIdSchema, getCommentsByWhiteboardIdSchema, updateWhiteboardCommentSchema } from "./whiteboard-comments.dto.js";

export async function getCommentsByWhiteboardIdHandler(
    request: FastifyRequest<{ Params: { whiteboardId: string } }>,
    reply: FastifyReply
) {
    try {
        const validatedParams = getCommentsByWhiteboardIdSchema.parse(request.params);
        const comments = await whiteboardCommentsService.getCommentsByWhiteboardId(validatedParams.whiteboardId);
        if (!comments) {
            return reply.status(500).send({ message: "Error fetching whiteboard comments" });
        }
        return reply.status(200).send(comments);
    } catch (error: any) {
        if (error.issues) {
            return reply.status(400).send({ message: "Validation error", errors: error.issues });
        }
        return reply.status(500).send({ message: "Error fetching whiteboard comments" });
    }
}

export async function getCommentHandler(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
) {
    try {
        const validatedParams = getCommentByIdSchema.parse(request.params);
        const comment = await whiteboardCommentsService.getComment(validatedParams.id);
        if (!comment) {
            return reply.status(404).send({ message: "Whiteboard comment not found" });
        }
        return reply.status(200).send(comment);
    } catch (error: any) {
        if (error.issues) {
            return reply.status(400).send({ message: "Validation error", errors: error.issues });
        }
        return reply.status(500).send({ message: "Error fetching whiteboard comment" });
    }
}

export async function createCommentHandler(
    request: FastifyRequest<{ Body: CreateWhiteboardCommentDto }>,
    reply: FastifyReply
) {
    try {
        const validatedBody = createWhiteboardCommentSchema.parse(request.body);
        const comment = await whiteboardCommentsService.createComment(validatedBody);
        if (!comment) {
            return reply.status(500).send({ message: "Error creating whiteboard comment" });
        }
        return reply.status(201).send(comment);
    } catch (error: any) {
        if (error.issues) {
            return reply.status(400).send({ message: "Validation error", errors: error.issues });
        }
        return reply.status(500).send({ message: "Error creating whiteboard comment" });
    }
}

export async function updateCommentHandler(
    request: FastifyRequest<{ Params: { id: string }; Body: UpdateWhiteboardCommentDto }>,
    reply: FastifyReply
) {
    try {
        const validatedBody = updateWhiteboardCommentSchema.parse(request.body);
        const comment = await whiteboardCommentsService.updateComment(request.params.id, validatedBody);
        if (!comment) {
            return reply.status(404).send({ message: "Whiteboard comment not found or error updating" });
        }
        return reply.status(200).send(comment);
    } catch (error: any) {
        if (error.issues) {
            return reply.status(400).send({ message: "Validation error", errors: error.issues });
        }
        return reply.status(500).send({ message: "Error updating whiteboard comment" });
    }
}

export async function deleteCommentHandler(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
) {
    const success = await whiteboardCommentsService.deleteComment(request.params.id);
    if (!success) {
        return reply.status(404).send({ message: "Whiteboard comment not found or error deleting" });
    }
    return reply.status(200).send({ message: "Whiteboard comment deleted successfully" });
}
