import { FastifyInstance } from "fastify";
import * as whiteboardControllers from "./whiteboard.controller.js";

export default async function whiteboardRoutes(fastify: FastifyInstance) {
    fastify.get("/", whiteboardControllers.listWhiteboardsHandler);
    fastify.get("/:id", whiteboardControllers.getWhiteboardHandler);
    fastify.post("/", whiteboardControllers.createWhiteboardHandler);
    fastify.put("/:id", whiteboardControllers.updateWhiteboardHandler);
    fastify.delete("/:id", whiteboardControllers.deleteWhiteboardHandler);
}
