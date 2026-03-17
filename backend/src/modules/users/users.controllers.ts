import { FastifyReply, FastifyRequest } from "fastify";
import * as userService from "./users.service.js";
import { CreateUserDto, ListUsersQueryDto, LoginUserDto, UpdateUserDto, createUserSchema, listUsersQuerySchema, loginUserSchema, updateUserSchema } from "./users.dto.js";

export async function signupHandler(
    request: FastifyRequest<{ Body: CreateUserDto }>,
    reply: FastifyReply
) {
    try {
        const validatedBody = createUserSchema.parse(request.body);
        const user = await userService.signup(validatedBody);
        if (!user) {
            return reply.status(500).send({ message: "Error creating user" });
        }
        return reply.status(201).send(user);
    } catch (error: any) {
        if (error.issues) {
            return reply.status(400).send({ message: "Validation error", errors: error.issues });
        }
        return reply.status(400).send({ message: error.message });
    }
}

export async function signinHandler(
    request: FastifyRequest<{ Body: LoginUserDto }>,
    reply: FastifyReply
) {
    try {
        const validatedBody = loginUserSchema.parse(request.body);
        const user = await userService.signin(validatedBody);

        // Generate JWT token
        const token = await reply.jwtSign({ id: user.id, email: user.email });

        // Set token in HTTP-only cookie
        reply.setCookie("token", token, {
            domain: "localhost", // Change this in production
            path: "/",
            secure: false, // Set to true in production with HTTPS
            httpOnly: true,
            sameSite: true,
        });

        return reply.status(200).send({ ...user, token });
    } catch (error: any) {
        if (error.issues) {
            return reply.status(400).send({ message: "Validation error", errors: error.issues });
        }
        return reply.status(401).send({ message: error.message });
    }
}

export async function logoutHandler(
    request: FastifyRequest,
    reply: FastifyReply
) {
    reply.clearCookie("token", { path: '/' });
    return reply.status(200).send({ message: "Logged out successfully" });
}

export async function listUsersHandler(
    request: FastifyRequest<{ Querystring: ListUsersQueryDto }>,
    reply: FastifyReply
) {
    try {
        const validatedQuery = listUsersQuerySchema.parse(request.query);
        const listResponse = await userService.listUsers(validatedQuery);
        if (!listResponse) {
            return reply.status(500).send({ message: "Error listing users" });
        }
        return reply.status(200).send(listResponse);
    } catch (error: any) {
        if (error.issues) {
            return reply.status(400).send({ message: "Validation error", errors: error.issues });
        }
        return reply.status(500).send({ message: "Error listing users" });
    }
}

export async function getUserHandler(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
) {
    const user = await userService.getUser(request.params.id);
    if (!user) {
        return reply.status(404).send({ message: "User not found" });
    }
    return reply.status(200).send(user);
}

export async function createUserHandler(
    request: FastifyRequest<{ Body: CreateUserDto }>,
    reply: FastifyReply
) {
    try {
        const validatedBody = createUserSchema.parse(request.body);
        const user = await userService.createUser(validatedBody);
        if (!user) {
            return reply.status(500).send({ message: "Error creating user" });
        }
        return reply.status(201).send(user);
    } catch (error: any) {
        if (error.issues) {
            return reply.status(400).send({ message: "Validation error", errors: error.issues });
        }
        return reply.status(500).send({ message: "Error creating user" });
    }
}

export async function updateUserHandler(
    request: FastifyRequest<{ Params: { id: string }; Body: UpdateUserDto }>,
    reply: FastifyReply
) {
    try {
        const validatedBody = updateUserSchema.parse(request.body);
        const user = await userService.updateUser(request.params.id, validatedBody);
        if (!user) {
            return reply.status(404).send({ message: "User not found or error updating" });
        }
        return reply.status(200).send(user);
    } catch (error: any) {
        if (error.issues) {
            return reply.status(400).send({ message: "Validation error", errors: error.issues });
        }
        return reply.status(500).send({ message: "Error updating user" });
    }
}

export async function deleteUserHandler(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
) {
    const success = await userService.deleteUser(request.params.id);
    if (!success) {
        return reply.status(404).send({ message: "User not found or error deleting" });
    }
    return reply.status(200).send({ message: "User deleted successfully" });
}
