import { FastifyInstance } from "fastify";
import * as userControllers from "./users.controllers.js";

export default async function userRoutes(fastify: FastifyInstance) {
    fastify.post("/signup", userControllers.signupHandler);
    fastify.post("/signin", userControllers.signinHandler);
    fastify.post("/logout", userControllers.logoutHandler);
    fastify.get("/", userControllers.listUsersHandler);
    fastify.get("/:id", userControllers.getUserHandler);

    // Protected routes example - would require auth decoration
    fastify.post("/", userControllers.createUserHandler);
    fastify.put("/:id", userControllers.updateUserHandler);
    fastify.delete("/:id", userControllers.deleteUserHandler);
}
