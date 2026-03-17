import { FastifyInstance } from "fastify";
import * as whiteboardContentControllers from "./whiteboard-content.controller.js";

export default async function whiteboardContentRoutes(fastify: FastifyInstance) {
    fastify.get("/whiteboard/:whiteboardId", whiteboardContentControllers.getContentByWhiteboardIdHandler);
    fastify.get("/:id", whiteboardContentControllers.getContentHandler);
    fastify.post("/", whiteboardContentControllers.createContentHandler);
    fastify.put("/:id", whiteboardContentControllers.updateContentHandler);
    fastify.delete("/:id", whiteboardContentControllers.deleteContentHandler);
}
