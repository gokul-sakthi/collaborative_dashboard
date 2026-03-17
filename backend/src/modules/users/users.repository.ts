import { db } from "../../db/index.js";
import { users } from "../../db/schema.js";
import { CreateUserDto, ListUsersQueryDto, ListUsersResponseDto, UpdateUserDto, UserResponseDto } from "./users.dto.js";
import { eq } from "drizzle-orm";


export async function listUsers(filters: ListUsersQueryDto): Promise<ListUsersResponseDto | null> {
    try {
        const { page, limit } = filters;
        const offset = (page - 1) * limit;
        const response = await db.select().from(users).limit(limit).offset(offset);
        const total = await db.$count(users);

        const dtoData: UserResponseDto[] = response.map((user) => ({
            id: user.userId,
            name: user.name,
            email: user.email,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
        }));

        return {
            data: dtoData,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
                hasPrevPage: page > 1,
                hasNextPage: page < Math.ceil(total / limit),
            },
        };
    } catch (error) {
        console.log(error);
        return null;
    }
}

export async function getUserByEmail(email: string) {
    try {
        const [user] = await db.select().from(users).where(eq(users.email, email));
        if (!user) return null;

        return user;
    } catch (error) {
        console.error("Error fetching user by email:", error);
        return null;
    }
}

export async function getUser(id: string): Promise<UserResponseDto | null> {
    try {
        const [user] = await db.select().from(users).where(eq(users.userId, id));
        if (!user) return null;

        return {
            id: user.userId,
            name: user.name,
            email: user.email,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
        };
    } catch (error) {
        console.error("Error fetching user:", error);
        return null;
    }
}

export async function createUser(data: CreateUserDto): Promise<UserResponseDto | null> {
    try {
        const [user] = await db.insert(users).values({
            name: data.name,
            email: data.email,
            password: data.password,
        }).returning();

        return {
            id: user.userId,
            name: user.name,
            email: user.email,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
        };
    } catch (error) {
        console.error("Error creating user:", error);
        return null;
    }
}

export async function updateUser(id: string, data: Partial<UpdateUserDto>): Promise<UserResponseDto | null> {
    try {
        const [user] = await db.update(users).set({
            ...data,
            updatedAt: new Date(),
        }).where(eq(users.userId, id)).returning();

        if (!user) return null;

        return {
            id: user.userId,
            name: user.name,
            email: user.email,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
        };
    } catch (error) {
        console.error("Error updating user:", error);
        return null;
    }
}

export async function deleteUser(id: string): Promise<boolean> {
    try {
        const [deleted] = await db.delete(users).where(eq(users.userId, id)).returning({ id: users.userId });
        return !!deleted;
    } catch (error) {
        console.error("Error deleting user:", error);
        return false;
    }
}
