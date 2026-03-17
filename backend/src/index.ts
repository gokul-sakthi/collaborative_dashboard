import Fastify from "fastify";
import fastifyJwt from "@fastify/jwt";
import fastifyCookie from "@fastify/cookie";

// Import route modules
import userRoutes from "./modules/users/users.routes.js";
import whiteboardRoutes from "./modules/whiteboard/whiteboard.routes.js";
import whiteboardContentRoutes from "./modules/whiteboard/whiteboard-content/whiteboard-content.routes.js";
import whiteboardCommentsRoutes from "./modules/whiteboard/whiteboard-comments/whiteboard-comments.routes.js";

const fastify = Fastify({
    logger: true,
});

// Setup JWT
fastify.register(fastifyJwt, {
    secret: process.env.JWT_SECRET || "super-secret-key-change-in-production",
    cookie: {
        cookieName: "token",
        signed: false,
    },
});

// Setup Cookies
fastify.register(fastifyCookie);

// Decorate request with auth verify middleware for protected routes
fastify.decorate("authenticate", async function (request: any, reply: any) {
    try {
        await request.jwtVerify();
    } catch (err) {
        reply.send(err);
    }
});

// Register routes
fastify.register(userRoutes, { prefix: "/api/users" });
fastify.register(whiteboardRoutes, { prefix: "/api/whiteboards" });
fastify.register(whiteboardContentRoutes, { prefix: "/api/whiteboard-content" });
fastify.register(whiteboardCommentsRoutes, { prefix: "/api/whiteboard-comments" });

// Start the server
const start = async () => {
    try {
        await fastify.listen({ port: 3000, host: '0.0.0.0' });
        console.log(`Server listening on http://localhost:3000`);
    } catch (err) {
        fastify.log.error(err);
        process.exit(1);
    }
};

start();
