import { z } from "zod";
import { paginationMetaSchema } from "../../utils/global-dto.js";


export const createUserSchema = z.object({
    name: z.string().min(3, "Name must be at least 3 characters long"),
    email: z.email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters long"),
})

export type CreateUserDto = z.infer<typeof createUserSchema>


export const updateUserSchema = z.object({
    id: z.string().uuid("Invalid UUID"),
    name: z.string().min(3, "Name must be at least 3 characters long").optional(),
    email: z.string().email("Invalid email address").optional(),
    password: z.string().min(6, "Password must be at least 6 characters long").optional(),
})

export type UpdateUserDto = z.infer<typeof updateUserSchema>

export const loginUserSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters long"),
})

export type LoginUserDto = z.infer<typeof loginUserSchema>


export const listUsersQuerySchema = z.object({
    page: z.coerce.number().optional().default(1),
    limit: z.coerce.number().optional().default(100),
});

export type ListUsersQueryDto = z.infer<typeof listUsersQuerySchema>


// ---------- Responses

export const userResponseSchema = z.object({
    id: z.uuid(),
    name: z.string(),
    email: z.email(),
    createdAt: z.date(),
    updatedAt: z.date(),
})

export type UserResponseDto = z.infer<typeof userResponseSchema>

export const listUsersResponseSchema = z.object({
    data: z.array(userResponseSchema),
    meta: paginationMetaSchema,
})

export type ListUsersResponseDto = z.infer<typeof listUsersResponseSchema>
