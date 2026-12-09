import type { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/app-error";
import { Prisma } from "../../generated/prisma/client";


export function errorHandler (
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
) {
    if (res.headersSent) {
        return next(err);
    }   

    if (err instanceof AppError) {
        return res.status(err.statusCode).json({
            message: err.message,
        });
    }

    if(
        err instanceof Prisma.PrismaClientKnownRequestError && 
        err.code === "P2002"
    ) {
        return res.status(409).json({
            message: "A record with this information already exists"
        });
    }

    console.error("Unexpected error:", err);

    return res.status(500).json({
        message: "Internal Server Error",
    });
}