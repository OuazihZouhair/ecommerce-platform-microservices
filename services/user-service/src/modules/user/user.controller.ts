import { AppError } from "../../utils/app-error";
import { userService } from "./user.service";
import type { Request, Response } from "express";

export const userController = {
    async register(req: Request, res: Response) {
        const user = await userService.registerUser(req.body);

        return res.status(201).json({ // 201 created status
            message: "User Registered successfully",
            data: user,
        });
    },

    async login(req: Request, res: Response) {
        const result = await userService.loginUser(req.body);

        return res.status(200).json({
            message: "Login successful",
            data: result,
        });
    },  

    async me(req: Request, res: Response) {
        const userId = req.userId;
        
        if(!userId) {
            throw new AppError(401, "Unauthorized");
        }

        const user = await userService.getUserProfile(userId);

        return res.status(200).json({
            message: "User found successfully",
            data: user
        });

    },

    async updateProfile(req: Request, res: Response) {
        const userId = req.userId;

        if(!userId) {
            throw new AppError(401, "Unauthorized");
        }

        const updatedUser = await userService.updateProfile(userId, req.body);

        return res.status(200).json({
            message: "Profile updated successfully",
            data: updatedUser
        });
    },

    async deleteAccount(req: Request, res: Response) {
        const userId = req.userId;

        if(!userId) {
            throw new AppError(401, "Unauthorized");
        }

        await userService.deleteAccount(userId);

        return res.status(200).json({
            message: "Account deleted successfully",
        });
    }
};