import { userRepository } from "./user.repository";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import type { SignOptions } from "jsonwebtoken";
import { AppError } from "../../utils/app-error";
import type { User } from "../../../generated/prisma/client";

type UpdateUserDTO = Partial<
    Pick<User, "email" | "firstName" | "lastName">
>;

export const userService = {
    async registerUser(data: {
        email: string;
        password: string;
        firstName: string;
        lastName: string;
    }) {
        // 1. Check if email already exists
        const existingUser = await userRepository.findByEmail(data.email);

        if(existingUser) {
            throw new AppError(409, "Email already registered!");
        }

        // 2. Hash password 
        const hashedPassword = await bcrypt.hash(data.password, 12);

        // 3. create User 
        const user = await userRepository.create({
            ...data,
            password: hashedPassword
        })

        // 4. Never return password
        // const { password, ...safeUser } = user; version before "omit"

        return user;
    },

    async loginUser(data: {
        email: string;
        password: string;
    }) {
        const user = await userRepository.findByEmailWithPassword(data.email);

        if(!user) {
            throw new AppError(401, "Invalid email or password");
        }

        const hashedPassword = user.password;

        const passwordMatch = await bcrypt.compare(
            data.password, 
            hashedPassword
        );

        if(!passwordMatch) {
            throw new AppError(401, "Invalid email or password");
        }

        const jwtSecret = process.env.JWT_SECRET;

        if(!jwtSecret) {
            throw new AppError(500, "Authentication configuration error");
        }

        const tokenExp = process.env.JWT_EXPIRES_IN;

        if (!tokenExp) {
            throw new AppError(500, "Authentication configuration error");
        }

        const accessToken = jwt.sign(
            { userId: user.id }, 
            jwtSecret, 
            {
                expiresIn: tokenExp as SignOptions["expiresIn"],
            }
        );

        const { password, ...safeUser } = user; 

        return {
            user: safeUser,
            accessToken,
        };
    },

    async getUserProfile(userId: string)
    {
        const user = await userRepository.findById(userId);

        if(!user) {
            throw new AppError(404, "User not found");
        }

        return user;        
    }, 

    async updateProfile(
        userId: string, 
        data: UpdateUserDTO
    ) {
        const user = await userRepository.findById(userId);

        if(!user) {
            throw new AppError(404, "User not found");
        }

        const normalizedEmail = data.email?.trim().toLowerCase();

        const updateData = {
            ...data,
            ...(normalizedEmail && { email: normalizedEmail })
        };

        if(normalizedEmail) {
            const otherUser = await userRepository.findByEmail(normalizedEmail);

            if(otherUser && user.id !== otherUser.id) {
                throw new AppError(409, "User with this email already exists");
            }
        }

        const updatedUser = await userRepository.update(userId, updateData);

        return updatedUser;
    },

    async deleteAccount(userId: string) {
        const userToDelete = await userRepository.findById(userId);

        if(!userToDelete) {
            throw new AppError(404, "User not found");
        }

        await userRepository.delete(userId);
    },
}