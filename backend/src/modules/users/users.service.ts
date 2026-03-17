import { CreateUserDto, ListUsersQueryDto, LoginUserDto, UpdateUserDto } from "./users.dto.js";
import * as userRepository from "./users.repository.js";
import argon2 from "argon2";

export async function listUsers(filters: ListUsersQueryDto) {
    return await userRepository.listUsers(filters);
}

export async function getUser(id: string) {
    return await userRepository.getUser(id);
}

export async function signup(data: CreateUserDto) {
    const existingUser = await userRepository.getUserByEmail(data.email);
    if (existingUser) {
        throw new Error("User already exists with this email");
    }

    const hashedPassword = await argon2.hash(data.password);
    return await userRepository.createUser({
        ...data,
        password: hashedPassword,
    });
}

export async function signin(data: LoginUserDto) {
    const user = await userRepository.getUserByEmail(data.email);
    if (!user) {
        throw new Error("Invalid email or password");
    }

    const isValidPassword = await argon2.verify(user.password, data.password);
    if (!isValidPassword) {
        throw new Error("Invalid email or password");
    }

    return {
        id: user.userId,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
    };
}

export async function createUser(data: CreateUserDto) {
    return await userRepository.createUser(data);
}

export async function updateUser(id: string, data: UpdateUserDto) {
    return await userRepository.updateUser(id, data);
}

export async function deleteUser(id: string) {
    return await userRepository.deleteUser(id);
}
