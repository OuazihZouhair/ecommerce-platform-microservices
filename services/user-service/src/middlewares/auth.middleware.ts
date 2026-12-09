import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export function authenticate(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const authHeader = req.get("Authorization");
    // const authHeader = req.headers['authorization']; // Alternative to get "Authorization" header

    if (!authHeader) {
        return res.status(401).json({ 
            error: 'Authorization header missing' 
        });
    }

    if(!authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            error: 'Invalid token format'
        });
    }

    const match = authHeader.match(/^Bearer\s+(\S+)$/i);

    if (!match) {
        return res.status(401).json({
            message: "Invalid token format"
        });
    }

    const authToken = match[1];

    if(!authToken) {
        return res.status(401).json({
            error: "Token missing"
        });
    }

    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
        return res.status(500).json({
            message: "Authentication configuration error"
        });
    }

    try {
        const decoded = jwt.verify(authToken, jwtSecret);

        if (
            typeof decoded !== "object" ||
            decoded === null ||
            !("userId" in decoded) ||
            typeof decoded.userId !== "string"
        ) {
            return res.status(401).json({
                message: "Invalid token payload"
            });
        }

        req.userId = decoded.userId;
        return next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }

}