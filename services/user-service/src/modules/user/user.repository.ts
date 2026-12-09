import type { Prisma } from "../../../generated/prisma/client";
import { prisma } from "../../config/database";

type CreateUserData = Pick<
    Prisma.UserCreateInput,
    "email" | "password" | "firstName" | "lastName"
>;

export const userRepository = {
    // Find user by email
    findByEmail(email: string) {
        return prisma.user.findUnique({
            where: { email }
        });
    },

    findByEmailWithPassword(email: string) {
        return prisma.user.findUnique({
            where: { email },
            omit: {
                password: false
            }
        });
    },

    // Find a user by ID
    findById(id: string) {
        return prisma.user.findUnique({
            where: { id }
        });
    },

    // Create a new user
    create(data: CreateUserData) {
        return prisma.user.create({
            data,
        });
    },

    // Update user infos
    update(id: string, data: Prisma.UserUpdateInput) {
        return prisma.user.update({
            where: { id },
            data,
        });
    },

    // Delete user
    delete(id: string) {
        return prisma.user.delete({
            where: { id },
        });
    },
}