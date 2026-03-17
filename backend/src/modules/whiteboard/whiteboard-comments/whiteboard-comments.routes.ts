import { FastifyInstance } from "fastify";
import * as whiteboardCommentsControllers from "./whiteboard-comments.controller.js";

export default async function whiteboardCommentsRoutes(fastify: FastifyInstance) {
    fastify.get("/whiteboard/:whiteboardId", whiteboardCommentsControllers.getCommentsByWhiteboardIdHandler);
    fastify.get("/:id", whiteboardCommentsControllers.getCommentHandler);
    fastify.post("/", whiteboardCommentsControllers.createCommentHandler);
    fastify.put("/:id", whiteboardCommentsControllers.updateCommentHandler);
    fastify.delete("/:id", whiteboardCommentsControllers.deleteCommentHandler);
}
